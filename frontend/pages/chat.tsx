import Head from 'next/head';
import Header from '../components/Header';
import ChatInterface from '../components/ChatInterface';

export default function Chat() {
  return <><Head><title>Ask a question | Legal Aid Pakistan</title></Head><Header/><main id="main" className="chat-shell"><ChatInterface/></main></>;
}
