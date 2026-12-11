import Head from 'next/head';
import Link from 'next/link';
import Header from '../components/Header';
import { topics, topicHref } from '../utils/topics';

export default function Home() {
  return <><Head><title>Legal Aid Pakistan | Ask a legal question</title><meta name="description" content="Explore everyday legal questions in Pakistan with an AI legal information assistant." /></Head><Header/>
    <main id="main" className="wrap">
      <section className="hero">
        <div><h1>Pakistani law,<br/><em>in plain language.</em></h1>
          <p className="lead">Ask a question about your rights, your work or your home. Get a starting point in English or Urdu.</p>
          <Link className="action" href="/chat">Ask a legal question <span aria-hidden="true">→</span></Link>
        </div>
        <aside className="sample"><div className="paper"><div className="folio"><span>Sample question</span><span aria-hidden="true">§</span></div>
          <blockquote>“What should I check before signing a rental agreement?”</blockquote>
          <Link className="paper-link" href={topicHref('property_law')}>Explore property law <span aria-hidden="true">↗</span></Link>
        </div></aside>
      </section>
      <section className="topics"><h2>Browse by legal topic</h2><div className="topic-grid">{topics.map(t=><Link className="topic" key={t.key} href={topicHref(t.key)}>
        <span><strong>{t.name}</strong><small>{t.detail}</small></span><span className="arrow" aria-hidden="true">↗</span>
      </Link>)}</div></section>
    </main><footer className="wrap">General legal information for Pakistan. <Link href="/about">About this service</Link></footer></>;
}
