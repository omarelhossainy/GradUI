/* ============================================================
   PathFinder — Student Analysis Engine pages
   window: StudentAnalysisPage, AdvisorConsole
   ============================================================ */
const { useState: useAS, useRef: useAR, useEffect: useAE } = React;

let _gpaUid = 0;

/* ---------------- GPA-over-time line chart (theme-aware SVG) ---------------- */
function GpaChart({ history, min, minLabel }){
  const uid = useAR("gpaFill_" + (++_gpaUid)).current;
  const W = 760, H = 320, padL = 42, padR = 66, padT = 18, padB = 56;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const yMax = 4;
  const x = (i) => padL + (history.length === 1 ? plotW / 2 : (i / (history.length - 1)) * plotW);
  const y = (g) => padT + (1 - g / yMax) * plotH;
  const pts = history.map((d, i) => [x(i), y(d.gpa)]);
  const linePath = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const areaPath = linePath + ` L ${pts[pts.length-1][0].toFixed(1)} ${(padT+plotH).toFixed(1)} L ${pts[0][0].toFixed(1)} ${(padT+plotH).toFixed(1)} Z`;
  const yTicks = [0,1,2,3,4];

  const [draw, setDraw] = useAS(false);
  useAE(()=>{ const t=setTimeout(()=>setDraw(true),80); return ()=>clearTimeout(t); },[]);

  return (
    <svg className="gpa-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="GPA over time">
      <defs>
        <linearGradient id={uid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--primary-bright)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--primary-bright)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* horizontal grid + y labels */}
      {yTicks.map(t=>(
        <g key={t}>
          <line className="grid-l" x1={padL} y1={y(t)} x2={W-padR} y2={y(t)} />
          <text className="axis-t" x={padL-10} y={y(t)+4} textAnchor="end">{t}</text>
        </g>
      ))}

      {/* min / target line */}
      <line className="min-l" x1={padL} y1={y(min)} x2={W-padR} y2={y(min)} />
      <text className="min-t" x={W-padR+8} y={y(min)+4}>{minLabel}</text>

      {/* area + line */}
      <path className="area" d={areaPath} fill={`url(#${uid})`} style={{opacity:draw?0.5:0,transition:"opacity .8s ease .3s"}} />
      <path className="line" d={linePath}
        style={{strokeDasharray:1400, strokeDashoffset: draw?0:1400, transition:"stroke-dashoffset 1.1s cubic-bezier(.4,0,.2,1)"}} />

      {/* dots */}
      {pts.map((p,i)=>(
        <circle key={i} className={"dot"+(i===pts.length-1?" dot-last":"")} cx={p[0]} cy={p[1]}
          r={i===pts.length-1?5:4} style={{opacity:draw?1:0,transition:`opacity .4s ease ${0.5+i*0.06}s`}} />
      ))}

      {/* x labels (rotated) */}
      {history.map((d,i)=>(
        <text key={i} className="x-t" x={x(i)} y={padT+plotH+18}
          textAnchor="end" transform={`rotate(-32 ${x(i)} ${padT+plotH+18})`}>{d.term}</text>
      ))}
    </svg>
  );
}

/* ---------------- small stub button (backend-ready, inert) ---------------- */
function StubBtn({ icon, label, primary, sm }){
  const [toast, setToast] = useAS(false);
  function ping(){ setToast(true); clearTimeout(ping._t); ping._t = setTimeout(()=>setToast(false), 1700); }
  return (
    <span className="act-stub">
      <button className={"act-btn"+(primary?" primary":"")+(sm?" sm":"")} onClick={ping}>
        {icon && <Icon name={icon} />}{label}
      </button>
      {toast && <span className="stub-toast">Ready for backend — not wired yet</span>}
    </span>
  );
}

/* ---------------- profile banner + metrics + chart (shared) ---------------- */
function StudentDashboard({ s, L, actions }){
  const [cw, setCw] = useAS(0);
  useAE(()=>{ const t=setTimeout(()=>setCw(Math.round(s.creditsEarned/s.creditsTotal*100)),120); return ()=>clearTimeout(t); },[s]);
  const h = s.gpaHistory;
  const rising = h.length>1 && h[h.length-1].gpa >= h[h.length-2].gpa;
  const atRisk = /risk|critical/i.test(s.status);
  const standClass = atRisk ? "atrisk" : "ontrack";

  return (
    <>
      <div className="sx-profile">
        <div className="sx-ava">{s.initials}</div>
        <div className="sx-meta">
          <div className="sx-name">{s.name}</div>
          <div className="sx-prog">{s.program}</div>
          <div className="sx-level">Level: {s.level}</div>
          {s.id && <div className="sx-id-chip">{s.id}</div>}
        </div>
        <span className={"pill lg "+standClass}><span className="pdot" />{s.status}</span>
      </div>

      {actions && (
        <div className="act-bar">
          <StubBtn icon="send" label={L.actExport} primary />
          <StubBtn icon="target" label={L.actFlag} />
          <StubBtn icon="book" label={L.actTranscript} />
        </div>
      )}

      <div className="metric-row">
        <div className="metric accentv">
          <div className="mk">{L.cumGpa}</div>
          <div className="mv">{s.gpa}<span className={rising?"up":"dn"}>{rising?"▲":"▼"}</span></div>
        </div>
        <div className="metric">
          <div className="mk">{L.creditsProgress}</div>
          <div className="credits-v">{s.creditsEarned} / {s.creditsTotal} credits</div>
          <div className="credits-bar"><i style={{width:cw+"%"}} /></div>
        </div>
        <div className="metric">
          <div className="mk">{L.cohortStanding}</div>
          <div className="standing-v">{s.cohortStanding}</div>
        </div>
      </div>

      <div className="analysis-grid">
        <div className="an-card">
          <h3 className="an-title"><span className="ti-ic"><Icon name="trend" /></span>{L.gpaOverTime}</h3>
          <GpaChart history={s.gpaHistory} min={s.minLine} minLabel={L.minLine} />
        </div>
        <div className="an-card standing-card">
          <h3 className="an-title"><span className="ti-ic"><Icon name="chart" /></span>{L.yourStanding}</h3>
          <div className="std-lbl">{L.yourMetrics}</div>
          {s.metrics.map((m,i)=>(
            <div className="std-row" key={i}>
              <div className="sr-l">
                <div className="sr-name">{m.label}</div>
                <div className="sr-sub">{m.note}</div>
              </div>
              <div className="sr-v">{m.value}</div>
              <span className={"sr-dot "+(m.good?"ok":"bad")} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* ---------------- WIP image slots (student page) ---------------- */
function WipSlots({ L }){
  const slots = [
    { id:"wip-courseload", lbl:"Course-load heatmap" },
    { id:"wip-forecast", lbl:"Graduation forecast" },
    { id:"wip-strengths", lbl:"Strengths & skill gaps" },
    { id:"wip-interventions", lbl:"Recommended interventions" },
  ];
  return (
    <div className="wip-card">
      <div className="wip-top">
        <span className="wip-tag"><Icon name="sparkle" style={{width:12,height:12}} />{L.inProgress}</span>
        <h3>Deeper analysis</h3>
      </div>
      <p className="wip-note">{L.wipNote}</p>
      <div className="wip-grid">
        {slots.map(sl=>(
          <div className="wip-slot" key={sl.id}>
            <span className="ws-lbl">{sl.lbl}</span>
            {React.createElement("image-slot", {
              id: sl.id, shape:"rounded", radius:"14",
              placeholder: L.dropHint, style:{height:"210px"}
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- STUDENT PAGE ---------------- */
function StudentAnalysisPage({ L, rtl }){
  const s = PF_ANALYSIS.student;
  return (
    <div className="page">
      <div className="page-inner">
        <div className="page-head">
          <div className="ph-l">
            <h2>{L.studentTitle}</h2>
            <div className="ph-sub"><span className="ph-eng"><Icon name="ale" style={{width:12,height:12}} />SAE</span>{L.studentSub}</div>
          </div>
        </div>
        <StudentDashboard s={s} L={L} />
        <WipSlots L={L} />
      </div>
    </div>
  );
}

/* ---------------- ADVISOR CONSOLE ---------------- */
function AdvisorConsole({ L, rtl }){
  const A = PF_ANALYSIS.advisor;
  const [query, setQuery] = useAS("");
  const [looked, setLooked] = useAS(null);

  function lookUp(){
    const q = query.trim();
    setLooked(PF_ANALYSIS.sample); // demo: any id loads the sample profile
    if(!q) setQuery(PF_ANALYSIS.sample.id);
  }
  function clearLookup(){ setLooked(null); setQuery(""); }
  function onKey(e){ if(e.key==="Enter") lookUp(); }

  const risk = [
    { cls:"total", k:L.totalStudents, v:A.risk.total },
    { cls:"high",  k:L.highRisk,      v:A.risk.high },
    { cls:"mod",   k:L.modRisk,       v:A.risk.moderate },
    { cls:"low",   k:L.lowRisk,       v:A.risk.low },
  ];

  return (
    <div className="page">
      <div className="page-inner">
        <div className="page-head">
          <div className="ph-l">
            <h2>{L.advisorConsoleTitle}</h2>
            <div className="ph-sub"><span className="ph-eng"><Icon name="ale" style={{width:12,height:12}} />SAE</span>{L.advisorConsoleSub}</div>
          </div>
        </div>

        {/* ID search */}
        <div className="id-search">
          <div className="id-lbl">{L.idLabel}</div>
          <div className="id-row">
            <input className="id-field" value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={onKey} placeholder={L.idPlaceholder} />
            <button className="id-go" onClick={lookUp}><Icon name="check" />{L.lookUp}</button>
          </div>
          {!looked && <div className="id-hint">Try <b>STU000703</b> — the lookup is wired to the backend soon.</div>}
        </div>

        {/* looked-up profile */}
        {looked && (
          <>
            <div className="act-bar" style={{justifyContent:"flex-end"}}>
              <button className="act-btn sm" onClick={clearLookup}><Icon name="plus" style={{transform:"rotate(45deg)"}} />{L.clearLookup}</button>
            </div>
            <StudentDashboard s={looked} L={L} actions />
          </>
        )}

        {/* cohort risk overview */}
        <div className="risk-row">
          {risk.map((r,i)=>(
            <div className={"risk "+r.cls} key={i}>
              <div className="rk">{r.k}</div>
              <div className="rv">{r.v}</div>
            </div>
          ))}
        </div>

        {/* attention list */}
        <div>
          <div className="attn-head">{L.attentionTitle}</div>
          <div className="attn">
            {A.attention.map((a,i)=>(
              <div className="attn-row" key={i}>
                <div className="attn-l">
                  <div className="attn-top">
                    <span className="attn-name">{a.name}</span>
                    <span className="attn-badge">{a.year}</span>
                  </div>
                  <div className="attn-flag"><Icon name="target" />{a.flag}</div>
                </div>
                <div className="attn-r">
                  <span className="attn-gpa">GPA {a.gpa}</span>
                  <StubBtn label={L.actReview} sm />
                </div>
              </div>
            ))}
            <div className="attn-more">{L.moreHigh(A.moreCount)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { StudentAnalysisPage, AdvisorConsole, GpaChart });
