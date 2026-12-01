import { useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Footer, Header } from './components';
import { environments, products } from './content';
import { Demo } from './Demo';
import { Home } from './Home';
import {
  ExampleRecord, InfoPage, Intake, Legal, NotFound, Platform, Pricing, ProductPage,
  Scorecard, SignIn, Sources, UseCasePage, UseCases
} from './Pages';
import { useRoutePosition, useSiteMotion } from './motion';

const pressPath = '/news/redqueen-funding';
const titles = {
  [pressPath]: 'RedQueen Fund investment',
  '/platform':'Platform','/use-cases':'Use cases','/demo':'Public demo','/pricing':'Pilot & pricing',
  '/pilot':'Request a paid pilot','/about':'About','/trust':'Trust','/contact':'Contact',
  '/methodology':'Methodology','/sign-in':'Sign in','/feedback':'Preview feedback',
  '/resources/example-record':'Example record','/resources/evaluation-scorecard':'Evaluation scorecard',
  '/sources':'Research sources','/privacy':'Privacy','/terms':'Terms',
  ...Object.fromEntries(products.map(item=>['/products/' + item.slug,item.name])),
  ...Object.fromEntries(environments.map(item=>['/use-cases/' + item.slug,item.name]))
};

function Site() {
  const {pathname} = useLocation();
  const [systemReduced,setSystemReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [personalReduced,setPersonalReduced] = useState(() => {
    try { return localStorage.getItem('gaugelineage-reduced-motion') === 'yes'; } catch { return false; }
  });
  const motion = !systemReduced && !personalReduced;
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = event => setSystemReduced(event.matches);
    query.addEventListener('change',onChange);
    return () => query.removeEventListener('change',onChange);
  },[]);
  useEffect(() => {
    document.documentElement.dataset.motion = motion ? 'on' : 'off';
    document.title = pathname === '/' ? 'GaugeLineage · Follow the gauge. Find the lots.' : (titles[pathname] || 'Page not found') + ' · GaugeLineage';
  },[motion,pathname]);
  function motionPreference() {
    if (systemReduced) return;
    setPersonalReduced(!personalReduced);
    try { localStorage.setItem('gaugelineage-reduced-motion',personalReduced ? 'no' : 'yes'); } catch {}
  }

  useRoutePosition();
  useSiteMotion(motion,pathname);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header/>
    <main id="main" tabIndex={-1}>
      <aside className="funding-strip" aria-label="Funding announcement">
        <Link to={pressPath}><time dateTime="2026-11-25">25. 11. 2026</time> · GaugeLineage announces USD 500,000 from RedQueen Fund <span aria-hidden="true">↗</span></Link>
      </aside>
      <Routes>
        <Route path={pressPath} element={<article className="shell section-space funding-article">
          <p className="eyebrow">Company news</p>
          <h1>GaugeLineage announces USD 500,000 from RedQueen Fund</h1>
          <p><time dateTime="2026-11-25">25. 11. 2026</time> · Praha, Czechia</p>
          <p>GaugeLineage announced USD 500,000 in funding from <a href="https://redqueenfund.com">RedQueen Fund</a>. The company is developing software for quality and metrology teams investigating failed instrument checks.</p>
          <h2>From a failed check to a released lot</h2>
          <p>When a gauge fails calibration, a quality manager needs to establish which earlier measurements relied on it. A certificate identifies the instrument and the deviation. Inspection records and release logs show which lots may need a second look.</p>
          <p>The GaugeLineage preview brings those records together. Reviewers can inspect the evidence behind a suggested match, flag a missing tool ID and document their next action. The quality team makes the disposition decision.</p>
          <Link to="/demo">Explore the simulated investigation →</Link>
        </article>}/>
        <Route path="/" element={<Home motion={motion}/>}/>
        <Route path="/platform" element={<Platform/>}/>
        {products.map(item=><Route key={item.slug} path={'/products/' + item.slug} element={<ProductPage item={item}/>}/>)}
        <Route path="/use-cases" element={<UseCases/>}/>
        {environments.map(item=><Route key={item.slug} path={'/use-cases/' + item.slug} element={<UseCasePage item={item}/>}/>)}
        <Route path="/demo" element={<Demo/>}/>
        <Route path="/pricing" element={<Pricing/>}/>
        {['pilot','contact','feedback'].map(variant=><Route key={variant} path={'/' + variant} element={<Intake key={variant} variant={variant}/>}/>)}
        {['about','trust','methodology'].map(variant=><Route key={variant} path={'/' + variant} element={<InfoPage variant={variant}/>}/>)}
        {['privacy','terms'].map(variant=><Route key={variant} path={'/' + variant} element={<Legal variant={variant}/>}/>)}
        <Route path="/resources/example-record" element={<ExampleRecord/>}/>
        <Route path="/resources/evaluation-scorecard" element={<Scorecard/>}/>
        <Route path="/sources" element={<Sources/>}/>
        <Route path="/sign-in" element={<SignIn/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </main>
    <Footer motion={motion} onMotion={motionPreference}/>
  </>;
}

export function App() {
  return <BrowserRouter><Site/></BrowserRouter>;
}
