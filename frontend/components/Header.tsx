import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Header() {
  const { pathname } = useRouter();
  return <header><div className="wrap mast">
    <a className="skip" href="#main">Skip to content</a>
    <Link className="brand" href="/"><span className="seal" aria-hidden="true">⚖︎</span><span>Legal Aid <small>Pakistan</small></span></Link>
    <nav aria-label="Main navigation">
      <Link aria-current={pathname === '/' ? 'page' : undefined} href="/">Home</Link>
      <Link aria-current={pathname === '/about' ? 'page' : undefined} href="/about">About</Link>
      <Link className="nav-chat" aria-current={pathname === '/chat' ? 'page' : undefined} href="/chat">Ask a question <span aria-hidden="true">↗</span></Link>
    </nav>
  </div></header>;
}
