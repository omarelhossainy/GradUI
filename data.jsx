/* ============================================================
   PathFinder — EUI Academic Advisor · data, identity, flows
   window: PF_DATA, PF_I18N, PF_FLOWS, PF_route
   ============================================================ */

const PF_DATA = {
  bot: { name:"PathFinder", nameAr:"المرشد", tagline:"EUI Academic Advisor" },
  motto: { en:"Your Gateway to the Science of the Future", ar:"بوابتك إلى علوم المستقبل" },
  student: {
    name:"Yara Mostafa", nameAr:"يارا مصطفى", initials:"YM", id:"22-101172",
    program:"B.Sc. Computer Science", programAr:"بكالوريوس علوم الحاسب",
    faculty:"Faculty of Computer & Information Sciences",
    year:"Year 3 · Fall 2025", gpa:"3.42",
    creditsEarned:78, creditsTotal:136, standing:"Good Standing", track:"Artificial Intelligence",
    advisor:"Dr. Hoda Mokhtar",
  },
  history:[
    { id:"c1", title:"Am I eligible for Machine Learning?", intent:"eligibility", active:true },
    { id:"c2", title:"Plan my Spring 2026 semester", intent:"plan" },
    { id:"c3", title:"Withdrawal & incomplete policy", intent:"policy" },
    { id:"c4", title:"Which track fits my GPA?", intent:"tracks" },
    { id:"c5", title:"Graduation requirements check", intent:"grad" },
  ],
};

/* ---------------- i18n (UI chrome) ---------------- */
const PF_I18N = {
  en:{
    newChat:"New advising chat", recent:"Recent", advising:"Advising tools",
    myPlan:"My degree plan", audit:"Degree audit", handbook:"Handbook", tracks:"Career tracks",
    advisorTitle:"Academic Advisor",
    pagesLabel:"Workspace",
    navChat:"Advisor Chat", navStudent:"My Analysis", navAdvisor:"Advisor Console",
    navChatSub:"Ask anything", navStudentSub:"Your dashboard", navAdvisorSub:"Cohort & risk",
    studentTitle:"My Academic Analysis", studentSub:"Student Analysis Engine",
    advisorConsoleTitle:"Advisor Console", advisorConsoleSub:"Student Analysis Engine",
    idLabel:"Student ID", idPlaceholder:"Enter a student ID — e.g. STU000703", lookUp:"Look up", clearLookup:"Clear",
    gpaOverTime:"GPA Over Time", yourStanding:"Your Standing", yourMetrics:"Your Metrics",
    cumGpa:"Cumulative GPA", creditsProgress:"Credits Progress", cohortStanding:"Cohort Standing",
    totalStudents:"Total Students", highRisk:"High Risk", modRisk:"Moderate Risk", lowRisk:"Low Risk",
    attentionTitle:"Students Needing Immediate Attention", moreHigh:(n)=>`…and ${n} more high-risk students`,
    minLine:"2.0 min", inProgress:"Still in progress", dropHint:"Drop the analysis screenshot here",
    actExport:"Export report", actFlag:"Flag for outreach", actTranscript:"Open transcript", actReview:"Review",
    wipNote:"This section is still being finished — drop a screenshot into the slots and we'll wire the live view to the backend.",
    greet:(n)=>`Good evening, ${n}`,
    capsLabel:"Start with an example", footNote:"PathFinder reasons over your transcript, the prerequisite graph and the CIS handbook. Always confirm with your advisor.",
    placeholder:"Ask about courses, eligibility, your plan or EUI policies…",
    attach:"Attach", citations:"Citations", student:"Student",
    caps:[
      { intent:"eligibility", icon:"check", cls:"ic ale", t:"Check eligibility", q:"Can I take Machine Learning next term?" },
      { intent:"audit", icon:"chart", cls:"ic ale", t:"Degree audit", q:"How close am I to graduating?" },
      { intent:"plan", icon:"calendar", cls:"ic kg", t:"Plan a semester", q:"Build my Spring 2026 schedule." },
      { intent:"policy", icon:"book", cls:"ic rag", t:"Handbook answers", q:"What is the withdrawal policy?" },
    ],
    suggest:[
      { label:"Eligible for ML?", intent:"eligibility", icon:"check", cls:"ic ale" },
      { label:"Degree audit", intent:"audit", icon:"chart", cls:"ic ale" },
      { label:"Plan Spring 2026", intent:"plan", icon:"calendar", cls:"ic kg" },
      { label:"Simulate my GPA", intent:"gpa", icon:"trend", cls:"ic ale" },
      { label:"Withdrawal policy", intent:"policy", icon:"book", cls:"ic rag" },
      { label:"Career tracks", intent:"tracks", icon:"compass", cls:"ic kg" },
    ],
  },
  ar:{
    newChat:"محادثة إرشاد جديدة", recent:"الأخيرة", advising:"أدوات الإرشاد",
    myPlan:"خطتي الدراسية", audit:"تدقيق الدرجة", handbook:"دليل الطالب", tracks:"المسارات المهنية",
    advisorTitle:"المرشد الأكاديمي",
    greet:(n)=>`مساء الخير، ${n}`,
    capsLabel:"ابدأ بمثال", footNote:"يعتمد المرشد على سجلك الأكاديمي وشبكة المتطلبات ودليل الكلية. يُرجى دائماً التأكد مع مرشدك.",
    placeholder:"اسأل عن المقررات أو الأهلية أو خطتك أو لوائح الجامعة…",
    attach:"إرفاق", citations:"المصادر", student:"طالب",
    caps:[
      { intent:"eligibility", icon:"check", cls:"ic ale", t:"تحقق من الأهلية", q:"هل يمكنني دراسة تعلم الآلة الفصل القادم؟" },
      { intent:"audit", icon:"chart", cls:"ic ale", t:"تدقيق الدرجة", q:"كم تبقى لي على التخرج؟" },
      { intent:"plan", icon:"calendar", cls:"ic kg", t:"خطط لفصل دراسي", q:"اقترح جدول ربيع 2026." },
      { intent:"policy", icon:"book", cls:"ic rag", t:"إجابات الدليل", q:"ما هي سياسة الانسحاب؟" },
    ],
    suggest:[
      { label:"أهلية تعلم الآلة؟", intent:"eligibility", icon:"check", cls:"ic ale" },
      { label:"تدقيق الدرجة", intent:"audit", icon:"chart", cls:"ic ale" },
      { label:"خطة ربيع 2026", intent:"plan", icon:"calendar", cls:"ic kg" },
      { label:"محاكاة المعدل", intent:"gpa", icon:"trend", cls:"ic ale" },
      { label:"سياسة الانسحاب", intent:"policy", icon:"book", cls:"ic rag" },
      { label:"المسارات المهنية", intent:"tracks", icon:"compass", cls:"ic kg" },
    ],
  },
};

/* ---------------- shared courses ---------------- */
const C = {
  dl:  { code:"CS461", title:"Deep Learning", credits:3, status:"lock" },
  nlp: { code:"CS472", title:"Natural Language Processing", credits:3, status:"lock" },
};
const followBlock = (chips) => ({ type:"followups", chips });

/* ============================================================
   FLOWS
   ============================================================ */
const PF_FLOWS = {
  eligibility: () => ({ blocks:[
    { type:"text", paras:[
      "Good news, Yara — I checked <code>CS361 Machine Learning</code> against your transcript using the prerequisite graph. Here's the breakdown:" ]},
    { type:"prereq", engine:"kg", title:"Prerequisite check · CS361 Machine Learning",
      target:{ code:"CS361", name:"Machine Learning" },
      nodes:[
        { code:"CS214", name:"Data Structures", met:true },
        { code:"MA331", name:"Probability & Stats", met:true },
        { code:"MA241", name:"Linear Algebra", met:true },
      ],
      verdict:{ ok:true, head:"You're eligible to register", sub:"All 3 prerequisites met · Offered Spring 2026 · 3 credit hours" } },
    { type:"text", paras:[
      "You also satisfy the <strong>78-credit standing</strong> rule for 300-level CS electives. Want me to slot it into a draft plan?" ]},
    followBlock([
      { label:"Add to my Spring plan", intent:"plan", icon:"calendar" },
      { label:"What comes after ML?", intent:"prereq_after", icon:"route" },
      { label:"Will it raise my GPA?", intent:"gpa", icon:"trend" },
    ])
  ]}),

  prereq_after: () => ({ blocks:[
    { type:"text", paras:[ "Passing <code>CS361</code> unlocks the AI track's upper electives. Here's the chain forward:" ]},
    { type:"prereq", engine:"kg", title:"Unlocks after Machine Learning",
      target:{ code:"CS361", name:"Machine Learning", asSource:true },
      nodes:[
        { code:"CS461", name:"Deep Learning", future:true },
        { code:"CS472", name:"NLP", future:true },
        { code:"CS465", name:"Computer Vision", future:true },
      ], forward:true },
    { type:"courses", engine:"kg", title:"Newly reachable courses", items:[ C.dl, C.nlp ] },
    followBlock([
      { label:"Plan toward Deep Learning", intent:"plan", icon:"calendar" },
      { label:"AI career roles", intent:"tracks", icon:"compass" },
    ])
  ]}),

  audit: () => ({ blocks:[
    { type:"text", paras:[ "Here's your live <strong>degree audit</strong> for the B.Sc. Computer Science (AI track), based on the CIS 2022 catalog." ]},
    { type:"audit", engine:"ale", title:"Degree audit · B.Sc. Computer Science",
      percent:57, earned:78, total:136, gpa:"3.42", remaining:58, standing:"Good Standing",
      reqs:[
        { label:"University Requirements", done:18, total:18, kind:"gd" },
        { label:"Faculty Core (CIS)", done:42, total:48, kind:"" },
        { label:"CS Major Requirements", done:15, total:42, kind:"" },
        { label:"AI Track Electives", done:3, total:18, kind:"ac" },
        { label:"Free Electives", done:0, total:10, kind:"" },
      ] },
    { type:"text", paras:[
      "You're <strong>on track to graduate in Spring 2027</strong> at 16 credits/semester. The tightest area is <strong>CS Major Requirements</strong> — 27 credits remain." ]},
    followBlock([
      { label:"What should I take next?", intent:"plan", icon:"calendar" },
      { label:"Anything blocking graduation?", intent:"grad", icon:"check" },
    ])
  ]}),

  grad: () => ({ blocks:[
    { type:"text", paras:[ "I ran a graduation readiness check against the 136-credit requirement. Two gates still need attention:" ]},
    { type:"audit", engine:"ale", title:"Graduation readiness", percent:57, earned:78, total:136,
      gpa:"3.42", remaining:58, standing:"Good Standing", compact:true,
      reqs:[
        { label:"Min. cumulative GPA (2.0)", done:1, total:1, kind:"gd", note:"3.42 ✓" },
        { label:"Capstone / Graduation Project", done:0, total:6, kind:"ac", note:"Not started" },
        { label:"Internship (120 hrs)", done:0, total:1, kind:"", note:"Required" },
      ] },
    { type:"text", paras:[
      "<strong>Action items:</strong> register the internship before your final year, and complete <code>CS499 Graduation Project</code> across your last two semesters. Everything else is on pace." ]},
    followBlock([
      { label:"When can I take the project?", intent:"eligibility", icon:"check" },
      { label:"Build my plan to graduation", intent:"plan", icon:"calendar" },
    ])
  ]}),

  gpa: () => ({ blocks:[
    { type:"text", paras:[ "I simulated next semester at <strong>15 credits</strong>. Here's how your cumulative GPA would move under a realistic grade scenario:" ]},
    { type:"gpa", engine:"ale", title:"GPA simulation · Spring 2026",
      now:"3.42", proj:"3.51", delta:"+0.09", creditsNow:78, creditsAdd:15,
      rows:[
        { code:"CS361", title:"Machine Learning", credits:3, grade:"A", pts:"4.0" },
        { code:"CS341", title:"Operating Systems", credits:3, grade:"B+", pts:"3.3" },
        { code:"CS352", title:"Web Engineering", credits:3, grade:"A-", pts:"3.7" },
        { code:"CS331", title:"Database Systems", credits:3, grade:"B+", pts:"3.3" },
        { code:"HU321", title:"Technical Writing", credits:3, grade:"A", pts:"4.0" },
      ] },
    { type:"text", paras:[
      "To reach <strong>Dean's List (3.6+)</strong> this term you'd need at least two A's among your CS courses. Want a what-if with all-A targets?" ]},
    followBlock([
      { label:"Show the all-A scenario", intent:"gpa", icon:"trend" },
      { label:"Lock this as my plan", intent:"plan", icon:"calendar" },
    ])
  ]}),

  plan: () => ({ blocks:[
    { type:"text", paras:[ "Here's a recommended <strong>Spring 2026</strong> plan — 15 credits, prerequisite-safe, balanced for your AI track and your usual workload." ]},
    { type:"plan", engine:"ale", title:"Recommended plan · Spring 2026", total:15,
      rows:[
        { code:"CS361", title:"Machine Learning", credits:3, why:"AI track core · prereqs met" },
        { code:"CS341", title:"Operating Systems", credits:3, why:"Major requirement · gate for CS44x" },
        { code:"CS352", title:"Web Engineering", credits:3, why:"Major elective · light pairing" },
        { code:"CS331", title:"Database Systems", credits:3, why:"In progress → continues" },
        { code:"HU321", title:"Technical Writing", credits:3, why:"University req · balances load" },
      ] },
    { type:"text", paras:[
      "This keeps you at a <strong>16 credits/sem average</strong> for Spring 2027 graduation, and avoids stacking three heavy theory courses together." ]},
    followBlock([
      { label:"Swap for something lighter", intent:"plan_swap", icon:"swap" },
      { label:"Simulate this plan's GPA", intent:"gpa", icon:"trend" },
      { label:"Send to advisor", intent:"advisor", icon:"send" },
    ])
  ]}),

  plan_swap: () => ({ blocks:[
    { type:"text", paras:[ "Done — I swapped <code>CS352 Web Engineering</code> for <code>CS312 Human-Computer Interaction</code>, which has a lighter project load and still counts as a major elective." ]},
    { type:"plan", engine:"ale", title:"Updated plan · Spring 2026", total:15,
      rows:[
        { code:"CS361", title:"Machine Learning", credits:3, why:"AI track core · prereqs met" },
        { code:"CS341", title:"Operating Systems", credits:3, why:"Major requirement" },
        { code:"CS312", title:"Human-Computer Interaction", credits:3, why:"Lighter elective · swapped in", hl:true },
        { code:"CS331", title:"Database Systems", credits:3, why:"In progress → continues" },
        { code:"HU321", title:"Technical Writing", credits:3, why:"University req" },
      ] },
    followBlock([
      { label:"Looks good — simulate GPA", intent:"gpa", icon:"trend" },
      { label:"Send to my advisor", intent:"advisor", icon:"send" },
    ])
  ]}),

  advisor: () => ({ blocks:[
    { type:"text", paras:[ "I've packaged your Spring 2026 plan and degree audit and sent them to <strong>Dr. Hoda Mokhtar</strong>, your academic advisor. You'll get a confirmation once it's reviewed." ]},
    { type:"verdictcard", ok:true, head:"Plan submitted for review", sub:"Sent to Dr. Hoda Mokhtar · CIS Academic Advising · just now" },
    followBlock([ { label:"Start a new question", intent:"reset", icon:"plus" } ])
  ]}),

  policy: () => ({ blocks:[
    { type:"text", paras:[ "Here's what the <strong>CIS Student Handbook</strong> says about course withdrawal:" ]},
    { type:"rag", engine:"rag", title:"Course withdrawal policy",
      answer:[
        "You may withdraw from a course up to the end of <strong>week 10</strong> without academic penalty — it appears as a <code>W</code> on your transcript and does not affect your GPA. <span class='cite'>1</span>",
        "Withdrawing is fine as long as you stay at or above the <strong>12-credit full-time minimum</strong>; dropping below requires Academic Advising approval. <span class='cite'>2</span>" ],
      sources:[
        { n:"1", title:"§4.3 Course Withdrawal", quote:"A student may withdraw from a course before the end of the tenth week; a grade of W is recorded and is excluded from GPA computation.", meta:"CIS Handbook 2024 · p.27" },
        { n:"2", title:"§4.1 Full-Time Status", quote:"Full-time standing requires a minimum registration of 12 credit hours per regular semester.", meta:"CIS Handbook 2024 · p.25" },
      ] },
    followBlock([
      { label:"Incomplete grade policy", intent:"policy_inc", icon:"book" },
      { label:"How does a W affect my plan?", intent:"audit", icon:"chart" },
    ])
  ]}),

  policy_inc: () => ({ blocks:[
    { type:"rag", engine:"rag", title:"Incomplete (I) grade policy",
      answer:[
        "An <code>Incomplete</code> may be granted only when you've completed most of the course but miss the final for a documented reason. <span class='cite'>1</span>",
        "You must resolve it within the <strong>first 4 weeks of the next semester</strong>, otherwise it converts to an <code>F</code>. <span class='cite'>2</span>" ],
      sources:[
        { n:"1", title:"§5.2 Incomplete Grades", quote:"An I grade is awarded at the instructor's discretion when a student has completed the majority of coursework but is unable to sit the final examination.", meta:"CIS Handbook 2024 · p.31" },
        { n:"2", title:"§5.2 Resolution Window", quote:"An Incomplete must be resolved within four weeks of the following semester or it is automatically converted to F.", meta:"CIS Handbook 2024 · p.31" },
      ] },
    followBlock([
      { label:"Withdrawal policy", intent:"policy", icon:"book" },
      { label:"Talk to my advisor", intent:"advisor", icon:"send" },
    ])
  ]}),

  tracks: () => ({ blocks:[
    { type:"text", paras:[ "Based on your completed courses, grades and your interest in AI, here's how the four CIS specialization tracks match you:" ]},
    { type:"tracks", engine:"kg", title:"Track & career match", items:[
      { name:"Artificial Intelligence", icon:"ai", match:92, best:true, desc:"Strong fit — your Probability, Linear Algebra & DSA grades line up well.", roles:["ML Engineer","Data Scientist","AI Researcher"] },
      { name:"Data Science", icon:"data", match:84, desc:"Great overlap with the AI track via your stats foundation.", roles:["Data Analyst","ML Engineer"] },
      { name:"Software Engineering", icon:"code", match:78, desc:"Solid option — add Web & Software Architecture to strengthen.", roles:["Backend Engineer","Full-Stack Dev"] },
      { name:"Cybersecurity", icon:"shield", match:61, desc:"Possible — you'd need Networks & OS first.", roles:["Security Analyst","SOC Engineer"] },
    ] },
    { type:"text", paras:[ "Your top role match is <strong>Machine Learning Engineer</strong>. Fastest path: ML → Deep Learning → an applied-AI capstone." ]},
    followBlock([
      { label:"Show the AI track roadmap", intent:"prereq_after", icon:"route" },
      { label:"What skills am I missing?", intent:"skills", icon:"target" },
    ])
  ]}),

  skills: () => ({ blocks:[
    { type:"text", paras:[ "For a <strong>Machine Learning Engineer</strong> role, here's your skills coverage from the knowledge graph:" ]},
    { type:"audit", engine:"kg", title:"Skill coverage · ML Engineer", percent:70, earned:7, total:10,
      gpa:"—", remaining:3, standing:"On track", compact:true, skills:true,
      reqs:[
        { label:"Python & Data Structures", done:1, total:1, kind:"gd", note:"CS214 ✓" },
        { label:"Probability & Linear Algebra", done:1, total:1, kind:"gd", note:"MA331, MA241 ✓" },
        { label:"Machine Learning", done:0, total:1, kind:"ac", note:"CS361 — eligible" },
        { label:"Deep Learning", done:0, total:1, kind:"", note:"CS461 — after CS361" },
        { label:"MLOps / Deployment", done:0, total:1, kind:"", note:"Elective gap" },
      ] },
    followBlock([
      { label:"Plan to close these gaps", intent:"plan", icon:"calendar" },
      { label:"Check ML eligibility", intent:"eligibility", icon:"check" },
    ])
  ]}),
};

/* ---------------- router ---------------- */
function PF_route(text){
  const t=(text||"").toLowerCase();
  const has=(...ws)=>ws.some(w=>t.includes(w));
  if(has("eligib","can i take","prerequisite","prereq","qualify","allowed","أهلية","أدرس","تعلم الآلة")) return "eligibility";
  if(has("unlock","after ml","comes after","next course","roadmap","مسار","بعد")) return "prereq_after";
  if(has("audit","how am i doing","progress","how many credit","standing","تدقيق","تخرج")&&!has("graduat")) return "audit";
  if(has("graduat","finish my degree","requirements to graduate")) return "grad";
  if(has("gpa","what if","simulat","raise my","dean","معدل","محاكاة")) return "gpa";
  if(has("swap","lighter","replace","أخف")) return "plan_swap";
  if(has("plan","next semester","spring","schedule","register","what should i take","خطة","جدول","ربيع")) return "plan";
  if(has("advisor","submit","send to","handoff","المرشد","أرسل")) return "advisor";
  if(has("withdraw","drop a course","w grade","refund","انسحاب")) return "policy";
  if(has("incomplete","i grade","makeup","غير مكتمل")) return "policy_inc";
  if(has("track","career","role","job","specializ","which path","مسار","مهن","وظيف")) return "tracks";
  if(has("skill","missing","gap","مهار","ينقص")) return "skills";
  return "fallback";
}

/* ============================================================
   ANALYSIS · Student Analysis Engine data
   ============================================================ */
const PF_ANALYSIS = {
  /* ---- Yara's own dashboard (Student page) ---- */
  student: {
    name:"Yara Mostafa", nameAr:"يارا مصطفى", initials:"YM", id:"22-101172",
    program:"CIS Program · Artificial Intelligence Track", programAr:"كلية الحاسبات · مسار الذكاء الاصطناعي",
    level:"Year 3 · Junior", status:"On Track",
    gpa:"3.42", creditsEarned:78, creditsTotal:136, cohortStanding:"Top 18% of Juniors",
    minLine:2.0,
    gpaHistory:[
      {term:"Fall 2022", gpa:3.05},{term:"Spring 2023", gpa:3.18},
      {term:"Fall 2023", gpa:3.31},{term:"Spring 2024", gpa:3.24},
      {term:"Fall 2024", gpa:3.40},{term:"Spring 2025", gpa:3.49},
      {term:"Fall 2025", gpa:3.42},
    ],
    metrics:[
      {label:"Cumulative GPA", value:"3.42", note:"cohort avg 3.10", good:true},
      {label:"Pass Rate", value:"100.0%", note:"cohort avg 96.4%", good:true},
      {label:"Passed Credits", value:"78", note:"expected 72", good:true},
    ],
  },

  /* ---- Advisor cohort overview (Advisor Console) ---- */
  advisor: {
    risk:{ total:816, high:66, moderate:117, low:633 },
    attention:[
      {name:"Benjamin Scott", year:"Freshman", gpa:"0.86", flag:"Critical GPA: 0.86"},
      {name:"Bradley Rivas", year:"Freshman", gpa:"0.51", flag:"Critical GPA: 0.51"},
      {name:"Cameron Mcguire", year:"Freshman", gpa:"0.45", flag:"Critical GPA: 0.45"},
      {name:"Catherine Stewart", year:"Freshman", gpa:"0.91", flag:"Critical GPA: 0.91"},
      {name:"Christopher Taylor", year:"Freshman", gpa:"1.22", flag:"6 failed courses"},
    ],
    moreCount:61,
  },

  /* ---- Sample looked-up student (Advisor ID search demo) ---- */
  sample: {
    name:"Shawn Cabrera", initials:"SC", id:"STU000703",
    program:"CIS Program · Cyber Security Track", level:"Senior", status:"On Track",
    gpa:"2.07", creditsEarned:108, creditsTotal:133, cohortStanding:"Top 81% of Seniors",
    minLine:2.0,
    gpaHistory:[
      {term:"Fall 2022", gpa:1.30},{term:"Spring 2023", gpa:1.58},
      {term:"Fall 2023", gpa:1.52},{term:"Spring 2024", gpa:1.12},
      {term:"Summer 2024", gpa:1.70},{term:"Fall 2024", gpa:1.88},
      {term:"Spring 2025", gpa:2.12},{term:"Summer 2025", gpa:1.90},
      {term:"Fall 2025", gpa:2.04},
    ],
    metrics:[
      {label:"Cumulative GPA", value:"2.07", note:"cohort avg 2.56", good:false},
      {label:"Pass Rate", value:"100.0%", note:"cohort avg 100.2%", good:true},
      {label:"Passed Credits", value:"108", note:"expected 120", good:false},
    ],
  },
};

window.PF_DATA = PF_DATA;
window.PF_ANALYSIS = PF_ANALYSIS;
window.PF_I18N = PF_I18N;
window.PF_FLOWS = PF_FLOWS;
window.PF_route = PF_route;
