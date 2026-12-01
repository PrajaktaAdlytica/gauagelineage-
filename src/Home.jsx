import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { cases, environments, faqs, products, scoreMeasures, sourceBank } from './content';
import { Art, Button, FAQ, Icon, SectionTitle } from './components';
import { Status } from './Demo';
import { useHeroIntro } from './motion';

export function ProductCards() {
  return <div className="product-grid">
    {products.map((item,index)=><article className={'product-card product-card--' + item.slug} data-reveal={['left','right','up','right'][index]} key={item.slug}>
      <Link to={'/products/' + item.slug} aria-label={'Explore ' + item.name}>
        <div className="product-card-image"><Art name={item.image}/></div>
        <div className="product-card-body"><p className="eyebrow">{item.tag}</p><h3>{item.name}</h3><p>{item.summary}</p><span className="inline-link">Explore {item.name}</span></div>
      </Link>
    </article>)}
  </div>;
}

const reviewEvents = [
  {date:'12. 10.',title:'Last reliable check',detail:'G-204 passed verification',type:'passed'},
  {date:'24. 10.',title:'Lot released',detail:'LT-433C entered the release log',type:'released'},
  {date:'26. 10.',title:'Gauge failed verification',detail:'+0.018 mm against ±0.005 mm',type:'failed'}
];

function ReviewWindow() {
  return <figure className="review-window" data-animated-visual>
    <figcaption><span>Initial review window</span><span>Selected events · 12.–26. 10. 2026</span></figcaption>
    <div className="review-window-rule" aria-hidden="true"><span data-visual-line/></div>
    <ol>{reviewEvents.map(event=><li key={event.date} className={'review-event review-event--'+event.type} data-visual-step>
      <span className="review-event-point" aria-hidden="true"/>
      <span className="review-event-date">{event.date}</span>
      <strong>{event.title}</strong>
      <span className="review-event-detail">{event.detail}</span>
    </li>)}</ol>
  </figure>;
}

function TraceCardVisual({ index }) {
  if (index === 0) return <div className="trace-card-art trace-scale" aria-label="As-found deviation plus 0.018 millimeters exceeds the plus or minus 0.005 millimeter limit">
    <div className="trace-scale-line" data-visual-line/><span className="trace-scale-band" data-visual-step/><i className="trace-scale-point" data-visual-step/>
    <small>Allowed band</small><small>As found</small>
  </div>;
  const visuals = [
    null,
    ['Certificate','Registry','LinkSimple','Matching serial'],
    ['Inspection','Tool ID','CircleDashed','Unverified link'],
    ['Release log','Lot record','CheckCircle','Release documented']
  ];
  const [from,to,icon,description] = visuals[index];
  return <div className={'trace-card-art trace-pair trace-pair--'+index} aria-label={description}>
    <span data-visual-step>{from}</span><div className="trace-pair-line" data-visual-line/><Icon name={icon} size={20} data-visual-step/><div className="trace-pair-line" data-visual-line/><span data-visual-step>{to}</span>
  </div>;
}

function InspectionExcerpt() {
  const inspection = sourceBank['INS-433C'];
  const fields = Object.fromEntries(inspection.lines);
  return <figure className="inspection-excerpt" data-animated-visual>
    <figcaption><span><Icon name="FileText" size={20}/> Inspection excerpt</span><span>INS-433C · Simulated</span></figcaption>
    <dl>
      <div data-visual-step><dt>Work order</dt><dd>{fields['Work order']}</dd></div>
      <div data-visual-step><dt>Measured value</dt><dd>{fields['Measured value']}</dd></div>
      <div className="inspection-blank" data-visual-step><dt>Recorded instrument ID</dt><dd><span aria-hidden="true">—</span><span>Blank in source</span></dd></div>
    </dl>
    <div className="inspection-excerpt-foot" data-visual-step><p>Lot <strong>LT-433C</strong> was released on 24. 10.. Gauge usage remains unknown.</p><Link className="inline-link" to="/demo?case=GL-001&lot=LT-433C">Inspect the case</Link></div>
  </figure>;
}

export function TraceMap({ sticky = false }) {
  const stages = [
    {icon:'ClipboardText',label:'Calibration',id:'CAL-0918',detail:'+0.018 mm as found',kind:'review'},
    {icon:'LinkSimple',label:'Instrument identity',id:'G-204',detail:'Serial matches register',kind:'clear'},
    {icon:'Path',label:'Inspection',id:'INS-433C',detail:'Tool ID missing',kind:'open'},
    {icon:'FileText',label:'Release',id:'LT-433C',detail:'Release stays on record',kind:'neutral'}
  ];
  return <div className={sticky ? 'trace-pin' : 'trace-board'} data-active="0">
    <div className="trace-top"><div><p className="eyebrow">Investigation map</p><h3>A failed check puts prior measurements in question.</h3></div><Link className="inline-link" to="/demo">Skip to the demo</Link></div>
    <div className="trace-progress" aria-hidden="true"><span/></div>
    <ol className="trace-grid">{stages.map((item,index)=><li className="trace-node" data-step={index} key={item.id} data-animated-visual><span className="trace-icon"><Icon name={item.icon}/></span><span className="trace-label">{item.label}</span><strong>{item.id}</strong><Status tone={item.kind}>{item.detail}</Status><TraceCardVisual index={index}/></li>)}</ol>
    <div className="trace-foot"><span><Icon name="Clock" size={19}/> Initial review window</span><strong>12.–26. 10. 2026</strong><span>Case GL-001</span></div>
  </div>;
}

export function UseCaseCards() {
  const rail = useRef(null);
  function shift(direction) {
    const first = rail.current?.querySelector('article');
    if (!first) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off';
    rail.current.scrollBy({left:direction * (first.offsetWidth + 18),behavior:reduce ? 'instant' : 'smooth'});
  }
  return <>
    <div className="rail-toolbar"><Link className="inline-link" to="/use-cases">All use cases</Link><div className="rail-buttons"><button type="button" onClick={()=>shift(-1)} aria-label="Previous use cases"><Icon name="CaretLeft" size={20}/></button><button type="button" onClick={()=>shift(1)} aria-label="Next use cases"><Icon name="CaretRight" size={20}/></button></div></div>
    <div ref={rail} className="use-case-rail" aria-label="Use cases">
      {environments.map(item=><article key={item.slug} className="use-case-card" data-reveal="up"><Art name={item.image}/><div><Icon name={item.icon} size={26}/><h3>{item.name}</h3><p>{item.summary}</p><Link className="inline-link" to={'/use-cases/' + item.slug}>Explore use case</Link></div></article>)}
    </div>
  </>;
}

const lotOrder = cases[0].lots;

function FeaturedCase({ motion }) {
  const workbench = useRef(null);
  const [active,setActive] = useState(lotOrder.at(-1).id);
  const [playStep,setPlayStep] = useState(null);
  const lot = lotOrder.find(item => item.id === active);
  const playing = motion && playStep !== null;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const next = playStep + 1;
      if (next === lotOrder.length) {
        setPlayStep(null);
        return;
      }
      setActive(lotOrder[next].id);
      setPlayStep(next);
    }, 2050);
    return () => window.clearTimeout(timer);
  },[playing,playStep]);

  useEffect(() => {
    if (!motion) setPlayStep(null);
  },[motion]);

  useEffect(() => {
    if (!playing) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setPlayStep(null);
    });
    const onVisibility = () => {
      if (document.hidden) setPlayStep(null);
    };
    observer.observe(workbench.current);
    document.addEventListener('visibilitychange',onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange',onVisibility);
    };
  },[playing]);

  function selectLot(id) {
    setPlayStep(null);
    setActive(id);
  }

  function toggleWalkthrough() {
    if (playing) {
      setPlayStep(null);
    } else {
      setActive(lotOrder[0].id);
      setPlayStep(0);
    }
  }

  return <section className="feature-case" id="workbench-preview">
    <div className="shell">
      <SectionTitle label="Inside the workbench" title="One released lot still needs an answer."><p>Review the same fictional gauge failure across three lots. Each finding stays attached to the evidence that supports it.</p></SectionTitle>
      <ol className="workbench-flow" aria-label="How the case is reviewed" data-animated-visual>
        <li data-visual-step><Icon name="ClipboardText"/><div><small>Failed verification</small><strong>CAL-0918</strong></div></li>
        <li data-visual-step><Icon name="Path"/><div><small>Selected lot</small><strong key={lot.id} className="workbench-flow-value">{lot.id}</strong></div></li>
        <li data-visual-step><Icon name="MagnifyingGlass"/><div><small>Finding</small><strong key={lot.id} className="workbench-flow-value">{lot.state}</strong></div></li>
      </ol>
      <div className="mini-workbench" data-workbench ref={workbench}>
        <div className="mini-header"><strong><Icon name="ClipboardText" size={20}/>Calibration Impact</strong><span>Demo · Simulated data</span></div>
        <div className="mini-layout">
          <div className="mini-tabs" aria-label="Choose a lot">
            {lotOrder.map(item=><button key={item.id} onClick={()=>selectLot(item.id)} type="button" aria-pressed={active === item.id}><strong>{item.id}</strong><span>{item.state}</span>{playing && active === item.id && <i className="mini-play-progress" aria-hidden="true"/>}</button>)}
          </div>
          <div className="mini-detail">
            <div className="mini-detail-state" key={lot.id} aria-live={playing ? 'off' : 'polite'}>
              <p className="eyebrow">Case GL-001</p><div className="mini-lot"><h3>{lot.id}</h3><Status tone={lot.key}>{lot.state}</Status></div>
              <p>{lot.detail}</p><dl><div><dt>Release status</dt><dd>{lot.release}</dd></div><div><dt>Gauge usage</dt><dd>{lot.usage}</dd></div></dl>
              <div className="mini-source"><Icon name="FileText" size={17}/><span>{lot.refs[0]}</span><span>{lot.usage === 'Unknown' ? 'Tool ID missing' : 'Inspection record'}</span></div>
              <Button to={'/demo?case=GL-001&lot=' + lot.id}>{lot.action}</Button>
            </div>
          </div>
        </div>
        {motion && <div className="mini-toolbar"><button type="button" className="film-control film-control--light" aria-pressed={playing} onClick={toggleWalkthrough}><Icon size={17} name={playing ? 'Pause' : 'Play'}/>{playing ? 'Stop walkthrough' : 'Play the three-lot walkthrough'}</button></div>}
      </div>
      <div className="section-actions"><Button to="/demo" kind="outline">Open the case workbench</Button><Link to="/resources/example-record" className="inline-link">See the example record</Link></div>
    </div>
  </section>;
}

function CinematicHero({ motion }) {
  const root = useRef(null);
  const { state, control, skip } = useHeroIntro(root,motion);
  return <section className="home-hero film-hero" data-hero ref={root}>
    <div className="hero-camera" aria-hidden="true">
      <div className="hero-world"><picture><source media="(max-width: 640px)" srcSet="/media/loom-film-small.webp"/><img src="/media/loom-film.webp" alt="" width="1536" height="1024" fetchPriority="high" decoding="async"/></picture></div>
      {motion && <div className="hero-macro"><Art name="loom-film-macro" eager/></div>}
    </div>
    <div className="shell home-hero-inner">
      <div className="hero-copy">
        <h1><span className="hero-line"><span>Follow the <em>gauge.</em></span></span>{' '}<span className="hero-line"><span>Find the lots.</span></span></h1>
        <div className="hero-enter"><p>See which released lots a failed gauge could have affected.</p><div className="hero-actions"><Button to="/demo">Explore the demo</Button><a className="hero-scroll" href="#story"><Icon name="ArrowDown" size={16}/> Follow the thread</a></div></div>
      </div>
      <div className="film-footer"><span className="film-caption">Calibration evidence, from gauge to lot</span>{motion && <div className="film-transport">
        <span className="film-progress" aria-hidden="true"><i/></span>
        <button type="button" className="film-control" onClick={control}><Icon size={17} name={state === 'playing' ? 'Pause' : state === 'paused' ? 'Play' : 'ArrowCounterClockwise'}/>{state === 'playing' ? 'Pause reveal' : state === 'paused' ? 'Resume reveal' : 'Replay reveal'}</button>
        {state !== 'ready' && <button type="button" className="film-control" onClick={skip}>Skip</button>}
      </div>}</div>
    </div>
  </section>;
}

function SourceDocument({ id, side }) {
  const { type, date, version, lines } = sourceBank[id];
  const fields = Object.fromEntries(lines);
  const alias = fields['Instrument label'] ?? fields['Gauge alias'];
  const serial = fields['Manufacturer serial'];
  return <article className={'comparison-document comparison-document--' + side}>
    <div className="comparison-document-icon"><Icon name="FileText" size={23}/></div>
    <p className="comparison-document-type">{type}</p>
    <h3>{id}</h3>
    <p className="comparison-document-date">{version} · {date}</p>
    <dl><div><dt>{id === 'CAL-0918' ? 'Certificate name' : 'Register alias'}</dt><dd>{alias}</dd></div>
      <div className="comparison-serial"><dt>Manufacturer serial</dt><dd>{serial}</dd></div>
    </dl>
  </article>;
}

function SourceComparison() {
  return <section className="matching-section source-comparison">
    <div className="shell">
      <div className="comparison-intro">
        <SectionTitle label="Source comparison" title="Different names. Same serial."/>
        <div data-reveal="right"><p>The certificate and register share a serial. The inspection still has to show which tool was used on the released lot.</p><Button to="/demo?case=GL-001&lot=LT-433C&view=compare" kind="outline">Compare sources in the demo</Button></div>
      </div>
      <div className="comparison-board" data-comparison>
        <div className="comparison-kicker"><strong><Icon name="GitBranch" size={19}/> Instrument identity</strong><span>Demo · Simulated data</span></div>
        <div className="comparison-grid">
          <SourceDocument id="CAL-0918" side="left"/>
          <div className="comparison-join">
            <div className="comparison-trace comparison-trace--left" aria-hidden="true"/><div className="comparison-trace comparison-trace--right" aria-hidden="true"/>
            <div className="comparison-match"><div><Icon name="LinkSimple" size={19}/></div><span>Matching serial</span><strong>MX-18427</strong></div>
          </div>
          <SourceDocument id="REG-0204" side="right"/>
        </div>
        <dl className="comparison-outcomes"><div><dt>Gauge identity</dt><dd><Status tone="clear">Suggested match</Status></dd></div><div><dt>Lot LT-433C</dt><dd><Status tone="open">Tool ID missing</Status></dd></div></dl>
      </div>
    </div>
  </section>;
}

export function Home({ motion }) {
  return <>
    <CinematicHero motion={motion}/>

    <section id="story" tabIndex={-1} className="review-section">
      <div className="shell">
        <div className="review-intro" data-reveal="up">
          <div><p className="eyebrow">Calibration impact</p><h2>Which lots need a second look?</h2></div>
          <p>The last reliable check and the failed verification define the initial review window. Use recorded gauge history to decide which lots in that window need review.</p>
        </div>
        <ReviewWindow/>
      </div>
    </section>

    <section className="trace-section" aria-label="Investigation workflow"><div className="shell"><TraceMap sticky/></div></section>

    <section className="gap-section gap-full" id="missing-link">
      <Art name="weave-gap" className="gap-backdrop" alt="" width="1254" height="1254"/>
      <div className="shell inspection-chapter">
        <div className="gap-copy" data-reveal="left"><p className="eyebrow">The missing link</p><h2>The tool ID is missing.</h2><p>The release log shows what happened to the lot. The inspection record leaves open which gauge was used.</p></div>
        <InspectionExcerpt/>
      </div>
    </section>

    <FeaturedCase motion={motion}/>

    <section className="section-space shell modules-section">
      <SectionTitle label="The platform" title="Four products. One investigation trail."><p>Start with the failed check. Follow the records to a decision your team can explain.</p></SectionTitle>
      <ProductCards/>
    </section>

    <SourceComparison/>

    <section className="section-space shell use-case-section">
      <SectionTitle label="Use cases" title="Different records. The same review discipline."><p>Start with the decision you own, whether it follows a released lot, an issued report or a certificate handoff.</p></SectionTitle>
      <UseCaseCards/>
    </section>

    <section className="proof-section">
      <div className="shell proof-layout">
        <SectionTitle label="Evaluation" title="Replay a case your team already closed."><p>Compare GaugeLineage with your existing process on 25 historic calibration exceptions. A paid Calibration Impact replay is quoted after discovery.</p><div className="button-row"><Button to="/pilot">Request a paid pilot</Button><Button to="/pricing" kind="outline">Scope and pricing</Button></div></SectionTitle>
        <div className="score-preview" data-reveal="down"><div><Icon name="ClipboardText" size={24}/><h3>Evaluation scorecard</h3></div>{scoreMeasures.map(([title])=><p key={title}><Icon name="Check" size={16}/>{title}</p>)}<Link to="/resources/evaluation-scorecard" className="inline-link">Review the scorecard</Link></div>
      </div>
    </section>

    <section className="section-space shell faq-layout">
      <SectionTitle label="Questions" title="Keep the evidence reviewable."><p>Agree on access, retention and review authority before sharing evaluation records.</p><Link to="/trust" className="inline-link">How evidence is handled</Link></SectionTitle>
      <FAQ entries={faqs}/>
    </section>

    <section className="closing-section"><Art name="weave-crossing"/><div className="shell"><SectionTitle title="Bring one case your team remembers."><p>Tell us what failed, which records exist and who owned the decision.</p><div className="button-row"><Button to="/pilot">Request a paid pilot</Button><Button to="/demo" kind="light">Explore the demo</Button></div></SectionTitle></div></section>
  </>;
}
