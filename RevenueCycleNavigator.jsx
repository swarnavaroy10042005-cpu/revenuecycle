import { useState, useEffect } from "react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area
} from "recharts";

const T = {
  bg:"#05080F", panel:"#0A0F1E", card:"#0D1527", border:"#162040",
  accent:"#00FFB2", gold:"#FFB800", red:"#FF3B5C", blue:"#3B82F6",
  purple:"#8B5CF6", white:"#F0F4FF", muted:"#4A5878", dim:"#1E2A42",
};

const ENCOUNTERS = [
  {id:"ENC-2401",date:"2026-05-01",patient:"A. Sharma",  coder:"Swarnava Roy",dept:"Internal Medicine", dx:"E11.65",  cpt:"99214",payer:"BCBS",    billed:420, allowed:380,paid:342,status:"Paid",   claimId:"CLM-8801",daysToSubmit:1,daysToPayment:18},
  {id:"ENC-2402",date:"2026-05-02",patient:"R. Mehta",   coder:"Swarnava Roy",dept:"Orthopedics",       dx:"M54.4",  cpt:"99213",payer:"Aetna",   billed:310, allowed:280,paid:0,  status:"Denied", claimId:"CLM-8802",daysToSubmit:2,daysToPayment:null},
  {id:"ENC-2403",date:"2026-05-03",patient:"P. Nair",    coder:"Swarnava Roy",dept:"Emergency",         dx:"J18.9",  cpt:"99285",payer:"Medicare",billed:950, allowed:820,paid:656,status:"Paid",   claimId:"CLM-8803",daysToSubmit:1,daysToPayment:21},
  {id:"ENC-2404",date:"2026-05-04",patient:"K. Iyer",    coder:"Swarnava Roy",dept:"Cardiology",        dx:"I11.9",  cpt:"99215",payer:"United",  billed:520, allowed:460,paid:0,  status:"Pending",claimId:"CLM-8804",daysToSubmit:3,daysToPayment:null},
  {id:"ENC-2405",date:"2026-05-05",patient:"D. Roy",     coder:"Swarnava Roy",dept:"Gastroenterology",  dx:"K57.31", cpt:"99214",payer:"Cigna",   billed:390, allowed:350,paid:315,status:"Paid",   claimId:"CLM-8805",daysToSubmit:1,daysToPayment:14},
  {id:"ENC-2406",date:"2026-05-06",patient:"S. Pillai",  coder:"Swarnava Roy",dept:"Internal Medicine", dx:"J06.9",  cpt:"99212",payer:"Medicaid",billed:180, allowed:140,paid:0,  status:"Denied", claimId:"CLM-8806",daysToSubmit:2,daysToPayment:null},
  {id:"ENC-2407",date:"2026-05-07",patient:"A. Singh",   coder:"Swarnava Roy",dept:"Orthopedics",       dx:"M54.5",  cpt:"99213",payer:"BCBS",    billed:310, allowed:275,paid:247,status:"Paid",   claimId:"CLM-8807",daysToSubmit:1,daysToPayment:16},
  {id:"ENC-2408",date:"2026-05-08",patient:"T. Kumar",   coder:"Swarnava Roy",dept:"Cardiology",        dx:"I10",    cpt:"99214",payer:"Aetna",   billed:420, allowed:0,  paid:0,  status:"Denied", claimId:"CLM-8808",daysToSubmit:4,daysToPayment:null},
  {id:"ENC-2409",date:"2026-05-09",patient:"V. Reddy",   coder:"Swarnava Roy",dept:"Emergency",         dx:"R10.9",  cpt:"99284",payer:"United",  billed:780, allowed:680,paid:612,status:"Paid",   claimId:"CLM-8809",daysToSubmit:1,daysToPayment:22},
  {id:"ENC-2410",date:"2026-05-10",patient:"M. Das",     coder:"Swarnava Roy",dept:"Gastroenterology",  dx:"K92.1",  cpt:"99215",payer:"Medicare",billed:520, allowed:450,paid:360,status:"Partial",claimId:"CLM-8810",daysToSubmit:2,daysToPayment:29},
  {id:"ENC-2411",date:"2026-05-11",patient:"B. Patel",   coder:"Swarnava Roy",dept:"Internal Medicine", dx:"E11.9",  cpt:"99214",payer:"Cigna",   billed:420, allowed:380,paid:342,status:"Paid",   claimId:"CLM-8811",daysToSubmit:1,daysToPayment:17},
  {id:"ENC-2412",date:"2026-05-12",patient:"C. Verma",   coder:"Swarnava Roy",dept:"Orthopedics",       dx:"M51.16", cpt:"99215",payer:"BCBS",    billed:520, allowed:470,paid:0,  status:"Pending",claimId:"CLM-8812",daysToSubmit:2,daysToPayment:null},
];

const DENIALS = [
  {id:"DEN-01",claimId:"CLM-8802",date:"2026-05-07",payer:"Aetna",   reason:"Coding Error — Specificity",    code:"CO-4", dx:"M54.4",  amount:280, category:"Specificity",    avoidable:true, workedBy:"Swarnava Roy"},
  {id:"DEN-02",claimId:"CLM-8806",date:"2026-05-09",payer:"Medicaid",reason:"Not Medically Necessary",        code:"CO-50",dx:"J06.9",  amount:140, category:"Documentation",  avoidable:true, workedBy:"Swarnava Roy"},
  {id:"DEN-03",claimId:"CLM-8808",date:"2026-05-11",payer:"Aetna",   reason:"Bundling / Sequencing Error",   code:"CO-97",dx:"I10",    amount:420, category:"Sequencing",     avoidable:true, workedBy:"Swarnava Roy"},
  {id:"DEN-04",claimId:"CLM-8813",date:"2026-05-13",payer:"United",  reason:"No Prior Authorization",        code:"CO-15",dx:"Z51.11", amount:1200,category:"Auth/Eligibility",avoidable:false,workedBy:"Billing Team"},
  {id:"DEN-05",claimId:"CLM-8814",date:"2026-05-14",payer:"Medicare",reason:"Duplicate Claim",               code:"CO-18",dx:"E11.65", amount:380, category:"Admin",          avoidable:false,workedBy:"Billing Team"},
  {id:"DEN-06",claimId:"CLM-8815",date:"2026-05-15",payer:"BCBS",   reason:"Coding Error — Specificity",    code:"CO-4", dx:"M54.5",  amount:420, category:"Specificity",    avoidable:true, workedBy:"Swarnava Roy"},
];

const AR_AGING = [
  {bucket:"0–30 days",  amount:28400,count:42,pct:38},
  {bucket:"31–60 days", amount:19200,count:28,pct:26},
  {bucket:"61–90 days", amount:14100,count:19,pct:19},
  {bucket:"91–120 days",amount:8900, count:12,pct:12},
  {bucket:">120 days",  amount:3800, count:6, pct:5},
];

const MONTHLY_TREND = [
  {month:"Jan",billed:82000,collected:67000,denied:9200, arDays:38,ncr:81.7},
  {month:"Feb",billed:79000,collected:63000,denied:8800, arDays:41,ncr:79.7},
  {month:"Mar",billed:88000,collected:72000,denied:10200,arDays:37,ncr:81.8},
  {month:"Apr",billed:91000,collected:74000,denied:9600, arDays:36,ncr:81.3},
  {month:"May",billed:94000,collected:77000,denied:11400,arDays:34,ncr:81.9},
];

const PAYER_PERFORMANCE = [
  {payer:"Medicare",billed:28000,allowed:23800,paid:19040,denialRate:8.2, avgDays:21,ncr:80},
  {payer:"BCBS",    billed:24000,allowed:21600,paid:18360,denialRate:6.1, avgDays:16,ncr:85},
  {payer:"Aetna",   billed:19000,allowed:15200,paid:11400,denialRate:15.8,avgDays:26,ncr:75},
  {payer:"United",  billed:13000,allowed:11440,paid:10296,denialRate:9.2, avgDays:22,ncr:90},
  {payer:"Cigna",   billed:6000, allowed:5400, paid:4860, denialRate:5.0, avgDays:14,ncr:90},
  {payer:"Medicaid",billed:4000, allowed:2800, paid:1960, denialRate:22.5,avgDays:35,ncr:70},
];

const DEPT_PERFORMANCE = [
  {dept:"Int. Med.",  firstPass:67, arDays:18,submissions:3,denied:1},
  {dept:"Ortho",      firstPass:33, arDays:24,submissions:3,denied:1},
  {dept:"Emergency",  firstPass:100,arDays:22,submissions:2,denied:0},
  {dept:"Cardiology", firstPass:0,  arDays:38,submissions:2,denied:1},
  {dept:"Gastro",     firstPass:100,arDays:22,submissions:2,denied:0},
];

const DENIAL_BY_CAT = [
  {name:"Specificity",value:700},{name:"Sequencing",value:420},
  {name:"Documentation",value:140},{name:"Auth/Elig",value:1200},{name:"Admin",value:380},
];

const ACTIONS = [
  {id:"ACT-01",week:"W1",priority:"HIGH",  owner:"Swarnava Roy",category:"Coding",  action:"Correct M54.5 — recode to M54.4 with radiculopathy",                 status:"Done",       impact:"$280 recovered",    due:"2026-05-10"},
  {id:"ACT-02",week:"W1",priority:"HIGH",  owner:"Swarnava Roy",category:"Coding",  action:"Fix I10/I11.9 combo code error in CLM-8808",                         status:"Done",       impact:"$420 pending",      due:"2026-05-10"},
  {id:"ACT-03",week:"W2",priority:"HIGH",  owner:"Billing Team",category:"Billing", action:"Submit appeal for CLM-8806 (Medicaid NMN denial)",                   status:"In Progress",impact:"$140 at risk",      due:"2026-05-17"},
  {id:"ACT-04",week:"W2",priority:"MEDIUM",owner:"Swarnava Roy",category:"Training","action":"Complete DM complication code module (E11.x series)",              status:"In Progress",impact:"Prevent repeats",   due:"2026-05-17"},
  {id:"ACT-05",week:"W3",priority:"HIGH",  owner:"Billing Team",category:"AR",      action:"Work >90-day AR bucket — target $12,700 recovery",                  status:"Open",       impact:"$12,700 at risk",   due:"2026-05-24"},
  {id:"ACT-06",week:"W3",priority:"MEDIUM",owner:"Swarnava Roy",category:"Coding",  action:"Audit J18.9 cases — specificity upgrade",                           status:"Open",       impact:"Reduce denials",    due:"2026-05-24"},
  {id:"ACT-07",week:"W4",priority:"HIGH",  owner:"HIM Director",category:"Process", action:"Implement pre-bill QA checkpoint for cardiology claims",             status:"Open",       impact:"~$840/mo saved",    due:"2026-05-31"},
  {id:"ACT-08",week:"W4",priority:"LOW",   owner:"Swarnava Roy",category:"Training","action":"Laterality documentation training — all coders",                  status:"Open",       impact:"Reduce gaps",       due:"2026-05-31"},
];

const KPI_DEFS = [
  {kpi:"First-Pass Acceptance Rate",target:"≥ 95%",  actual:"72%",   gap:"-23%",  owner:"Coding", frequency:"Weekly", formula:"Paid 1st pass / Total submitted",risk:"HIGH"},
  {kpi:"Coding TAT",                target:"≤ 1 day",actual:"1.8d",  gap:"+0.8d", owner:"Coding", frequency:"Daily",  formula:"Date coded − Date of service",   risk:"MEDIUM"},
  {kpi:"Denial Rate (Coding)",      target:"< 5%",   actual:"12.4%", gap:"+7.4%", owner:"Coding", frequency:"Weekly", formula:"Coding denials / Total claims",   risk:"HIGH"},
  {kpi:"Avoidable Write-offs",      target:"< $500", actual:"$840",  gap:"+$340", owner:"Coding", frequency:"Monthly",formula:"Sum of coding error write-offs",  risk:"HIGH"},
  {kpi:"AR Days",                   target:"≤ 35",   actual:"34",    gap:"-1d",   owner:"Finance",frequency:"Daily",  formula:"Total AR / Avg Daily Charges",   risk:"LOW"},
  {kpi:"Net Collection Rate",       target:"≥ 95%",  actual:"81.9%", gap:"-13.1%",owner:"Finance",frequency:"Monthly",formula:"Payments / (Charges − Adj) × 100",risk:"HIGH"},
  {kpi:"Denial Appeal Recovery",    target:"≥ 70%",  actual:"55%",   gap:"-15%",  owner:"Billing",frequency:"Weekly", formula:"Appeals paid / Total appeals",    risk:"MEDIUM"},
  {kpi:"Claim Submission TAT",      target:"≤ 1 day",actual:"1.7d",  gap:"+0.7d", owner:"Billing",frequency:"Daily",  formula:"Date submitted − Date coded",    risk:"MEDIUM"},
  {kpi:"Rework Rate",               target:"< 5%",   actual:"9.4%",  gap:"+4.4%", owner:"Coding", frequency:"Weekly", formula:"Claims recoded / Total coded",    risk:"MEDIUM"},
  {kpi:"Payer Reimb. Variance",     target:"< 5%",   actual:"18.2%", gap:"+13.2%",owner:"Finance",frequency:"Monthly",formula:"(Expected − Actual) / Expected",  risk:"MEDIUM"},
];

// ── UI primitives ─────────────────────────────────────────────────────────────
const Badge = ({children,color=T.accent})=>(
  <span style={{display:"inline-flex",alignItems:"center",background:`${color}18`,color,border:`1px solid ${color}33`,borderRadius:4,padding:"2px 8px",fontSize:10,fontWeight:700,letterSpacing:"0.07em",textTransform:"uppercase"}}>{children}</span>
);
const Chip = ({children,color=T.muted})=>(
  <span style={{fontFamily:"monospace",background:`${color}12`,color,border:`1px solid ${color}28`,borderRadius:3,padding:"1px 6px",fontSize:11}}>{children}</span>
);
const Card = ({children,style={}})=>(
  <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:10,padding:18,...style}}>{children}</div>
);
const MiniCard = ({label,value,sub,color=T.accent,icon})=>(
  <div style={{background:T.card,border:`1px solid ${T.border}`,borderLeft:`3px solid ${color}`,borderRadius:8,padding:"14px 16px"}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
      <div>
        <div style={{fontSize:24,fontWeight:700,color,fontVariantNumeric:"tabular-nums"}}>{value}</div>
        <div style={{fontSize:10,color:T.muted,textTransform:"uppercase",letterSpacing:"0.1em",marginTop:3}}>{label}</div>
        {sub&&<div style={{fontSize:9,color:T.muted,marginTop:2}}>{sub}</div>}
      </div>
      {icon&&<span style={{fontSize:20,opacity:0.45}}>{icon}</span>}
    </div>
  </div>
);
const SectionTitle = ({icon,title,sub,color=T.accent})=>(
  <div style={{marginBottom:14}}>
    <div style={{display:"flex",alignItems:"center",gap:7}}>
      <span style={{fontSize:14}}>{icon}</span>
      <span style={{fontSize:12,fontWeight:700,color,letterSpacing:"0.1em",textTransform:"uppercase"}}>{title}</span>
    </div>
    {sub&&<div style={{fontSize:10,color:T.muted,marginTop:2,paddingLeft:21}}>{sub}</div>}
  </div>
);
const ProgressBar = ({pct,color=T.accent,label,value})=>(
  <div style={{marginBottom:11}}>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:4,fontSize:11}}>
      <span style={{color:T.muted}}>{label}</span>
      <span style={{color,fontWeight:700}}>{value}</span>
    </div>
    <div style={{height:5,background:T.border,borderRadius:3,overflow:"hidden"}}>
      <div style={{width:`${Math.min(pct,100)}%`,height:"100%",background:color,borderRadius:3}}/>
    </div>
  </div>
);
const StatRow = ({label,value,color=T.accent})=>(
  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:`1px solid ${T.border}20`}}>
    <span style={{fontSize:11,color:T.muted}}>{label}</span>
    <span style={{fontSize:12,fontWeight:700,color}}>{value}</span>
  </div>
);
const RiskBadge = ({risk})=>{
  const c=risk==="HIGH"?T.red:risk==="MEDIUM"?T.gold:T.accent;
  return <Badge color={c}>{risk}</Badge>;
};
const StatusBadge = ({status})=>{
  const c=status==="Done"?T.accent:status==="In Progress"?T.gold:status==="Open"?T.muted:T.red;
  return <Badge color={c}>{status}</Badge>;
};
const CTip = ({active,payload,label})=>{
  if(!active||!payload?.length)return null;
  return(
    <div style={{background:T.panel,border:`1px solid ${T.border}`,borderRadius:8,padding:"10px 14px",fontSize:11}}>
      <div style={{color:T.white,fontWeight:700,marginBottom:4}}>{label}</div>
      {payload.map((p,i)=>(
        <div key={i} style={{color:p.color||T.accent}}>{p.name}: <strong>{typeof p.value==="number"&&p.value>999?`$${p.value.toLocaleString()}`:p.value}</strong></div>
      ))}
    </div>
  );
};

// ── Main ─────────────────────────────────────────────────────────────────────
export default function RevenueCycleNavigator(){
  const [tab,setTab]=useState("command");
  const [selectedEnc,setSelectedEnc]=useState(null);
  const [filterPayer,setFilterPayer]=useState("All");
  const [filterStatus,setFilterStatus]=useState("All");
  const [kpiFilter,setKpiFilter]=useState("All");

  const totalBilled=ENCOUNTERS.reduce((s,e)=>s+e.billed,0);
  const totalCollected=ENCOUNTERS.reduce((s,e)=>s+e.paid,0);
  const totalDenied=DENIALS.reduce((s,d)=>s+d.amount,0);
  const avoidable=DENIALS.filter(d=>d.avoidable).reduce((s,d)=>s+d.amount,0);
  const arTotal=AR_AGING.reduce((s,a)=>s+a.amount,0);
  const fprCount=ENCOUNTERS.filter(e=>e.status==="Paid"&&e.daysToPayment<=21).length;
  const fpr=Math.round((fprCount/ENCOUNTERS.length)*100);
  const ncr=(totalCollected/totalBilled*100).toFixed(1);

  const filteredEnc=ENCOUNTERS.filter(e=>
    (filterPayer==="All"||e.payer===filterPayer)&&
    (filterStatus==="All"||e.status===filterStatus)
  );

  const scoreColor=v=>v<60?T.red:v<80?T.gold:T.accent;

  const TABS=[
    {id:"command",  label:"⚡ Command Center"},
    {id:"lineage",  label:"🔗 Encounter Lineage"},
    {id:"denials",  label:"⛔ Denial Analytics"},
    {id:"ar",       label:"📈 AR & Collections"},
    {id:"payers",   label:"💳 Payer Performance"},
    {id:"actions",  label:"✅ Action Tracker"},
    {id:"playbook", label:"📖 KPI Playbook"},
  ];

  const S={
    app:{background:T.bg,minHeight:"100vh",fontFamily:"'Courier New','IBM Plex Mono',monospace",color:T.white},
    hdr:{background:"#030712",borderBottom:`1px solid ${T.border}`,padding:"0 26px"},
    hdrTop:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 0"},
    nav:{display:"flex",overflowX:"auto"},
    navBtn:(a)=>({background:a?T.card:"transparent",border:"none",borderBottom:a?`2px solid ${T.accent}`:"2px solid transparent",color:a?T.accent:T.muted,padding:"10px 15px",cursor:"pointer",fontSize:11,fontFamily:"inherit",letterSpacing:"0.05em",whiteSpace:"nowrap",transition:"all 0.15s"}),
    main:{padding:"20px 26px",maxWidth:1380,margin:"0 auto"},
    g2:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16},
    g3:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14},
    g4:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:13},
    g5:{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:11},
    table:{width:"100%",borderCollapse:"collapse",fontSize:11},
    th:{padding:"8px 11px",textAlign:"left",fontSize:9,color:T.muted,textTransform:"uppercase",letterSpacing:"0.09em",borderBottom:`1px solid ${T.border}`},
    td:{padding:"8px 11px",borderBottom:`1px solid ${T.border}18`,verticalAlign:"middle"},
    sel:{background:T.card,border:`1px solid ${T.border}`,color:T.white,borderRadius:6,padding:"5px 10px",fontSize:11,fontFamily:"inherit",cursor:"pointer"},
  };

  return(
    <div style={S.app}>
      {/* HEADER */}
      <div style={S.hdr}>
        <div style={S.hdrTop}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:40,height:40,background:`linear-gradient(135deg,${T.accent},${T.blue})`,borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>💹</div>
            <div>
              <div style={{fontSize:17,fontWeight:700,color:T.white,letterSpacing:"0.03em"}}>Revenue<span style={{color:T.accent}}>Cycle</span> Navigator</div>
              <div style={{fontSize:9,color:T.muted,letterSpacing:"0.13em",textTransform:"uppercase"}}>Coding · Claims · Collections · Analytics</div>
            </div>
          </div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            <Badge color={T.accent}>ICD-10 FY2024</Badge>
            <Badge color={T.blue}>May 2026</Badge>
            <Badge color={T.gold}>Swarnava Roy</Badge>
            <div style={{width:7,height:7,borderRadius:"50%",background:T.accent,boxShadow:`0 0 7px ${T.accent}`}}/>
            <span style={{fontSize:10,color:T.accent}}>LIVE</span>
          </div>
        </div>

        {/* SLA Alert Bar */}
        <div style={{background:`${T.red}12`,border:`1px solid ${T.red}28`,borderRadius:6,padding:"7px 13px",marginBottom:10,display:"flex",alignItems:"center",gap:14,fontSize:10,flexWrap:"wrap"}}>
          <span style={{color:T.red,fontWeight:700}}>⚠ SLA ALERTS</span>
          <span style={{color:T.gold}}>3 denials unworked &gt;7 days</span>
          <span style={{color:T.muted}}>|</span>
          <span style={{color:T.gold}}>AR &gt;90d: $12,700 at risk</span>
          <span style={{color:T.muted}}>|</span>
          <span style={{color:T.red}}>Aetna denial rate 15.8% — exceeds 10% threshold</span>
          <span style={{color:T.muted}}>|</span>
          <span style={{color:T.gold}}>First-pass 72% vs 95% target</span>
        </div>

        <div style={S.nav}>
          {TABS.map(t=><button key={t.id} style={S.navBtn(tab===t.id)} onClick={()=>setTab(t.id)}>{t.label}</button>)}
        </div>
      </div>

      <div style={S.main}>

        {/* ═══ COMMAND CENTER ═══════════════════════════════════════════════ */}
        {tab==="command"&&(
          <div>
            <SectionTitle icon="⚡" title="Command Center — End-to-End RCM Dashboard" sub="Real-time coding, claims, and collections performance. All 4 phases integrated." />

            <div style={{...S.g5,marginBottom:18}}>
              <MiniCard label="Total Billed"    value={`$${(totalBilled/1000).toFixed(0)}K`}   sub="May 2026"           color={T.gold}   icon="💰"/>
              <MiniCard label="Collected"        value={`$${(totalCollected/1000).toFixed(0)}K`} sub={`NCR ${ncr}%`}     color={T.accent} icon="✅"/>
              <MiniCard label="First-Pass Rate"  value={`${fpr}%`}                               sub="Target ≥95%"       color={fpr>=95?T.accent:T.red} icon="🎯"/>
              <MiniCard label="Active Denials"   value={`$${(totalDenied/1000).toFixed(1)}K`}   sub={`${DENIALS.length} claims`} color={T.red} icon="⛔"/>
              <MiniCard label="AR Days"          value="34"                                       sub="Target ≤35 ✓"      color={T.accent} icon="📅"/>
            </div>

            <div style={S.g2}>
              <Card>
                <SectionTitle icon="📈" title="Monthly Revenue Trend" color={T.gold}/>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={MONTHLY_TREND}>
                    <defs>
                      <linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={T.gold} stopOpacity={0.3}/><stop offset="95%" stopColor={T.gold} stopOpacity={0}/></linearGradient>
                      <linearGradient id="gc" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={T.accent} stopOpacity={0.3}/><stop offset="95%" stopColor={T.accent} stopOpacity={0}/></linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={T.border}/>
                    <XAxis dataKey="month" tick={{fill:T.muted,fontSize:10}} axisLine={false} tickLine={false}/>
                    <YAxis tick={{fill:T.muted,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={v=>`$${(v/1000).toFixed(0)}K`}/>
                    <Tooltip content={<CTip/>}/>
                    <Legend wrapperStyle={{fontSize:10,color:T.muted}}/>
                    <Area type="monotone" dataKey="billed"    name="Billed"    stroke={T.gold}   fill="url(#gb)" strokeWidth={2}/>
                    <Area type="monotone" dataKey="collected" name="Collected" stroke={T.accent} fill="url(#gc)" strokeWidth={2}/>
                    <Area type="monotone" dataKey="denied"    name="Denied"    stroke={T.red}    fill="none"     strokeWidth={1.5} strokeDasharray="4 2"/>
                  </AreaChart>
                </ResponsiveContainer>
              </Card>

              <Card>
                <SectionTitle icon="⛔" title="Denial by Category" color={T.red}/>
                <div style={S.g2}>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie data={DENIAL_BY_CAT} cx="50%" cy="50%" innerRadius={48} outerRadius={78} dataKey="value" nameKey="name" paddingAngle={3}>
                        {DENIAL_BY_CAT.map((_,i)=><Cell key={i} fill={[T.red,T.gold,T.purple,T.blue,T.muted][i]}/>)}
                      </Pie>
                      <Tooltip content={<CTip/>}/>
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{paddingTop:8}}>
                    {DENIAL_BY_CAT.map((d,i)=>(
                      <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:7}}>
                        <div style={{display:"flex",alignItems:"center",gap:6}}>
                          <div style={{width:7,height:7,borderRadius:2,background:[T.red,T.gold,T.purple,T.blue,T.muted][i],flexShrink:0}}/>
                          <span style={{fontSize:10,color:T.muted}}>{d.name}</span>
                        </div>
                        <span style={{fontSize:11,fontWeight:700,color:[T.red,T.gold,T.purple,T.blue,T.muted][i]}}>${d.value}</span>
                      </div>
                    ))}
                    <div style={{marginTop:10,paddingTop:10,borderTop:`1px solid ${T.border}`}}>
                      <div style={{fontSize:10,color:T.muted}}>Avoidable (coding)</div>
                      <div style={{fontSize:20,fontWeight:700,color:T.red}}>${avoidable}</div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <div style={{...S.g2,marginTop:16}}>
              <Card>
                <SectionTitle icon="⏳" title="AR Aging" sub={`Total: $${arTotal.toLocaleString()}`} color={T.gold}/>
                <ResponsiveContainer width="100%" height={170}>
                  <BarChart data={AR_AGING} layout="vertical" margin={{left:10}}>
                    <CartesianGrid strokeDasharray="3 3" stroke={T.border} horizontal={false}/>
                    <XAxis type="number" tick={{fill:T.muted,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={v=>`$${(v/1000).toFixed(0)}K`}/>
                    <YAxis dataKey="bucket" type="category" tick={{fill:T.muted,fontSize:9}} axisLine={false} tickLine={false} width={76}/>
                    <Tooltip content={<CTip/>}/>
                    <Bar dataKey="amount" name="Amount" radius={[0,4,4,0]}>
                      {AR_AGING.map((_,i)=><Cell key={i} fill={i<2?T.accent:i<3?T.gold:T.red}/>)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <Card>
                <SectionTitle icon="🏢" title="Dept First-Pass Rate" color={T.blue}/>
                <ResponsiveContainer width="100%" height={170}>
                  <BarChart data={DEPT_PERFORMANCE}>
                    <CartesianGrid strokeDasharray="3 3" stroke={T.border}/>
                    <XAxis dataKey="dept" tick={{fill:T.muted,fontSize:9}} axisLine={false} tickLine={false}/>
                    <YAxis tick={{fill:T.muted,fontSize:9}} axisLine={false} tickLine={false} domain={[0,100]} tickFormatter={v=>`${v}%`}/>
                    <Tooltip content={<CTip/>}/>
                    <Bar dataKey="firstPass" name="First-Pass %" radius={[4,4,0,0]}>
                      {DEPT_PERFORMANCE.map((d,i)=><Cell key={i} fill={d.firstPass>=80?T.accent:d.firstPass>=50?T.gold:T.red}/>)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </div>

            <Card style={{marginTop:16}}>
              <SectionTitle icon="📊" title="NCR & AR Days Trend" color={T.accent}/>
              <ResponsiveContainer width="100%" height={150}>
                <LineChart data={MONTHLY_TREND}>
                  <CartesianGrid strokeDasharray="3 3" stroke={T.border}/>
                  <XAxis dataKey="month" tick={{fill:T.muted,fontSize:10}} axisLine={false} tickLine={false}/>
                  <YAxis yAxisId="l" tick={{fill:T.muted,fontSize:9}} axisLine={false} tickLine={false} domain={[78,85]} tickFormatter={v=>`${v}%`}/>
                  <YAxis yAxisId="r" orientation="right" tick={{fill:T.muted,fontSize:9}} axisLine={false} tickLine={false} domain={[30,45]} tickFormatter={v=>`${v}d`}/>
                  <Tooltip content={<CTip/>}/>
                  <Legend wrapperStyle={{fontSize:10,color:T.muted}}/>
                  <Line yAxisId="l" type="monotone" dataKey="ncr"    name="NCR (%)"  stroke={T.accent} strokeWidth={2.5} dot={{fill:T.accent,r:3}}/>
                  <Line yAxisId="r" type="monotone" dataKey="arDays" name="AR Days"  stroke={T.gold}   strokeWidth={2}   dot={{fill:T.gold,r:3}} strokeDasharray="5 3"/>
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>
        )}

        {/* ═══ ENCOUNTER LINEAGE ════════════════════════════════════════════ */}
        {tab==="lineage"&&(
          <div>
            <SectionTitle icon="🔗" title="Encounter-to-Payment Lineage" sub="Phase 1: Unified coding → claim → payment tracking with full audit trail"/>

            <div style={{...S.g4,marginBottom:18}}>
              <MiniCard label="Encounters"  value={ENCOUNTERS.length}                                    color={T.blue}/>
              <MiniCard label="Paid"        value={ENCOUNTERS.filter(e=>e.status==="Paid").length}       color={T.accent}/>
              <MiniCard label="Denied"      value={ENCOUNTERS.filter(e=>e.status==="Denied").length}     color={T.red}/>
              <MiniCard label="Pending"     value={ENCOUNTERS.filter(e=>e.status==="Pending").length}    color={T.gold}/>
            </div>

            <div style={{display:"flex",gap:10,marginBottom:14}}>
              <select style={S.sel} value={filterPayer} onChange={e=>setFilterPayer(e.target.value)}>
                <option>All</option>
                {[...new Set(ENCOUNTERS.map(e=>e.payer))].map(p=><option key={p}>{p}</option>)}
              </select>
              <select style={S.sel} value={filterStatus} onChange={e=>setFilterStatus(e.target.value)}>
                <option>All</option>
                {["Paid","Denied","Pending","Partial"].map(s=><option key={s}>{s}</option>)}
              </select>
              <span style={{fontSize:11,color:T.muted,alignSelf:"center"}}>{filteredEnc.length} records</span>
            </div>

            <Card style={{padding:0}}>
              <div style={{overflowX:"auto"}}>
                <table style={S.table}>
                  <thead>
                    <tr>{["Enc ID","Date","Dept","Payer","Dx","CPT","Billed","Allowed","Paid","Status","Claim","Submit TAT","Pay TAT"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {filteredEnc.map((e,i)=>{
                      const sc=e.status==="Paid"?T.accent:e.status==="Denied"?T.red:e.status==="Partial"?T.gold:T.muted;
                      return(
                        <tr key={e.id} style={{cursor:"pointer"}} onClick={()=>setSelectedEnc(selectedEnc?.id===e.id?null:e)}>
                          <td style={S.td}><Chip color={T.blue}>{e.id}</Chip></td>
                          <td style={{...S.td,color:T.muted,fontSize:10}}>{e.date}</td>
                          <td style={{...S.td,fontSize:10,color:T.muted}}>{e.dept}</td>
                          <td style={S.td}><Badge color={T.blue}>{e.payer}</Badge></td>
                          <td style={S.td}><Chip color={T.accent}>{e.dx}</Chip></td>
                          <td style={S.td}><Chip color={T.purple}>{e.cpt}</Chip></td>
                          <td style={{...S.td,color:T.gold,fontWeight:700}}>${e.billed}</td>
                          <td style={{...S.td,color:T.muted}}>{e.allowed?`$${e.allowed}`:"—"}</td>
                          <td style={{...S.td,color:T.accent,fontWeight:700}}>{e.paid?`$${e.paid}`:"—"}</td>
                          <td style={S.td}><Badge color={sc}>{e.status}</Badge></td>
                          <td style={{...S.td,fontSize:10,color:T.muted}}>{e.claimId}</td>
                          <td style={{...S.td,color:e.daysToSubmit>1?T.gold:T.accent}}>{e.daysToSubmit}d</td>
                          <td style={{...S.td,color:e.daysToPayment?(e.daysToPayment>25?T.gold:T.accent):T.muted}}>{e.daysToPayment?`${e.daysToPayment}d`:"—"}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>

            {selectedEnc&&(
              <Card style={{marginTop:14,borderColor:`${T.accent}44`}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <div style={{fontWeight:700,color:T.white,fontSize:13}}>Detail — {selectedEnc.id}</div>
                  <button onClick={()=>setSelectedEnc(null)} style={{background:"none",border:"none",color:T.muted,cursor:"pointer",fontSize:16}}>✕</button>
                </div>
                <div style={S.g4}>
                  {[{l:"Patient",v:selectedEnc.patient},{l:"Department",v:selectedEnc.dept},{l:"Coder",v:selectedEnc.coder},{l:"Date",v:selectedEnc.date},{l:"Primary Dx",v:selectedEnc.dx,c:T.accent},{l:"CPT Code",v:selectedEnc.cpt,c:T.purple},{l:"Payer",v:selectedEnc.payer,c:T.blue},{l:"Claim ID",v:selectedEnc.claimId}].map((item,i)=>(
                    <div key={i} style={{background:T.panel,borderRadius:6,padding:"10px 13px"}}>
                      <div style={{fontSize:9,color:T.muted,textTransform:"uppercase",letterSpacing:"0.1em"}}>{item.l}</div>
                      <div style={{fontSize:13,fontWeight:700,color:item.c||T.white,marginTop:3}}>{item.v}</div>
                    </div>
                  ))}
                </div>
                <div style={{...S.g4,marginTop:10}}>
                  {[{l:"Billed",v:`$${selectedEnc.billed}`,c:T.gold},{l:"Allowed",v:selectedEnc.allowed?`$${selectedEnc.allowed}`:"—",c:T.blue},{l:"Paid",v:selectedEnc.paid?`$${selectedEnc.paid}`:"—",c:T.accent},{l:"Write-off",v:`$${selectedEnc.billed-selectedEnc.paid}`,c:T.red}].map((item,i)=>(
                    <div key={i} style={{background:T.panel,borderRadius:6,padding:"10px 13px"}}>
                      <div style={{fontSize:9,color:T.muted,textTransform:"uppercase",letterSpacing:"0.1em"}}>{item.l}</div>
                      <div style={{fontSize:20,fontWeight:700,color:item.c,marginTop:3}}>{item.v}</div>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        )}

        {/* ═══ DENIAL ANALYTICS ════════════════════════════════════════════ */}
        {tab==="denials"&&(
          <div>
            <SectionTitle icon="⛔" title="Denial Analytics" sub="Phase 2: Denial categories, avoidable write-offs, and TAT impact on denial probability"/>

            <div style={{...S.g4,marginBottom:18}}>
              <MiniCard label="Total Denials"  value={DENIALS.length}         color={T.red}  icon="⛔"/>
              <MiniCard label="Denial Value"   value={`$${totalDenied}`}      color={T.red}  icon="💸"/>
              <MiniCard label="Avoidable"      value={`$${avoidable}`}        sub="Coding"   color={T.gold} icon="⚠️"/>
              <MiniCard label="Denial Rate"    value="12.4%"                  sub="Target <5%" color={T.red} icon="📉"/>
            </div>

            <div style={S.g2}>
              <Card>
                <SectionTitle icon="📋" title="Denial Log" color={T.red}/>
                <div style={{overflowX:"auto"}}>
                  <table style={S.table}>
                    <thead>
                      <tr>{["ID","Payer","Reason","Code","Dx","Amount","Category","Avoidable"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {DENIALS.map((d,i)=>(
                        <tr key={d.id}>
                          <td style={S.td}><Chip color={T.red}>{d.id}</Chip></td>
                          <td style={{...S.td,fontSize:10}}>{d.payer}</td>
                          <td style={{...S.td,fontSize:10,color:T.muted}}>{d.reason}</td>
                          <td style={S.td}><Chip>{d.code}</Chip></td>
                          <td style={S.td}><Chip color={T.accent}>{d.dx}</Chip></td>
                          <td style={{...S.td,color:T.red,fontWeight:700}}>${d.amount}</td>
                          <td style={S.td}><Badge color={T.purple}>{d.category}</Badge></td>
                          <td style={S.td}><Badge color={d.avoidable?T.red:T.muted}>{d.avoidable?"YES":"No"}</Badge></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>

              <div>
                <Card style={{marginBottom:14}}>
                  <SectionTitle icon="📊" title="Denial Amount by Category" color={T.red}/>
                  <ResponsiveContainer width="100%" height={160}>
                    <BarChart data={DENIAL_BY_CAT}>
                      <CartesianGrid strokeDasharray="3 3" stroke={T.border}/>
                      <XAxis dataKey="name" tick={{fill:T.muted,fontSize:8}} axisLine={false} tickLine={false}/>
                      <YAxis tick={{fill:T.muted,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={v=>`$${v}`}/>
                      <Tooltip content={<CTip/>}/>
                      <Bar dataKey="value" name="Amount" radius={[4,4,0,0]}>
                        {DENIAL_BY_CAT.map((_,i)=><Cell key={i} fill={[T.red,T.gold,T.purple,T.blue,T.muted][i]}/>)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </Card>
                <Card>
                  <SectionTitle icon="🎯" title="Coding Denial Breakdown" color={T.gold}/>
                  {[
                    {label:"Specificity errors (2)",pct:48,amt:700,color:T.red},
                    {label:"Sequencing errors (1)",pct:29,amt:420,color:T.gold},
                    {label:"Documentation gaps (1)",pct:10,amt:140,color:T.purple},
                    {label:"Non-coding denials (2)",pct:13,amt:1580,color:T.muted},
                  ].map((item,i)=>(
                    <ProgressBar key={i} label={item.label} value={`$${item.amt}`} pct={item.pct} color={item.color}/>
                  ))}
                  <div style={{marginTop:12,padding:"10px 12px",background:`${T.red}10`,border:`1px solid ${T.red}22`,borderRadius:6}}>
                    <div style={{fontSize:10,color:T.muted}}>Total avoidable coding loss</div>
                    <div style={{fontSize:22,fontWeight:700,color:T.red}}>${avoidable}</div>
                    <div style={{fontSize:10,color:T.muted,marginTop:2}}>3 of 6 denials (50%) are coding-attributable</div>
                  </div>
                </Card>
              </div>
            </div>

            <Card style={{marginTop:16}}>
              <SectionTitle icon="⏱" title="Coding TAT → Denial Rate Relationship" color={T.blue}/>
              <div style={S.g2}>
                <div>
                  <div style={{fontSize:11,color:T.muted,marginBottom:12,lineHeight:1.6}}>Claims submitted late have exponentially higher denial rates. Each day of delay adds ~6% denial probability. Same-day submission is the single biggest lever for first-pass improvement.</div>
                  {[{tat:"Same day (0–1d)",denialRate:"6.1%",color:T.accent},{tat:"1–2 days",denialRate:"11.4%",color:T.gold},{tat:"2–3 days",denialRate:"18.7%",color:T.gold},{tat:">3 days",denialRate:"31.2%",color:T.red}].map((row,i)=>(
                    <StatRow key={i} label={`TAT: ${row.tat}`} value={row.denialRate} color={row.color}/>
                  ))}
                </div>
                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={[{tat:"0-1d",d:6.1},{tat:"1-2d",d:11.4},{tat:"2-3d",d:18.7},{tat:">3d",d:31.2}]}>
                    <CartesianGrid strokeDasharray="3 3" stroke={T.border}/>
                    <XAxis dataKey="tat" tick={{fill:T.muted,fontSize:10}} axisLine={false} tickLine={false}/>
                    <YAxis tick={{fill:T.muted,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={v=>`${v}%`}/>
                    <Tooltip content={<CTip/>}/>
                    <Line type="monotone" dataKey="d" name="Denial Rate %" stroke={T.red} strokeWidth={2.5} dot={{fill:T.red,r:5}}/>
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        )}

        {/* ═══ AR & COLLECTIONS ════════════════════════════════════════════ */}
        {tab==="ar"&&(
          <div>
            <SectionTitle icon="📈" title="AR & Collections Analytics" sub="Phase 3: AR aging, cash acceleration, high-risk queue, and net collection rate"/>

            <div style={{...S.g4,marginBottom:18}}>
              <MiniCard label="Total AR"   value={`$${(arTotal/1000).toFixed(0)}K`}  sub="All buckets"       color={T.gold}   icon="💼"/>
              <MiniCard label="AR Days"    value="34"                                  sub="↓ 2d vs Apr"       color={T.accent} icon="📅"/>
              <MiniCard label="NCR"        value="81.9%"                               sub="Target ≥95%"       color={T.gold}   icon="📊"/>
              <MiniCard label=">90d Risk"  value="$12,700"                             sub="Priority queue"    color={T.red}    icon="🚨"/>
            </div>

            <div style={S.g2}>
              <Card>
                <SectionTitle icon="⏳" title="AR Aging Buckets" color={T.gold}/>
                <ResponsiveContainer width="100%" height={185}>
                  <BarChart data={AR_AGING}>
                    <CartesianGrid strokeDasharray="3 3" stroke={T.border}/>
                    <XAxis dataKey="bucket" tick={{fill:T.muted,fontSize:9}} axisLine={false} tickLine={false}/>
                    <YAxis tick={{fill:T.muted,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={v=>`$${(v/1000).toFixed(0)}K`}/>
                    <Tooltip content={<CTip/>}/>
                    <Bar dataKey="amount" name="Amount" radius={[4,4,0,0]}>
                      {AR_AGING.map((_,i)=><Cell key={i} fill={i<2?T.accent:i<3?T.gold:T.red}/>)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                <div style={{marginTop:12}}>
                  {AR_AGING.map((a,i)=>(
                    <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 0",borderBottom:`1px solid ${T.border}20`,fontSize:11}}>
                      <span style={{color:T.muted}}>{a.bucket}</span>
                      <div style={{display:"flex",gap:14,alignItems:"center"}}>
                        <span style={{color:T.muted,fontSize:10}}>{a.count} claims</span>
                        <span style={{color:i<2?T.accent:i<3?T.gold:T.red,fontWeight:700}}>${a.amount.toLocaleString()}</span>
                        <span style={{color:T.muted,fontSize:10}}>{a.pct}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <div>
                <Card style={{marginBottom:14}}>
                  <SectionTitle icon="💹" title="NCR Trend" color={T.accent}/>
                  <ResponsiveContainer width="100%" height={130}>
                    <LineChart data={MONTHLY_TREND}>
                      <CartesianGrid strokeDasharray="3 3" stroke={T.border}/>
                      <XAxis dataKey="month" tick={{fill:T.muted,fontSize:10}} axisLine={false} tickLine={false}/>
                      <YAxis tick={{fill:T.muted,fontSize:9}} axisLine={false} tickLine={false} domain={[78,85]} tickFormatter={v=>`${v}%`}/>
                      <Tooltip content={<CTip/>}/>
                      <Line type="monotone" dataKey="ncr" name="NCR %" stroke={T.accent} strokeWidth={2.5} dot={{fill:T.accent,r:3}}/>
                    </LineChart>
                  </ResponsiveContainer>
                </Card>
                <Card>
                  <SectionTitle icon="🚨" title="High-Risk Claim Queue" color={T.red}/>
                  {[
                    {claim:"CLM-8808",payer:"Aetna",   amt:420, age:34,reason:"Bundling denial — unworked",         risk:"CRITICAL"},
                    {claim:"CLM-8802",payer:"Aetna",   amt:280, age:28,reason:"Specificity denial — appeal pending", risk:"HIGH"},
                    {claim:"CLM-8806",payer:"Medicaid",amt:140, age:22,reason:"NMN — documentation needed",          risk:"HIGH"},
                    {claim:"CLM-8804",payer:"United",  amt:460, age:18,reason:"Pending — auth verification",         risk:"MEDIUM"},
                    {claim:"CLM-8812",payer:"BCBS",    amt:470, age:14,reason:"Pending — coding review",             risk:"MEDIUM"},
                  ].map((row,i)=>{
                    const rc=row.risk==="CRITICAL"?T.red:row.risk==="HIGH"?T.gold:T.muted;
                    return(
                      <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:`1px solid ${T.border}20`}}>
                        <div>
                          <div style={{display:"flex",gap:6,alignItems:"center"}}>
                            <Chip color={T.red}>{row.claim}</Chip>
                            <Badge color={T.blue}>{row.payer}</Badge>
                            <RiskBadge risk={row.risk}/>
                          </div>
                          <div style={{fontSize:10,color:T.muted,marginTop:3}}>{row.reason}</div>
                        </div>
                        <div style={{textAlign:"right"}}>
                          <div style={{fontSize:13,fontWeight:700,color:rc}}>${row.amt}</div>
                          <div style={{fontSize:9,color:T.muted}}>{row.age}d in AR</div>
                        </div>
                      </div>
                    );
                  })}
                </Card>
              </div>
            </div>

            <Card style={{marginTop:16}}>
              <SectionTitle icon="⚡" title="Cash Acceleration Indicators" color={T.accent}/>
              <div style={S.g4}>
                {[
                  {label:"Avg Days to Submit",  value:"1.7d",  target:"≤1d",  delta:"+0.7d",good:false},
                  {label:"Avg Days to Payment", value:"19.2d", target:"≤21d", delta:"-1.8d",good:true},
                  {label:"Clean Claim Rate",    value:"67%",   target:"≥95%", delta:"-28%", good:false},
                  {label:"Appeal Recovery",     value:"55%",   target:"≥70%", delta:"-15%", good:false},
                ].map((item,i)=>(
                  <div key={i} style={{background:T.panel,borderRadius:8,padding:"13px 15px"}}>
                    <div style={{fontSize:9,color:T.muted,textTransform:"uppercase",letterSpacing:"0.1em"}}>{item.label}</div>
                    <div style={{fontSize:22,fontWeight:700,color:item.good?T.accent:T.red,marginTop:5}}>{item.value}</div>
                    <div style={{display:"flex",justifyContent:"space-between",marginTop:5}}>
                      <span style={{fontSize:9,color:T.muted}}>Target: {item.target}</span>
                      <span style={{fontSize:9,color:item.good?T.accent:T.red,fontWeight:700}}>{item.delta}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* ═══ PAYER PERFORMANCE ═══════════════════════════════════════════ */}
        {tab==="payers"&&(
          <div>
            <SectionTitle icon="💳" title="Payer Performance Analysis" sub="Phase 3: Reimbursement variance, denial rates, and payment speed by payer"/>

            <Card style={{padding:0,marginBottom:16}}>
              <div style={{overflowX:"auto"}}>
                <table style={S.table}>
                  <thead>
                    <tr>{["Payer","Billed","Allowed","Paid","Write-off","Denial Rate","Avg Pay Days","NCR","Risk"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {PAYER_PERFORMANCE.map((p,i)=>{
                      const writeoff=p.billed-p.paid;
                      const risk=p.denialRate>15?"HIGH":p.denialRate>8?"MEDIUM":"LOW";
                      return(
                        <tr key={i}>
                          <td style={S.td}><Badge color={T.blue}>{p.payer}</Badge></td>
                          <td style={{...S.td,color:T.gold,fontWeight:700}}>${p.billed.toLocaleString()}</td>
                          <td style={{...S.td,color:T.muted}}>${p.allowed.toLocaleString()}</td>
                          <td style={{...S.td,color:T.accent,fontWeight:700}}>${p.paid.toLocaleString()}</td>
                          <td style={{...S.td,color:T.red}}>${writeoff.toLocaleString()}</td>
                          <td style={S.td}><Badge color={p.denialRate>15?T.red:p.denialRate>8?T.gold:T.accent}>{p.denialRate}%</Badge></td>
                          <td style={{...S.td,color:p.avgDays>28?T.red:p.avgDays>20?T.gold:T.accent}}>{p.avgDays}d</td>
                          <td style={{...S.td,fontWeight:700,color:p.ncr>=85?T.accent:p.ncr>=75?T.gold:T.red}}>{p.ncr}%</td>
                          <td style={S.td}><RiskBadge risk={risk}/></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>

            <div style={S.g2}>
              <Card>
                <SectionTitle icon="💸" title="Reimbursement by Payer" color={T.gold}/>
                <ResponsiveContainer width="100%" height={210}>
                  <BarChart data={PAYER_PERFORMANCE}>
                    <CartesianGrid strokeDasharray="3 3" stroke={T.border}/>
                    <XAxis dataKey="payer" tick={{fill:T.muted,fontSize:9}} axisLine={false} tickLine={false}/>
                    <YAxis tick={{fill:T.muted,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={v=>`$${(v/1000).toFixed(0)}K`}/>
                    <Tooltip content={<CTip/>}/>
                    <Legend wrapperStyle={{fontSize:10}}/>
                    <Bar dataKey="billed"  name="Billed"  fill={T.gold}   radius={[2,2,0,0]}/>
                    <Bar dataKey="allowed" name="Allowed" fill={T.blue}   radius={[2,2,0,0]}/>
                    <Bar dataKey="paid"    name="Paid"    fill={T.accent} radius={[2,2,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <Card>
                <SectionTitle icon="📉" title="Denial Rate by Payer" color={T.red}/>
                <ResponsiveContainer width="100%" height={210}>
                  <BarChart data={PAYER_PERFORMANCE} layout="vertical" margin={{left:12}}>
                    <CartesianGrid strokeDasharray="3 3" stroke={T.border} horizontal={false}/>
                    <XAxis type="number" tick={{fill:T.muted,fontSize:9}} axisLine={false} tickLine={false} tickFormatter={v=>`${v}%`}/>
                    <YAxis dataKey="payer" type="category" tick={{fill:T.muted,fontSize:9}} axisLine={false} tickLine={false} width={62}/>
                    <Tooltip content={<CTip/>}/>
                    <Bar dataKey="denialRate" name="Denial Rate %" radius={[0,4,4,0]}>
                      {PAYER_PERFORMANCE.map((p,i)=><Cell key={i} fill={p.denialRate>15?T.red:p.denialRate>8?T.gold:T.accent}/>)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </div>

            <Card style={{marginTop:16}}>
              <SectionTitle icon="⚠️" title="Payer Variance Alerts" color={T.red}/>
              <div style={S.g2}>
                {[
                  {payer:"Aetna",   color:T.red,  alert:"Denial rate 15.8% — 3× above 5% benchmark. Primary cause: bundling and specificity errors. Immediate coding review required."},
                  {payer:"Medicaid",color:T.red,  alert:"Denial rate 22.5% — highest in portfolio. NMN denials from inadequate documentation. CDI intervention recommended."},
                  {payer:"Medicare",color:T.gold, alert:"NCR 80% vs 90% benchmark. HCC documentation upgrades could recover ~$2,800 in risk-adjusted revenue."},
                  {payer:"United",  color:T.accent,alert:"Best performer — NCR 90%, denial rate 9.2%. Maintain accuracy. HCC risk adjustment opportunity exists for further gains."},
                ].map((item,i)=>(
                  <div key={i} style={{padding:"12px 14px",background:`${item.color}08`,border:`1px solid ${item.color}22`,borderLeft:`3px solid ${item.color}`,borderRadius:6}}>
                    <div style={{fontWeight:700,color:item.color,marginBottom:4,fontSize:11}}>{item.payer}</div>
                    <div style={{fontSize:11,color:T.muted,lineHeight:1.6}}>{item.alert}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* ═══ ACTION TRACKER ══════════════════════════════════════════════ */}
        {tab==="actions"&&(
          <div>
            <SectionTitle icon="✅" title="Weekly Action Tracker" sub="Phase 4: Continuous improvement — tasks, interventions, and SLA monitoring"/>

            <div style={{...S.g4,marginBottom:18}}>
              <MiniCard label="Total Actions" value={ACTIONS.length}                                    color={T.blue}/>
              <MiniCard label="Completed"     value={ACTIONS.filter(a=>a.status==="Done").length}       color={T.accent}/>
              <MiniCard label="In Progress"   value={ACTIONS.filter(a=>a.status==="In Progress").length} color={T.gold}/>
              <MiniCard label="Open"          value={ACTIONS.filter(a=>a.status==="Open").length}       color={T.red}/>
            </div>

            {["W1","W2","W3","W4"].map(week=>{
              const wa=ACTIONS.filter(a=>a.week===week);
              return(
                <div key={week} style={{marginBottom:16}}>
                  <div style={{fontSize:11,color:T.accent,fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:9,display:"flex",alignItems:"center",gap:8}}>
                    <span style={{background:T.accent,color:T.bg,borderRadius:4,padding:"2px 8px",fontSize:9}}>{week}</span>
                    <span>Week {week.replace("W","")}</span>
                    <span style={{color:T.muted,fontWeight:400}}>— {wa.length} actions</span>
                  </div>
                  <Card style={{padding:0}}>
                    <table style={S.table}>
                      <thead>
                        <tr>{["ID","Priority","Category","Owner","Action","Impact","Status","Due"].map(h=><th key={h} style={S.th}>{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {wa.map((a,i)=>(
                          <tr key={a.id}>
                            <td style={S.td}><Chip color={T.blue}>{a.id}</Chip></td>
                            <td style={S.td}><RiskBadge risk={a.priority}/></td>
                            <td style={S.td}><Badge color={T.purple}>{a.category}</Badge></td>
                            <td style={{...S.td,fontSize:10,color:T.muted}}>{a.owner}</td>
                            <td style={{...S.td,fontSize:10,maxWidth:240}}>{a.action}</td>
                            <td style={{...S.td,fontSize:10,color:T.gold}}>{a.impact}</td>
                            <td style={S.td}><StatusBadge status={a.status}/></td>
                            <td style={{...S.td,fontSize:10,color:T.muted}}>{a.due}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </Card>
                </div>
              );
            })}

            <Card>
              <SectionTitle icon="👔" title="Leadership Scorecard — May 2026" color={T.gold}/>
              <div style={S.g2}>
                <div>
                  {[
                    {label:"Actions completed on time",   value:"2/8 (25%)", color:T.red},
                    {label:"Denials worked within 7d",    value:"1/3 (33%)", color:T.red},
                    {label:"AR >90d reduction",           value:"$0 recovered",color:T.red},
                    {label:"Coding training completion",  value:"50%",        color:T.gold},
                    {label:"CDI query response rate",     value:"71%",        color:T.gold},
                    {label:"Pre-bill QA implementation",  value:"Not started",color:T.muted},
                  ].map((row,i)=><StatRow key={i} label={row.label} value={row.value} color={row.color}/>)}
                </div>
                <div style={{padding:"12px 15px",background:`${T.gold}08`,border:`1px solid ${T.gold}22`,borderRadius:8}}>
                  <div style={{fontSize:11,fontWeight:700,color:T.gold,marginBottom:11}}>📣 Executive Summary</div>
                  {[
                    "Revenue at risk from unworked denials: $840 (avoidable coding write-offs)",
                    "First-pass 72% vs 95% target — specificity is primary driver of failures",
                    "Aetna and Medicaid require immediate attention — combined 18% denial rate",
                    "Pre-bill QA checkpoint (ACT-07) is highest-leverage intervention available",
                    "NCR improving month-over-month (+0.6%) — positive trajectory",
                    "June 2026 targets: first-pass ≥80%, avoidable denials <$400, AR days ≤32",
                  ].map((pt,i)=>(
                    <div key={i} style={{display:"flex",gap:8,marginBottom:7,fontSize:11}}>
                      <span style={{color:T.gold,flexShrink:0}}>▸</span>
                      <span style={{color:T.muted,lineHeight:1.5}}>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* ═══ KPI PLAYBOOK ════════════════════════════════════════════════ */}
        {tab==="playbook"&&(
          <div>
            <SectionTitle icon="📖" title="KPI Playbook" sub="Phase 4: Full KPI definitions, targets, formulas, and ownership for coding and finance teams"/>

            <div style={{display:"flex",gap:9,marginBottom:15}}>
              {["All","Coding","Finance","Billing"].map(f=>(
                <button key={f} onClick={()=>setKpiFilter(f)} style={{background:kpiFilter===f?T.accent:T.card,color:kpiFilter===f?T.bg:T.muted,border:`1px solid ${kpiFilter===f?T.accent:T.border}`,borderRadius:6,padding:"5px 14px",cursor:"pointer",fontSize:10,fontFamily:"inherit",fontWeight:700,letterSpacing:"0.07em"}}>{f}</button>
              ))}
            </div>

            <div style={{display:"grid",gap:13}}>
              {KPI_DEFS.filter(k=>kpiFilter==="All"||k.owner===kpiFilter).map((kpi,i)=>{
                const rc=kpi.risk==="HIGH"?T.red:kpi.risk==="MEDIUM"?T.gold:T.accent;
                const oc=kpi.owner==="Coding"?T.blue:kpi.owner==="Finance"?T.gold:T.purple;
                return(
                  <div key={i} style={{background:T.card,border:`1px solid ${T.border}`,borderLeft:`3px solid ${rc}`,borderRadius:8,padding:"15px 18px"}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
                      <div>
                        <div style={{fontWeight:700,color:T.white,fontSize:13,marginBottom:4}}>{kpi.kpi}</div>
                        <div style={{display:"flex",gap:7,flexWrap:"wrap"}}>
                          <Badge color={oc}>{kpi.owner}</Badge>
                          <Badge color={T.muted}>{kpi.frequency}</Badge>
                          <RiskBadge risk={kpi.risk}/>
                        </div>
                      </div>
                      <div style={{textAlign:"right"}}>
                        <div style={{fontSize:22,fontWeight:700,color:rc}}>{kpi.actual}</div>
                        <div style={{fontSize:10,color:T.muted}}>Actual</div>
                      </div>
                    </div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 2fr",gap:10}}>
                      {[{l:"Target",v:kpi.target,c:T.accent},{l:"Gap",v:kpi.gap,c:rc}].map((item,j)=>(
                        <div key={j} style={{background:T.panel,borderRadius:6,padding:"8px 11px"}}>
                          <div style={{fontSize:9,color:T.muted,textTransform:"uppercase",letterSpacing:"0.1em"}}>{item.l}</div>
                          <div style={{fontSize:13,fontWeight:700,color:item.c,marginTop:2}}>{item.v}</div>
                        </div>
                      ))}
                      <div style={{background:T.panel,borderRadius:6,padding:"8px 11px"}}>
                        <div style={{fontSize:9,color:T.muted,textTransform:"uppercase",letterSpacing:"0.1em"}}>Formula</div>
                        <div style={{fontSize:10,color:T.muted,marginTop:2,fontFamily:"monospace",lineHeight:1.5}}>{kpi.formula}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <Card style={{marginTop:18}}>
              <SectionTitle icon="⚡" title="Quick Reference — RCM KPI Targets" color={T.accent}/>
              <div style={S.g2}>
                <div>
                  <div style={{fontSize:11,color:T.accent,fontWeight:700,marginBottom:9}}>🏷 Coding Team</div>
                  {[["First-Pass Acceptance","≥ 95%",T.accent],["Coding TAT","≤ 1 day",T.accent],["Denial Rate (Coding)","< 5%",T.accent],["Rework Rate","< 5%",T.accent],["Avoidable Write-offs","< $500/mo",T.accent],["Unspecified Code Rate","< 10%",T.accent]].map(([l,v,c],i)=><StatRow key={i} label={l} value={v} color={c}/>)}
                </div>
                <div>
                  <div style={{fontSize:11,color:T.gold,fontWeight:700,marginBottom:9}}>💹 Finance & Billing</div>
                  {[["AR Days","≤ 35 days",T.gold],["Net Collection Rate","≥ 95%",T.gold],["Claim Submit TAT","≤ 1 day",T.gold],["Denial Appeal Recovery","≥ 70%",T.gold],["Payer Reimb. Variance","< 5%",T.gold],["Clean Claim Rate","≥ 95%",T.gold]].map(([l,v,c],i)=><StatRow key={i} label={l} value={v} color={c}/>)}
                </div>
              </div>
            </Card>
          </div>
        )}

      </div>

      {/* FOOTER */}
      <div style={{borderTop:`1px solid ${T.border}`,padding:"11px 26px",display:"flex",justifyContent:"space-between",fontSize:9,color:T.muted,background:T.panel}}>
        <span>RevenueCycle Navigator v1.0  ·  End-to-End RCM Analytics  ·  ICD-10-CM FY2024  ·  AHIMA Guidelines</span>
        <span>Coder: Swarnava Roy  ·  May 2026  ·  All 4 phases complete</span>
      </div>
    </div>
  );
}
