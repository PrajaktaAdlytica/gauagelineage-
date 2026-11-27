import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer, Header } from './components';
import { environments, products } from './content';
import { Demo } from './Demo';
import { Home } from './Home';
import {
  ExampleRecord, InfoPage, Intake, Legal, NotFound, Platform, Pricing, ProductPage,
  Scorecard, SignIn, Sources, UseCasePage, UseCases
} from './Pages';
import { useRoutePosition, useSiteMotion } from './motion';

const titles = {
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
      <Routes>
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
