import { getArticles, getFullArticles, JOURNAL_URL } from '@/app/api/articles';
import Message from '../message/Message';
import HotTopics from './HotTopics';
import { ArrowUpRight } from './icons';

const ARTICLE_COUNT = 2;

// The two latest articles from the Corals journal, set as Möbius sets its notes, each opening into
// a reader. In production the chapter is left out when the journal cannot be reached; in
// development it says why.
const Journal = async () => {
  const { articles, error } = await getArticles({
    limit: ARTICLE_COUNT,
    sort: '-publishedAt',
  });

  if (!articles.length) {
    if (process.env.NODE_ENV === 'production') return null;

    return (
      <section id='journal' className='sec light'>
        <div className='wrap'>
          <Message variant={error ? 'warning' : 'default'}>
            {error
              ? `Journal unavailable. ${error}`
              : 'Journal is reachable but has no published articles yet. This section is hidden in production.'}
          </Message>
        </div>
      </section>
    );
  }

  const topics = await getFullArticles(articles);

  return (
    <section id='journal' className='sec light' aria-labelledby='journal-title'>
      <div className='wrap'>
        <div data-reveal>
          <p className='eyebrow'>Journal</p>
          <h2 id='journal-title' className='h2 mt-6'>
            Hot topics
          </h2>
        </div>

        {/* As on Möbius: a narrow first column with a line and the way to the whole journal,
            at its foot, then the two articles */}
        <div className='notes'>
          {/* on a phone the link comes after the articles (.notes__aside in globals.css) */}
          <div className='notes__aside'>
            <p data-reveal>
              Notes on development, design and the craft behind them. Open one and read it
              right here.
            </p>
            <a
              href={JOURNAL_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='notes__all'
              data-reveal
            >
              Read all
              <ArrowUpRight className='h-5 w-5' />
              <span className='sr-only'>(opens in a new tab)</span>
            </a>
          </div>

          <HotTopics articles={topics} journalUrl={JOURNAL_URL} />
        </div>
      </div>
    </section>
  );
};

export default Journal;
