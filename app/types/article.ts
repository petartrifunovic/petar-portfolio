export type HeroImage = {
  url: string;
  alt?: string;
  width?: number;
  height?: number;
};

export type Article = {
  id: string;
  title: string;
  slug: string;
  summary?: string;
  heroImage?: HeroImage | null;
  readingMinutes?: number;
  publishedAt?: string;
  featured?: boolean;
  authorName?: string;
};

/** A mark on a run of text in an article body: bold, italic, a link and so on. */
export type DocMark = {
  type: string;
  attrs?: Record<string, unknown>;
};

/** One node of an article body, as the journal's editor stores it (a ProseMirror document). */
export type DocNode = {
  type: string;
  attrs?: Record<string, unknown>;
  content?: DocNode[];
  text?: string;
  marks?: DocMark[];
};

/** An article with its body, for reading on the page. */
export type FullArticle = Article & {
  body: DocNode | null;
};

export type ArticlesResult = {
  articles: Article[];
  total: number;
  error: string | null;
};
