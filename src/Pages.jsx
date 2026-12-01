import { useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { environments, faqs, products, scoreMeasures } from './content';
import { Art, Artifact, Button, downloadJson, FAQ, Icon, SectionTitle } from './components';
import { ProductCards, TraceMap, UseCaseCards } from './Home';

export function InteriorHero({ label, headline, summary, image, artifact, children }) {
  return <section className="interior-hero">
    <div className="shell interior-grid">
      <div data-reveal="left"><p className="eyebrow">{label}</p><h1>{headline}</h1><p>{summary}</p>{children}</div>
      <div className="interior-visual">{image && <Art name={image} eager/>}{artifact && <Artifact data={artifact}/>}</div>
    </div>
  </section>;
}

function Steps({ steps, label = 'Workflow', title = 'From evidence to review.' }) {
  return <section className="section-space shell"><SectionTitle label={label} title={title}/><ol className="step-grid">
    {steps.map(([name,description],index)=><li data-reveal={['left','up','right'][index % 3]} key={name}><div className="step-icon"><Icon name={['FileText','GitBranch','ClipboardText'][index % 3]} size={27}/></div><h3>{name}</h3><p>{description}</p></li>)}
  </ol></section>;
}

function InnerCTA({ title = 'Bring one case your team remembers.' }) {
  return <section className="inner-cta"><div className="shell"><div data-reveal="left"><h2>{title}</h2><div className="button-row"><Button to="/pilot">Request a paid pilot</Button><Button to="/demo" kind="light">Explore the demo</Button></div></div><Art name="weave-crossing"/></div></section>;
}

export function Platform() {
  return <>
    <InteriorHero label="Platform" headline="Trace evidence across the quality workflow." summary="From a supplier certificate to a reviewed decision, see the origin of each finding and where a record still has a gap." image="loom">
      <div className="button-row"><Button to="/demo">Explore the demo</Button><Button to="/products/calibration-impact" kind="outline">Calibration Impact</Button></div>
    </InteriorHero>
    <section className="section-space shell"><TraceMap/></section>
    <section className="section-space shell"><SectionTitle label="Products" title="One investigation. Four responsibilities."/><ProductCards/></section>
    <Steps label="Review authority" title="Put each decision with the right person." steps={[
      ['Data owner','Authorizes the exact records and access used for the review.'],
      ['Metrology lead','Checks instrument identity, conditions and the review scope.'],
      ['Quality reviewer','Records the outcome, evidence, unresolved items and next action.']
    ]}/><InnerCTA/>
  </>;
}

export function ProductPage({ item }) {
  const next = products[(products.indexOf(item) + 1) % products.length];
  return <>
    <InteriorHero label={item.name} headline={item.headline} summary={item.summary} image={item.image} artifact={item.artifact}><div className="button-row"><Button to="/demo">Open the fictional case</Button><Button to={'/pilot?interest=' + item.slug} kind="outline">Discuss this scope</Button></div></InteriorHero>
    <Steps steps={item.steps}/>
    <section className="matching-section"><div className="shell matching-layout"><SectionTitle label="Evidence in context" title="Make the source easy to check."><p>Show record names, dates and the proposed finding in the same review. A quality reviewer owns the follow-up.</p><Link className="inline-link" to={'/products/' + next.slug}>Continue to {next.name}</Link></SectionTitle><div data-reveal="right"><Artifact data={item.artifact}/></div></div></section>
    <section className="section-space shell faq-layout"><SectionTitle label={item.name} title="Before a scoped evaluation."/><FAQ entries={faqs.slice(0,4)}/></section>
    <InnerCTA/>
  </>;
}

export function UseCases() {
  return <><InteriorHero label="Use cases" headline="Different evidence. The same review discipline." summary="Start with the decision you own. Follow a released lot, an issued test report or a certificate handed off to a customer’s quality team." image="module-usage"/><section className="section-space shell"><UseCaseCards/></section><InnerCTA/></>;
}

export function UseCasePage({ item }) {
  return <><InteriorHero label={item.name} headline={item.headline} summary={item.summary} image={item.image} artifact={item.artifact}><div className="button-row"><Button to={item.slug === 'testing-labs' ? '/demo?case=GL-002' : '/demo'}>Explore the fictional case</Button><Button kind="outline" to="/pilot">Discuss an evaluation</Button></div></InteriorHero><Steps label="Evidence path" steps={item.steps}/><InnerCTA/></>;
}

export function Pricing() {
  return <><InteriorHero label="Pilot & pricing" headline="Scope the evaluation around the records you have." summary="Start with a paid Calibration Impact replay. If the comparison supports rollout, scope an annual add-on by site and instrument volume." image="module-record"><Button to="/pilot">Request a paid pilot</Button></InteriorHero>
    <section className="section-space shell"><div className="price-grid"><article data-reveal="left"><Icon name="ClipboardText" size={31}/><p className="eyebrow">First engagement</p><h2>Paid evaluation</h2><strong>Quoted in CZK after discovery</strong><p>One proposed site and 25 historic calibration exceptions, subject to authorized record access and agreement on scope.</p><Button to="/pilot">Scope the replay</Button></article><article data-reveal="right"><Icon name="FileText" size={31}/><p className="eyebrow">Annual add-on</p><h2>1 071 840 CZK<span> / year</span></h2><strong>Pricing hypothesis</strong><p>Converted at 22.330 CZK per USD on 1. 12. 2026. Pricing and rollout depend on site and instrument volume, data effort and the agreed review workflow.</p><Button to="/resources/evaluation-scorecard" kind="outline">Review evaluation measures</Button></article></div></section>
    <section className="section-space shell faq-layout"><SectionTitle label="Scoping" title="What we agree before the replay."/><FAQ entries={faqs.slice(2)}/></section><InnerCTA/></>;
}

const forms = {
  pilot:{label:'Paid evaluation',title:'Request a Calibration Impact pilot.',summary:'Tell us about a calibration failure, who owns the investigation and which record types your team can authorize.',artifact:['Proposed evaluation','Lead module','Calibration Impact','Scope','One site · 25 historic exceptions','Quote','After discovery']},
  contact:{label:'Contact',title:'Talk to GaugeLineage.',summary:'Choose an evaluation, partnership, workspace access or research inquiry.',artifact:['Contact routes','Evaluation','Calibration Impact pilot','Workspace access','Sign-in preview','Research','Evaluation methodology']},
  feedback:{label:'Preview feedback',title:'Where would your team need more evidence?',summary:'Share which source you would check next and whether the proposed follow-up is clear.',artifact:['Fictional record LT-433C','Recorded release','Released','Gauge usage','Unknown','Next source','Shift issue log']}
};

function Select({ name, label, children, required = true, defaultValue = '' }) {
  return <label>{label}<select name={name} required={required} defaultValue={defaultValue}><option value="" disabled={required}>Select an option</option>{children}</select></label>;
}

export function Intake({ variant }) {
  const model = forms[variant];
  const [parameters] = useSearchParams();
  const interest = products.find(product=>product.slug === parameters.get('interest'))?.name || 'Calibration Impact';
  const [draft,setDraft] = useState(null);
  const result = useRef(null);
  const pilot = variant === 'pilot';
  const feedback = variant === 'feedback';
  function submit(event) {
    event.preventDefault();
    setDraft({classification:'Local preview draft',type:variant,answers:Object.fromEntries(new FormData(event.currentTarget))});
    requestAnimationFrame(()=>result.current?.focus());
  }
  return <section className="section-space shell form-page">
    <div><p className="eyebrow">{model.label}</p><h1>{model.title}</h1><p className="page-summary">{model.summary}</p><Artifact data={model.artifact}/>{pilot && <div className="form-links"><Link to="/pricing" className="inline-link">See pricing and scope</Link><Link to="/demo" className="inline-link">Explore the public demo</Link></div>}</div>
    <form className="site-form" onSubmit={submit}>
      <div className="form-head"><Icon name={feedback ? 'FileText' : 'ClipboardText'} size={26}/><div><h2>{pilot ? 'Pilot intake' : feedback ? 'Feedback draft' : 'Contact draft'}</h2><p>Preview only. Your details stay in this page unless you download the draft.</p></div></div>
      {!feedback && <div className="field-grid"><label>Full name<input name="name" autoComplete="name" required/></label><label>Work email<input name="email" type="email" autoComplete="email" required/></label><label>Organization<input name="organization" autoComplete="organization" required/></label><label>Role<input name="role" autoComplete="organization-title" required/></label></div>}
      {pilot && <div className="field-grid">
        <Select name="orgType" label="Organization type">{['Manufacturer','Testing laboratory','Integrator','Calibration provider','Other'].map(value=><option key={value}>{value}</option>)}</Select>
        <Select name="interest" label="Module interest" defaultValue={interest}>{products.map(item=><option key={item.name}>{item.name}</option>)}</Select>
        <label>Proposed site count<input type="number" name="siteCount" min="1" max="999" defaultValue="1" required/></label><label>Budget owner role<input name="buyer" placeholder="e.g. Director of Quality" required/></label>
        <Select name="instrumentVolume" label="Instrument volume">{['Under 100','100 to 499','500 to 1,999','2,000 or more','Unknown'].map(value=><option key={value}>{value}</option>)}</Select>
        <Select name="dataReadiness" label="Data readiness">{['Unknown','Authorization pending','Sample extracts available subject to approval','Approved for a scoped evaluation'].map(value=><option key={value}>{value}</option>)}</Select>
        <Select name="reviewerReadiness" label="Review owner">{['Named internally','Role identified','To be decided'].map(value=><option key={value}>{value}</option>)}</Select>
        <label>Desired outcome<input name="goal" required/></label>
      </div>}
      {!pilot && !feedback && <Select name="topic" label="Inquiry topic">{['Evaluation','Partnership','Workspace access','Research','Other'].map(value=><option key={value}>{value}</option>)}</Select>}
      {feedback && <div className="field-grid"><Select name="clarity" label="Was the next action clear?">{['Yes','Somewhat','No'].map(value=><option key={value}>{value}</option>)}</Select><label>Role (optional)<input name="role"/></label></div>}
      <label>{pilot ? 'Existing workflow and available record types' : feedback ? 'What would you check next?' : 'Message'}
        <textarea name="context" rows={4} required={!feedback} placeholder={pilot ? 'Describe record types and process. Leave out actual records and identifiers.' : undefined}/></label>
      {feedback ? <label>Work email for follow-up (optional)<input name="email" type="email"/></label> :
        <Select name="followup" label="Follow-up preference"><option>Email me about this request</option><option>Do not contact me</option></Select>}
      <Button type="submit">Prepare {pilot ? 'pilot' : feedback ? 'feedback' : 'contact'} draft</Button>
      {draft && <div className="form-result" ref={result} tabIndex={-1} role="status"><Icon name="CheckCircle"/><div><strong>Draft prepared.</strong><p>Save a copy for your records. The preview does not transmit it.</p><Button type="button" kind="outline" onClick={()=>downloadJson('gaugelineage-' + variant + '-draft.json',draft)}><Icon name="DownloadSimple" size={17}/>Download draft</Button></div></div>}
    </form>
  </section>;
}

export function SignIn() {
  const [revealed,setRevealed] = useState(false);
  const result = useRef(null);
  return <section className="section-space shell form-page access-page"><div><p className="eyebrow">Workspace access</p><h1>Sign in to your quality workspace.</h1><p className="page-summary">Use your work email to request access when workspace authentication is available.</p><Art name="module-record" className="sign-in-art"/></div><form className="site-form" onSubmit={event=>{event.preventDefault();setRevealed(true);requestAnimationFrame(()=>result.current?.focus());}}><div className="form-head"><Icon name="ShieldCheck" size={28}/><div><h2>GaugeLineage workspace</h2><p>Workspace access is in concept preview.</p></div></div><label>Work email<input name="email" type="email" autoComplete="email" required/></label><Button type="submit">Preview secure sign-in</Button>{revealed && <p ref={result} tabIndex={-1} role="status" className="form-result">Sign-in preview complete. Live authentication and email delivery are unavailable.</p>}<div className="form-links"><Link to="/contact" className="inline-link">Need access?</Link><Link to="/demo" className="inline-link">Open the public demo</Link></div></form></section>;
}

const infoPages = {
  about:{label:'About GaugeLineage',headline:'Evidence for the decisions that follow a failed calibration.',summary:'GaugeLineage is a concept for teams that need to trace an out-of-limit instrument to the measurements and batches they may need to review.',image:'loom',title:'A review that can be explained later.',steps:[['Start from the source','Keep the stated limits and readings with the original certificate.'],['Show the uncertainty','Give incomplete records a clear finding and a next step.'],['Leave authority with quality','The reviewer owns the resulting scope and disposition.']]},
  trust:{label:'Trust',headline:'Review the evidence. Keep the authority.',summary:'Authorized quality teams own review decisions. The public workspace uses fictional data and simulated actions.',image:'weave-gap',title:'Agree the boundaries before sharing records.',steps:[['Public preview','All demo cases and reviewers are fictional. Decisions are local to the demo.'],['Evaluation scope','Agree on authorization, access, retention and deletion before data transfer.'],['Decision provenance','Keep sources, dates, owner and unresolved evidence beside the decision.']]},
  methodology:{label:'Methodology',headline:'Start with the check. Follow the evidence.',summary:'Set an initial window, compare where the instrument was used, and keep unresolved links visible until someone can verify them.',image:'weave-crossing',title:'Give the reviewer a repeatable investigation path.',steps:[['Bound the window','Start at the last documented reliable check and end at the failed verification.'],['Corroborate the link','Check recorded use, measurement band and source dates against the site rule.'],['Record the outcome','Keep unknowns open and attach the evidence needed to follow up.']]}
};

export function InfoPage({ variant }) {
  const page = infoPages[variant];
  return <><InteriorHero {...page}><Button to={variant === 'methodology' ? '/resources/evaluation-scorecard' : '/contact'}>{variant === 'methodology' ? 'Review the scorecard' : 'Talk to GaugeLineage'}</Button></InteriorHero>{variant === 'methodology' && <section className="section-space shell"><TraceMap/></section>}<Steps title={page.title} steps={page.steps}/><InnerCTA/></>;
}

export function ExampleRecord() {
  return <><InteriorHero label="Example record" headline="Read a decision back to its source." summary="See how an example export preserves a local reviewer decision, an unresolved gap and the next action." image="module-record" artifact={products[3].artifact}><a href="/example-record.json" className="button button--primary" download><Icon name="DownloadSimple" size={18}/> Download fictional record</a></InteriorHero><Steps label="Record contents" title="Keep the review tied to its evidence." steps={[['Finding','Released lot LT-433C has a missing tool ID. Gauge usage remains Unknown.'],['Decision','Priya Vale keeps the fictional lot in review. The original release remains recorded.'],['Follow-up','Request the shift issue log from the cell lead and record the source when available.']]}/><InnerCTA/></>;
}

export function Scorecard() {
  return <><InteriorHero label="Evaluation scorecard" headline="Measure the replay against your current investigation." summary="Agree on scoring and adverse outcomes before starting. Use the same authorized records for both workflows across 25 historic calibration exceptions." image="module-impact"/><section className="section-space shell"><div className="score-table" tabIndex={0} role="region" aria-label="Evaluation scorecard table"><table><thead><tr><th>Measure</th><th>Incumbent</th><th>GaugeLineage-assisted</th><th>Agreed threshold</th></tr></thead><tbody>{scoreMeasures.map(([name,description])=><tr key={name}><th>{name}<small>{description}</small></th><td>Pending</td><td>Pending</td><td>Agree in scope</td></tr>)}</tbody></table></div></section><InnerCTA title="Discuss a fair comparison."/></>;
}

export function Sources() {
  const sources = [
    ['MOX Metrology Process Studio','Example of calibration-standard impact and test-point tracing.','https://moxpage.com/mps/'],
    ['Nestack calibration agent','Example of using gauge-usage records in a customer-led impact review.','https://nestack.com/manufacturing/agent-care/calibration-metrology-agent/'],
    ['Beamex CMX analytics','Existing calibration analytics and review workflows.','https://www.beamex.com/us/calibration-software/cmx/analytics-dashboard/'],
    ['GAGEtrak Pro documentation','Existing gauge history and management capabilities.','https://gagetrak.com/wp-content/uploads/GAGEtrak_Pro_8_Intro_Guide.pdf'],
    ['High QA tool and gauge management','Existing tooling and gauge-management workflows.','https://highqa.com/tool-gage-management/']
  ];
  return <><InteriorHero label="Research" headline="Sources behind the proposed workflow." summary="Published materials describe existing workflows and tools. A paid replay is the proposed test of fit, accuracy and implementation effort." image="module-intake"/><section className="section-space shell resource-grid">{sources.map(([title,detail,url])=><article data-reveal="up" key={title}><Icon name="FileText"/><h2>{title}</h2><p>{detail}</p><a className="inline-link" href={url} target="_blank" rel="noreferrer">Open source</a></article>)}</section></>;
}

export function Legal({ variant }) {
  const privacy = variant === 'privacy';
  return <section className="section-space shell legal-page"><p className="eyebrow">Concept preview</p><h1>{privacy ? 'Privacy and data use.' : 'Using the GaugeLineage preview.'}</h1><div className="legal-grid"><article><h2>{privacy ? 'Public preview' : 'Fictional examples'}</h2><p>{privacy ? 'Public demo records, people and companies are fictional. Review actions stay in the open browser session.' : 'This site illustrates a proposed calibration impact workflow. Information in the public demo is fictional and prepared for evaluation.'}</p><h2>{privacy ? 'Local drafts' : 'Authorized use'}</h2><p>{privacy ? 'Business contact and scope details entered into preview forms stay in the page and may be downloaded locally. The preview does not send them.' : 'Enter only business context you are authorized to provide. Use a separately agreed transfer path for actual source records.'}</p><h2>{privacy ? 'A scoped evaluation' : 'Separate pilot terms'}</h2><p>A paid evaluation would use separate agreed scope, access, retention and authorization terms.</p><Link to="/contact" className="inline-link">Contact GaugeLineage</Link></article><Art name="module-record"/></div></section>;
}

export function NotFound() {
  return <InteriorHero label="Page not found" headline="Return to the investigation." summary="Use the homepage or open the fictional case directly." image="module-usage"><Button to="/">Back to the homepage</Button></InteriorHero>;
}
