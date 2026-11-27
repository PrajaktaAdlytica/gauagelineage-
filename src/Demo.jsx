import { useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { cases, sourceBank } from './content';
import { Art, Button, Icon, downloadJson } from './components';

export function Status({ tone = 'neutral', children }) {
  return <span className={'status status--' + tone}>{children}</span>;
}

const filterOptions = [['all','All'],['review','Potentially affected'],['clear','Exclusion supported'],['open','Unknown']];

function SourceCard({ id }) {
  const source = sourceBank[id];
  return <section className="source-card" aria-label={source.type + ' ' + id}>
    <div className="source-card-top"><Icon name="FileText" size={18}/><span>{source.type}</span></div>
    <h3>{id}</h3>
    {(source.version || source.date) && <p className="source-meta">{[source.version,source.date].filter(Boolean).join(' · ')}</p>}
    <dl>{source.lines.map(([label,value])=><div key={label} className={value === 'MX-18427' ? 'serial-match' : ''}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
  </section>;
}

export function Demo() {
  const [params,setParams] = useSearchParams();
  const caseData = cases.find(item => item.id === params.get('case')) || cases[0];
  const [filter,setFilter] = useState('all');
  const [source,setSource] = useState(null);
  const [compare,setCompare] = useState(() => params.get('view') === 'compare' && caseData.id === 'GL-001');
  const [identity,setIdentity] = useState(false);
  const [decisions,setDecisions] = useState({});
  const [editing,setEditing] = useState(false);
  const [followup,setFollowup] = useState('');
  const [notice,setNotice] = useState('');
  const followupField = useRef(null);
  const filtered = caseData.lots.filter(lot => filter === 'all' || lot.key === filter);
  const currentLot = filtered.find(lot => lot.id === params.get('lot')) || filtered.at(-1);
  const decision = currentLot && decisions[currentLot.id];
  const interactiveSource = currentLot && (currentLot.refs.includes(source) ? source : currentLot.refs[0]);
  const firstCase = caseData.id === 'GL-001';

  function clearView() {
    setSource(null);
    setCompare(false);
    setEditing(false);
    setFollowup('');
    setNotice('');
  }

  function pickCase(item) {
    setFilter('all');
    clearView();
    setParams({case:item.id,lot:item.lots.at(-1).id},{replace:true});
  }

  function pickLot(lot) {
    clearView();
    setParams({case:caseData.id,lot:lot.id},{replace:true});
  }

  function reset() {
    setDecisions({});
    setIdentity(false);
    pickCase(cases[0]);
    setNotice('Demo reset to the original fictional records.');
  }

  function saveDecision(event) {
    event.preventDefault();
    if (!followup) return;
    setDecisions(old => ({...old,[currentLot.id]:{action:currentLot.action,followup,timestamp:new Date().toISOString()}}));
    setEditing(false);
    setNotice('Simulated review saved. The original release record is preserved.');
  }

  function exportDecision() {
    const record = {
      schemaVersion:'1.0',classification:'DEMO · SIMULATED DATA',
      caseId:caseData.id,organization:caseData.org,instrument:caseData.instrument,investigationWindow:caseData.window,
      subject:{id:currentLot.id,originalReleaseStatus:currentLot.release,recordedUsage:currentLot.usage},
      sources:currentLot.refs.map(id => ({id,...sourceBank[id]})),
      proposedFinding:currentLot.state,
      gaugeIdentity:firstCase ? {status:identity ? 'Confirmed in demo' : 'Suggested',references:['CAL-0918','REG-0204']} : undefined,
      review:{reviewer:caseData.reviewer,status:decision ? (currentLot.key === 'open' ? 'Open · Awaiting evidence' : 'Decision recorded') : 'Pending reviewer',...decision},
      nextAction:decision?.followup || currentLot.follow
    };
    downloadJson('gaugelineage-' + currentLot.id.toLowerCase() + '.json',record);
    setNotice('Fictional decision record downloaded.');
  }

  return <div className="demo-page">
    <section className="demo-intro shell">
      <div><p className="eyebrow">Public workbench · Simulated data</p><h1>A failed gauge.<br/>A trace to follow.</h1><p>Choose a fictional case, compare original sources and record what the quality reviewer would do next.</p></div>
      <Art name="module-impact" className="demo-art" alt="" eager/>
    </section>
    <section className="shell demo-shell" aria-label="GaugeLineage demo workbench">
      <div className="workbench">
        <div className="workbench-top"><div><Icon name="ClipboardText" size={23}/><strong>Calibration Impact</strong><span>Demo workspace</span></div><button type="button" onClick={reset} className="text-control"><Icon name="ArrowCounterClockwise" size={18}/>Reset preview</button></div>
        <div className="case-tabs" aria-label="Fictional cases">
          {cases.map(item=><button key={item.id} type="button" aria-pressed={item.id === caseData.id} onClick={() => pickCase(item)}><span>{item.id}</span>{' '}{item.name}</button>)}
        </div>
        <div className="workbench-context"><div><p className="eyebrow">{caseData.org}</p><h2>{caseData.instrument} · {caseData.name}</h2></div><div><Icon name="Clock" size={19}/>{caseData.window}</div>{caseData.reading && <div><strong>{caseData.reading}</strong> against {caseData.limit}</div>}</div>
        <div className="workbench-grid">
          <aside className="workbench-queue" aria-label="Candidate lots and reports">
            <div className="queue-title"><strong>Review queue</strong><span>{filtered.length}</span></div>
            <label className="filter-label">Finding<select value={filter} onChange={(event)=>{ setFilter(event.target.value); clearView(); }}>{filterOptions.map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label>
            {filtered.map(lot=><button type="button" className="queue-item" key={lot.id} aria-pressed={lot.id === currentLot?.id} onClick={() => pickLot(lot)}><strong>{lot.id}</strong><Status tone={lot.key}>{lot.state}</Status></button>)}
            {!filtered.length && <div className="queue-empty"><p>No records match this finding.</p><button className="text-control" onClick={() => setFilter('all')}>Clear filter</button></div>}
          </aside>
          {currentLot && <>
            <section className="workbench-detail" aria-label="Selected record">
              <div className="detail-head"><p className="eyebrow">{firstCase ? 'Inspection and review' : 'Test run and review'}</p><h3>{currentLot.id}</h3><Status tone={currentLot.key}>{currentLot.state}</Status></div>
              <p>{currentLot.detail}</p>
              <dl className="detail-facts"><div><dt>{firstCase ? 'Release status' : 'Report status'}</dt><dd>{currentLot.release}</dd></div><div><dt>Gauge usage</dt><dd>{currentLot.usage}</dd></div><div><dt>Assigned reviewer</dt><dd>{caseData.reviewer}</dd></div></dl>
              <div className="review-followup"><Icon name={currentLot.key === 'open' ? 'CircleDashed' : 'CheckCircle'}/><div><strong>{decision ? (currentLot.key === 'open' ? 'Open · Awaiting evidence' : 'Decision recorded') : 'Suggested next action'}</strong><p>{decision?.followup || currentLot.follow}</p>{decision && <small>{decision.action} · {caseData.reviewer}</small>}</div></div>
              {editing ? <form className="decision-form" onSubmit={saveDecision}><label>Follow-up<select required value={followup} ref={followupField} onChange={event => setFollowup(event.target.value)}><option value="">Choose a follow-up</option>{currentLot.options.map(option=><option key={option}>{option}</option>)}</select></label><div className="button-row"><Button type="submit">Save simulated review</Button><Button kind="outline" type="button" onClick={()=>setEditing(false)}>Cancel</Button></div></form> :
                <div className="button-row"><Button type="button" onClick={()=>{setEditing(true);setFollowup(decision?.followup || '');requestAnimationFrame(()=>followupField.current?.focus());}}>{decision ? 'Edit review' : currentLot.action}</Button><Button kind="outline" type="button" onClick={exportDecision}><Icon name="DownloadSimple" size={17}/>Export record</Button></div>}
            </section>
            <section className="workbench-evidence" aria-label="Source evidence">
              <div className="evidence-heading"><strong>Sources</strong>{firstCase && <button type="button" className="text-control" aria-pressed={compare} onClick={()=>setCompare(!compare)}>{compare ? 'Source list' : 'Compare gauge IDs'}</button>}</div>
              {compare ? <div className="compare-view"><p>Both records list serial <strong>MX-18427</strong>. The match supports gauge identity. Actual use on LT-433C remains unknown.</p><SourceCard id="CAL-0918"/><SourceCard id="REG-0204"/>
                <button className="text-control" type="button" aria-pressed={identity} onClick={()=>{setIdentity(!identity);setNotice(identity ? 'Gauge identity suggestion left open.' : 'Gauge identity confirmed in this demo. Lot usage is unchanged.');}}>{identity ? 'Leave identity suggestion open' : 'Confirm gauge identity'}</button></div> :
                <><div className="source-tabs" aria-label="Select a source">{currentLot.refs.map(id=><button key={id} type="button" aria-pressed={id === interactiveSource} onClick={()=>setSource(id)}>{id}</button>)}</div><SourceCard id={interactiveSource}/></>}
            </section>
          </>}
        </div>
        <div className="workbench-foot"><span role="status">{notice || 'Simulated data · Decisions stay in this browser session.'}</span><Link to="/feedback">Share preview feedback</Link></div>
      </div>
    </section>
  </div>;
}
