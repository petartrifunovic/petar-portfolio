import { Fragment } from 'react';
import type { ReactNode } from 'react';
import type { DocMark, DocNode } from '@/app/types/article';

/*
  An article body from the journal (a ProseMirror document) as React elements: paragraphs,
  headings, lists, quotes, and bold, italic and links on the text. Nothing is set as raw HTML, and
  a link keeps its href only when it is http(s) or mailto, resolved against the journal's site.
  Headings get ids, so a table of contents (outline) can point at them.
*/

/** The text of a node and of everything inside it. */
export const plainText = (node: DocNode): string =>
  node.text ?? (node.content ?? []).map(plainText).join('');

const headingId = (text: string, index: number) =>
  `read-${text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'part'}-${index}`;

export type OutlineItem = { id: string; text: string };

/** The headings of a body in order, with the ids ArticleBody gives them. */
export const outline = (body: DocNode | null): OutlineItem[] => {
  const items: OutlineItem[] = [];
  const walk = (node: DocNode) => {
    if (node.type === 'heading') {
      const text = plainText(node);
      items.push({ id: headingId(text, items.length), text });
      return;
    }
    node.content?.forEach(walk);
  };
  if (body) walk(body);
  return items;
};

const safeHref = (href: unknown, base: string) => {
  if (typeof href !== 'string' || !href) return null;
  try {
    const url = new URL(href, base);
    return ['http:', 'https:', 'mailto:'].includes(url.protocol) ? url.toString() : null;
  } catch {
    return null;
  }
};

const withMarks = (text: string, marks: DocMark[], base: string) =>
  marks.reduce<ReactNode>((child, mark) => {
    switch (mark.type) {
      case 'bold':
        return <strong>{child}</strong>;
      case 'italic':
        return <em>{child}</em>;
      case 'underline':
        return <u>{child}</u>;
      case 'strike':
        return <s>{child}</s>;
      case 'code':
        return <code>{child}</code>;
      case 'link': {
        const href = safeHref(mark.attrs?.href, base);
        return href ? (
          <a href={href} target='_blank' rel='noopener noreferrer'>
            {child}
          </a>
        ) : (
          child
        );
      }
      default:
        return child;
    }
  }, text);

type Context = { base: string; headings: number };

const renderNodes = (nodes: DocNode[] | undefined, ctx: Context): ReactNode =>
  (nodes ?? []).map((node, index) => renderNode(node, ctx, index));

const renderNode = (node: DocNode, ctx: Context, key: number): ReactNode => {
  switch (node.type) {
    case 'text':
      return <Fragment key={key}>{withMarks(node.text ?? '', node.marks ?? [], ctx.base)}</Fragment>;
    case 'paragraph':
      return <p key={key}>{renderNodes(node.content, ctx)}</p>;
    case 'heading': {
      // The article's title is the dialog's h2, so the body's headings start at h3
      const id = headingId(plainText(node), ctx.headings++);
      const Tag = node.attrs?.level === 3 || node.attrs?.level === 4 ? 'h4' : 'h3';
      // Focusable from script, so a jump from the contents carries the reading position with it
      return (
        <Tag key={key} id={id} tabIndex={-1}>
          {renderNodes(node.content, ctx)}
        </Tag>
      );
    }
    case 'bulletList':
      return <ul key={key}>{renderNodes(node.content, ctx)}</ul>;
    case 'orderedList':
      return <ol key={key}>{renderNodes(node.content, ctx)}</ol>;
    case 'listItem':
      return <li key={key}>{renderNodes(node.content, ctx)}</li>;
    case 'blockquote':
      return <blockquote key={key}>{renderNodes(node.content, ctx)}</blockquote>;
    case 'codeBlock':
      return (
        <pre key={key}>
          <code>{plainText(node)}</code>
        </pre>
      );
    case 'hardBreak':
      return <br key={key} />;
    case 'horizontalRule':
      return <hr key={key} />;
    default:
      return <Fragment key={key}>{renderNodes(node.content, ctx)}</Fragment>;
  }
};

type ArticleBodyProps = {
  body: DocNode;
  /** Where relative links in the body point to: the journal's site */
  base: string;
};

const ArticleBody = ({ body, base }: ArticleBodyProps) => (
  <>{renderNodes(body.content, { base, headings: 0 })}</>
);

export default ArticleBody;
