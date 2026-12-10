import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowDown, ArrowRight, ArrowUpRight, ArrowCounterClockwise, BracketsCurly, Check, CheckCircle,
  CaretDown, CaretLeft, CaretRight, ClipboardText, Clock, DownloadSimple, Factory, FileText,
  Flask, GitBranch, Handshake, LinkSimple, List, MagnifyingGlass, Minus, Path, Pause, Play, Plus,
  ShieldCheck, SlidersHorizontal, X, WarningCircle, CircleDashed
} from '@phosphor-icons/react';
import { products, environments } from './content';

const iconSet = {
  ArrowDown, ArrowRight, ArrowUpRight, ArrowCounterClockwise, BracketsCurly, Check, CheckCircle,
  CaretDown, CaretLeft, CaretRight, ClipboardText, Clock, DownloadSimple, Factory, FileText,
  Flask, GitBranch, Handshake, LinkSimple, List, MagnifyingGlass, Minus, Path, Pause, Play, Plus,
  ShieldCheck, SlidersHorizontal, X, WarningCircle, CircleDashed
};

export function Icon({ name, size = 22, ...props }) {
  const Glyph = iconSet[name];
  return <Glyph size={size} weight="regular" aria-hidden="true" {...props} />;
}

export function Button({ children, to, kind = 'primary', className = '', ...props }) {
  const style = 'button button--' + kind + ' ' + className;
  return to ? <Link to={to} className={style} {...props}>{children}</Link> : <button className={style} {...props}>{children}</button>;
}

export function Art({ name, alt = '', className = '', eager = false, ...props }) {
  return <img className={'art ' + className} src={'/media/' + name + '.webp'}
    srcSet={name === 'loom' ? '/media/loom-small.webp 960w, /media/loom.webp 1536w' : undefined}
    sizes={name === 'loom' ? '(max-width: 800px) 100vw, 68vw' : undefined}
    fetchPriority={eager ? 'high' : undefined} loading={eager ? 'eager' : 'lazy'}
    decoding="async" alt={alt} {...props} />;
}

export function Brand() {
  return <Link to="/" className="brand" aria-label="GaugeLineage home">
    <img className="brand-light" alt="" width="1020" height="200" src="/brand/logo-horizontal-color.svg" />
    <img className="brand-dark" alt="" width="1020" height="200" src="/brand/logo-horizontal-reverse.svg" />
  </Link>;
}

export const productLinks = products.map(item => ['/products/' + item.slug,item.name]);
export const useLinks = environments.map(item => ['/use-cases/' + item.slug,item.name]);
export const resourceLinks = [
  ['/methodology','Methodology'],['/resources/example-record','Example record'],['/resources/evaluation-scorecard','Evaluation scorecard'],['/trust','Trust'],['/sources','Research sources']
];

function NavigationGroup({ label, links, description }) {
  return <details className="nav-group">
    <summary>{label}<Icon name="CaretDown" size={13}/></summary>
    <div className="nav-panel">
      <p>{description}</p>
      {links.map(([route,title]) => <Link key={route} to={route}>{title}<Icon name="ArrowUpRight" size={14}/></Link>)}
    </div>
  </details>;
}

export function Header() {
  const { pathname, hash } = useLocation();
  const header = useRef(null);
  const [mobile, setMobile] = useState(false);
  const menuToggle = useRef(null);
  useEffect(() => {
    setMobile(false);
    header.current.querySelectorAll('details[open]').forEach(item => { item.open = false; });
  },[pathname, hash]);
  useEffect(() => {
    function closeOutside(event) {
      if (!header.current?.contains(event.target)) {
        setMobile(false);
        header.current?.querySelectorAll('details[open]').forEach(item => { item.open = false; });
      }
    }
    function closeEscape(event) {
      if (event.key !== 'Escape') return;
      const expanded = header.current?.querySelector('details[open]');
      if (expanded) {
        expanded.open = false;
        expanded.querySelector('summary').focus();
      } else if (mobile) {
        setMobile(false);
        menuToggle.current?.focus();
      }
    }
    document.addEventListener('pointerdown',closeOutside);
    document.addEventListener('keydown',closeEscape);
    return () => {
      document.removeEventListener('pointerdown',closeOutside);
      document.removeEventListener('keydown',closeEscape);
    };
  },[mobile]);
  return <header className="site-header" ref={header}>
    <div className="header-inner">
      <Brand/>
      <nav id="main-navigation" className={'nav-main' + (mobile ? ' is-open' : '')} aria-label="Main navigation">
        <NavigationGroup label="Products" description="Follow the investigation" links={ [['/platform','Platform overview'],...productLinks] }/>
        <Link to="/#story">How it works</Link>
        <NavigationGroup label="Resources" description="Review the evidence" links={resourceLinks}/>
        <Link to="/pricing">Pilot &amp; pricing</Link>
        <div className="nav-mobile-actions"><Link to="/sign-in">Sign in</Link><Button to="/pilot">Request a paid pilot</Button></div>
      </nav>
      <div className="nav-actions">
        <Link className="sign-in-link" to="/sign-in">Sign in</Link>
        <Button to="/pilot" kind="outline">Request a paid pilot</Button>
      </div>
      <button className="menu-toggle" type="button" ref={menuToggle} aria-expanded={mobile} aria-controls="main-navigation" onClick={() => setMobile(!mobile)} aria-label={mobile ? 'Close menu' : 'Open menu'}><Icon name={mobile ? 'X' : 'List'}/></button>
    </div>
  </header>;
}

export function Footer({ motion, onMotion }) {
  const groups = [
    ['Products',[['/platform','Platform'],...productLinks]],
    ['Use cases',useLinks],
    ['Resources',[['/demo','Public demo'],...resourceLinks]],
    ['Company',[['/about','About'],['/team/','Team'],['/contact','Contact'],['/pilot','Request a paid pilot'],['/pricing','Pilot & pricing'],['/feedback','Preview feedback']]],
    ['Workspace',[['/sign-in','Sign in'],['/privacy','Privacy'],['/terms','Terms']]]
  ];
  return <footer className="site-footer">
    <div className="shell">
      <div className="footer-heading"><div><Brand/><p>Trace measurement evidence.<br/>Keep decisions traceable.</p></div><Button to="/demo" kind="light">Explore the demo</Button></div>
      <div className="footer-links">{groups.map(([name,links])=><div key={name}><h2>{name}</h2>{links.map(([route,title])=><Link to={route} key={route}>{title}</Link>)}</div>)}</div>
      <address className="company-address">U Trati 445/2a<br/>100 00  Praha<br/>CZECHIA<br/><span>hello@gaugelineage.com</span></address>
      <div className="footer-bottom"><span>© 2026 GaugeLineage · Concept preview</span><button type="button" aria-pressed={!motion} onClick={onMotion}>{motion ? 'Reduce motion' : 'Motion reduced'}</button></div>
    </div>
  </footer>;
}

export function SectionTitle({ label, title, children, className = '' }) {
  return <div className={'section-title ' + className} data-reveal="up">
    {label && <p className="eyebrow">{label}</p>}<h2>{title}</h2>{children}
  </div>;
}

export function Artifact({ data, className = '' }) {
  return <article className={'artifact ' + className}>
    <div className="artifact-top"><span><Icon name="FileText" size={17}/> Source record</span><span>Simulated</span></div>
    <h3>{data[0]}</h3>
    <dl>{Array.from({ length:(data.length - 1)/2 },(_,index) => <div key={data[1 + index * 2]}><dt>{data[1 + index * 2]}</dt><dd>{data[2 + index * 2]}</dd></div>)}</dl>
  </article>;
}

export function FAQ({ entries }) {
  return <div className="faq-list">{entries.map(([question,answer],index)=>
    <details key={question} open={index === 0 ? true : undefined}>
      <summary>{question}<Icon name="Plus" size={18}/></summary><p>{answer}</p>
    </details>
  )}</div>;
}

export function downloadJson(file, value) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(value,null,2) + '\n'],{type:'application/json'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = file;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url),1000);
}
