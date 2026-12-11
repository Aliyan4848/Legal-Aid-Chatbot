import Head from 'next/head';
import Link from 'next/link';
import Header from '../components/Header';

export default function About() {
  return <><Head><title>About the assistant | Legal Aid Pakistan</title></Head><Header/><main id="main" className="wrap article">
    <h1>About <em>Legal Aid Pakistan.</em></h1>
    <p className="lead">A place to start when a legal term, document or process feels unfamiliar.</p>
    <section><h2>What you can ask</h2><p>Explore family, property, employment, criminal, civil and business law in Pakistan. Ask in English or Urdu, describe what you want to understand, and mention your province if it matters.</p></section>
    <section><h2>How answers are prepared</h2><p>The assistant uses AI and topic information about Pakistani law. Responses can contain mistakes or miss recent changes. Check important details with a qualified lawyer before acting.</p></section>
    <section><h2>When you need personal advice</h2><p>For advice about your own case, deadlines or court proceedings, speak with a licensed lawyer. Your provincial bar council can be a starting point for finding legal help.</p></section>
    <section><h2>What to leave out</h2><p>Use general descriptions. Leave out names, CNIC numbers, addresses and identifying case details when writing your question.</p></section>
    <Link className="action" href="/chat">Open the assistant <span aria-hidden="true">→</span></Link>
  </main></>;
}
