/* ============================================================
   PathFinder — EUI Academic Advisor · main app
   ============================================================ */
const { useState: useS, useEffect: useE, useRef: useR } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "heritage",
  "lang": "en",
  "density": "regular",
  "showCampus": true
}/*EDITMODE-END*/;

const DENSITY = { compact:0.84, regular:1, comfy:1.16 };

function fallbackFlow(){
  return { blocks:[
    { type:"text", paras:[
      "I'm <strong>PathFinder</strong>, your EUI academic advisor — I reason over your transcript, the prerequisite graph and the CIS handbook. Try one of these:" ]},
    { type:"followups", chips:[
      { label:"Am I eligible for Machine Learning?", intent:"eligibility", icon:"check" },
      { label:"Run my degree audit", intent:"audit", icon:"chart" },
      { label:"Plan my next semester", intent:"plan", icon:"calendar" },
      { label:"Which career track fits me?", intent:"tracks", icon:"compass" },
    ]}
  ]};
}

function App(){
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [messages, setMessages] = useS([]);
  const [typing, setTyping] = useS(false);
  const [input, setInput] = useS("");
  const [collapsed, setCollapsed] = useS(false);
  const [activeConv, setActiveConv] = useS(null);
  const [page, setPage] = useS("chat");
  const [citations, setCitations] = useS(true);
  const scrollRef = useR(null);
  const taRef = useR(null);
  const idc = useR(0);

  const lang = t.lang === "ar" ? "ar" : "en";
  const L = PF_I18N[lang];
  const rtl = lang === "ar";

  /* apply theme / lang / density */
  useE(()=>{
    const r = document.documentElement;
    r.setAttribute("data-theme", ["heritage","midnight","daylight"].includes(t.theme)?t.theme:"heritage");
    r.style.setProperty("--pad", DENSITY[t.density] ?? 1);
    r.setAttribute("dir", rtl?"rtl":"ltr");
    r.setAttribute("lang", lang);
  },[t, rtl, lang]);

  useE(()=>{
    if(messages.length===0) return;
    const el = scrollRef.current; if(!el) return;
    el.scrollTop = el.scrollHeight;
  },[messages, typing]);

  function pushBot(result){
    setTyping(true);
    setTimeout(()=>{ setTyping(false); setMessages(m=>[...m,{id:++idc.current,who:"bot",blocks:result.blocks}]); }, 640+Math.random()*420);
  }
  function runIntent(intent, userText){
    if(intent==="reset"){ setMessages([]); setActiveConv(null); return; }
    if(userText) setMessages(m=>[...m,{id:++idc.current,who:"user",text:userText}]);
    pushBot(PF_FLOWS[intent] ? PF_FLOWS[intent]() : fallbackFlow());
  }
  function submit(){
    const text = input.trim(); if(!text||typing) return;
    setInput(""); if(taRef.current) taRef.current.style.height="auto";
    const intent = PF_route(text);
    setMessages(m=>[...m,{id:++idc.current,who:"user",text}]);
    pushBot(PF_FLOWS[intent] ? PF_FLOWS[intent]() : fallbackFlow());
  }
  function onChip(chip){ runIntent(chip.intent, chip.label); }
  function pickCap(intent, q){ runIntent(intent, q); }
  function newChat(){ setPage("chat"); setMessages([]); setActiveConv(null); setInput(""); }
  function openConv(h){ setPage("chat"); setActiveConv(h.id); setMessages([]); runIntent(h.intent, h.title); }
  function goPage(p){ setPage(p); }
  function onKey(e){ if(e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); submit(); } }
  function autosize(e){ setInput(e.target.value); e.target.style.height="auto"; e.target.style.height=Math.min(e.target.scrollHeight,140)+"px"; }

  const S = PF_DATA.student;
  const isHome = messages.length===0 && !typing;
  const firstName = (rtl?S.nameAr:S.name).split(" ")[0];

  /* ---------- composer (shared) ---------- */
  const Composer = (
    <div className="inputbar">
      <textarea ref={taRef} rows="1" value={input} placeholder={L.placeholder} onChange={autosize} onKeyDown={onKey} />
      <div className="input-row">
        <button className="ibtn"><Icon name="paperclip" />{L.attach}</button>
        <button className="ibtn toggle" onClick={()=>setCitations(c=>!c)}>
          <span className={"iswitch"+(citations?" on":"")} />{L.citations}
        </button>
        <button className="send" onClick={submit} disabled={!input.trim()||typing}><Icon name="send" /></button>
      </div>
    </div>
  );

  return (
    <div className={"app"+(collapsed?" collapsed":"")}>
      {/* ---------------- SIDEBAR ---------------- */}
      <aside className="side">
        <div className="side-head">
          <LogoMark className="logo-mark" />
          <div>
            <div className="brand-name">{PF_DATA.bot.name}</div>
            <div className="brand-sub">EUI · {rtl?"الإرشاد الأكاديمي":"Academic Advising"}</div>
          </div>
        </div>
        <button className="side-new" onClick={newChat}><Icon name="plus" style={{width:16,height:16}} />{L.newChat}</button>
        <div className="side-nav">
          <div className="side-label" style={{paddingTop:6}}>{L.pagesLabel}</div>
          <div className={"nav-item"+(page==="chat"?" on":"")} onClick={()=>goPage("chat")}><Icon name="compass" />{L.navChat}</div>
          <div className={"nav-item"+(page==="student"?" on":"")} onClick={()=>goPage("student")}><Icon name="chart" />{L.navStudent}</div>
          <div className={"nav-item"+(page==="advisor"?" on":"")} onClick={()=>goPage("advisor")}><Icon name="user" />{L.navAdvisor}</div>
        </div>
        <div className="side-scroll">
          {page==="chat" && (<>
            <div className="side-label">{L.recent}</div>
            {PF_DATA.history.map(h=>(
              <div key={h.id} className={"conv"+(activeConv===h.id?" active":"")} onClick={()=>openConv(h)}>
                <span className="dot" /><span>{h.title}</span>
              </div>
            ))}
          </>)}
        </div>
        <div className="side-foot">
          <div className="avatar">{S.initials}</div>
          <div className="who"><b>{rtl?S.nameAr:S.name}</b><span>{S.id} · CS</span></div>
          <button className="gear"><Icon name="gear" style={{width:17,height:17}} /></button>
        </div>
      </aside>

      {/* ---------------- MAIN ---------------- */}
      <div className="main">
        <div className="topbar">
          <button className="icon-btn" onClick={()=>setCollapsed(c=>!c)}><Icon name="menu" style={{width:19,height:19}} /></button>
          <div className="title">
            {page==="student"?L.studentTitle:page==="advisor"?L.advisorConsoleTitle:L.advisorTitle}
            <small>{page==="student"?L.studentSub:page==="advisor"?L.advisorConsoleSub:(rtl?S.programAr:S.program)+" · CIS"}</small>
          </div>
          <div className="spring" />
          <div className="lang-toggle">
            <button className={lang==="en"?"on":""} onClick={()=>setTweak("lang","en")}>EN</button>
            <button className={lang==="ar"?"on":""} onClick={()=>setTweak("lang","ar")}>ع</button>
          </div>
          {page!=="advisor" && (
            <div className="ctx">
              <div className="avatar">{S.initials}</div>
              <div className="ctx-info"><b>{(rtl?S.nameAr:S.name)}</b><span>{S.year}</span></div>
              <div className="stat"><span className="k">GPA</span><span className="v">{S.gpa}</span></div>
              <div className="stat"><span className="k">Cr</span><span className="v">{S.creditsEarned}/{S.creditsTotal}</span></div>
              <div className="stat" style={{borderInlineStart:"none",paddingInlineEnd:2}}><span className="pill good"><span className="pdot" />{rtl?"وضع جيد":"Good"}</span></div>
            </div>
          )}
        </div>

        {page==="student" ? <StudentAnalysisPage L={L} rtl={rtl} />
        : page==="advisor" ? <AdvisorConsole L={L} rtl={rtl} />
        : isHome ? (
          /* ---------------- LANDING ---------------- */
          <div className="home" ref={scrollRef}>
            <div className="hero">
              {t.showCampus && <div className="hero-img" style={{backgroundImage:"url('assets/campus.jpg')"}} />}
              {!t.showCampus && <div className="hero-img" style={{background:"linear-gradient(150deg,var(--eui-navy),var(--eui-blue) 60%,var(--eui-teal))"}} />}
              <div className="hero-inner">
                <LogoMark className="logo-badge" />
                <div className="greet-ar" style={{fontFamily:"var(--font-ar)"}}>{rtl?`أهلاً ${firstName}`:`أهلاً ${S.nameAr.split(" ")[0]}`}</div>
                <h1>{L.greet(firstName)}<br/><span className="accent">{rtl?"كيف أساعدك اليوم؟":"How can I guide you today?"}</span></h1>
                <div className="motto">{PF_DATA.bot.name} · {rtl?PF_DATA.motto.ar:PF_DATA.motto.en}<span className="div" /></div>
              </div>
            </div>
            <div className="home-body">
              <div className="home-input">{Composer}</div>
              <div className="cap-label">{L.capsLabel}</div>
              <Caps caps={L.caps} onPick={pickCap} />
              <div className="home-foot" dangerouslySetInnerHTML={{__html:L.footNote}} />
            </div>
          </div>
        ) : (
          /* ---------------- THREAD ---------------- */
          <>
            <div className="thread-wrap" ref={scrollRef}>
              <div className="thread">
                {messages.map(m=>(
                  <div key={m.id} className={"msg "+(m.who==="user"?"user":"bot")}>
                    <MsgAvatar who={m.who} initials={S.initials} />
                    <div className="msg-body">
                      {m.who==="bot" && <div className="msg-name">{PF_DATA.bot.name}</div>}
                      {m.who==="user" ? <div className="bubble">{m.text}</div>
                        : m.blocks.map((b,i)=><Block key={i} b={b} onChip={onChip} />)}
                    </div>
                  </div>
                ))}
                {typing && (
                  <div className="msg bot">
                    <MsgAvatar who="bot" />
                    <div className="msg-body"><div className="msg-name">{PF_DATA.bot.name}</div><div className="bubble"><div className="typing"><i/><i/><i/></div></div></div>
                  </div>
                )}
              </div>
            </div>
            <div className="composer-wrap">
              <div className="composer">
                <div className="suggest">
                  {L.suggest.map((s,i)=>(<button key={i} className="schip" onClick={()=>runIntent(s.intent,s.label)}>
                    <span className={s.cls} style={{width:22,height:22}}><Icon name={s.icon} /></span>{s.label}</button>))}
                </div>
                {Composer}
                <div className="compose-foot" dangerouslySetInnerHTML={{__html:L.footNote}} />
              </div>
            </div>
          </>
        )}
      </div>

      {/* ---------------- TWEAKS ---------------- */}
      <TweaksPanel>
        <TweakSection label="Theme direction" />
        <TweakRadio label="Look" value={t.theme}
          options={[{value:"heritage",label:"Heritage"},{value:"midnight",label:"Midnight"},{value:"daylight",label:"Daylight"}]}
          onChange={(v)=>setTweak("theme",v)} />
        <TweakToggle label="Campus hero photo" value={t.showCampus} onChange={(v)=>setTweak("showCampus",v)} />
        <TweakSection label="Language & layout" />
        <TweakRadio label="Language" value={t.lang}
          options={[{value:"en",label:"English"},{value:"ar",label:"العربية"}]}
          onChange={(v)=>setTweak("lang",v)} />
        <TweakRadio label="Density" value={t.density}
          options={["compact","regular","comfy"]} onChange={(v)=>setTweak("density",v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
