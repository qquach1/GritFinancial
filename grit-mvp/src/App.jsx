import { useState, useEffect } from 'react'

const MISSIONS = [
  {
    id: 'emergency_fund', emoji: '🛡️', category: 'Savings',
    title: 'Emergency fund', subtitle: 'Save $500 in 60 days',
    description: 'Build a financial safety net. One of the most impactful first steps toward lasting financial health.',
    goal: 500, days: 60, reward: 10,
    milestones: [
      { amount: 100, reward: 2,  label: 'First $100 saved',  sub: 'A strong start' },
      { amount: 250, reward: 3,  label: 'Halfway there',     sub: '$250 saved' },
      { amount: 500, reward: 10, label: 'Mission complete',  sub: 'Full emergency fund' },
    ]
  },
  {
    id: 'credit_builder', emoji: '📊', category: 'Credit',
    title: 'Credit builder', subtitle: 'Reach a 680 score in 90 days',
    description: 'A better score unlocks lower rates, better apartments, and more financial options.',
    goal: 40, days: 90, reward: 15,
    milestones: [
      { amount: 10, reward: 3,  label: 'First 10 points',   sub: 'Score improving' },
      { amount: 25, reward: 5,  label: 'Halfway to 680',    sub: '+25 points' },
      { amount: 40, reward: 15, label: 'Mission complete',  sub: '680 reached' },
    ]
  }
]

const DOT_GRID = {
  backgroundImage: 'radial-gradient(rgba(127,119,221,0.15) 1px, transparent 1px)',
  backgroundSize: '20px 20px',
}

const TiwazMark = ({ size = 24, color = '#A39AF0' }) => (
  <svg width={size} height={Math.round(size*1.1)} viewBox="0 0 28 32" fill="none">
    <line x1="14" y1="1"  x2="14" y2="31" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="14" y1="10" x2="3"  y2="21" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="14" y1="10" x2="25" y2="21" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
  </svg>
)

const Logo = () => (
  <div style={{display:'flex',alignItems:'center',gap:7}}>
    <TiwazMark size={18} color="#A39AF0"/>
    <span style={{fontFamily:'var(--sans)',fontSize:16,fontWeight:700,letterSpacing:3,color:'#A39AF0'}}>GRIT</span>
  </div>
)

const Shell = ({children, style={}}) => (
  <div style={{width:'100%',maxWidth:430,minHeight:'100vh',background:'var(--bg)',display:'flex',flexDirection:'column',position:'relative',overflow:'hidden',...style}}>
    {children}
  </div>
)

const Screen = ({children,style={}}) => (
  <div style={{animation:'fadeUp 0.3s ease forwards',flex:1,display:'flex',flexDirection:'column',...style}}>
    {children}
  </div>
)

const NavBar = ({onBack, transparent=false}) => (
  <div style={{padding:'18px 20px 14px',display:'flex',alignItems:'center',justifyContent:'space-between',background:transparent?'transparent':'var(--bg)'}}>
    {onBack
      ? <button onClick={onBack} style={{background:'none',border:'none',color:'var(--text3)',fontSize:13,padding:'4px 0',cursor:'pointer',display:'flex',alignItems:'center',gap:4}}>← back</button>
      : <div style={{width:50}}/>}
    <Logo/>
    <div style={{width:50}}/>
  </div>
)

const Pill = ({children, color='accent'}) => {
  const colors = {
    accent: {bg:'var(--accent-dim)',border:'rgba(127,119,221,0.3)',text:'var(--accent-br)'},
    teal:   {bg:'var(--teal-dim)',  border:'rgba(0,200,150,0.3)',   text:'var(--teal)'},
    gold:   {bg:'var(--gold-dim)',  border:'var(--gold-border)',    text:'var(--gold)'},
  }
  const c = colors[color] || colors.accent
  return (
    <span style={{background:c.bg,border:`1px solid ${c.border}`,color:c.text,fontSize:10,fontWeight:500,padding:'2px 8px',borderRadius:99,letterSpacing:'0.5px'}}>
      {children}
    </span>
  )
}

const Btn = ({children, variant='accent', onClick, disabled, style={}}) => {
  const base = {border:'none',borderRadius:10,padding:'14px 20px',fontSize:14,fontWeight:600,width:'100%',cursor:disabled?'not-allowed':'pointer',transition:'transform 0.1s,opacity 0.15s',opacity:disabled?0.4:1,fontFamily:'var(--sans)',...style}
  const v = {
    accent: {background:'var(--accent)',color:'#fff'},
    ghost:  {background:'var(--accent-dim)',color:'var(--accent-br)',border:'1px solid var(--border2)'},
    outline:{background:'transparent',color:'var(--accent-br)',border:'1px solid var(--border2)'},
    white:  {background:'var(--text)',color:'var(--bg)'},
  }
  return (
    <button style={{...base,...(v[variant]||v.accent)}}
      onClick={disabled?undefined:onClick}
      onMouseDown={e=>{if(!disabled)e.currentTarget.style.transform='scale(0.97)'}}
      onMouseUp={e=>{e.currentTarget.style.transform='scale(1)'}}
      onMouseLeave={e=>{e.currentTarget.style.transform='scale(1)'}}
    >{children}</button>
  )
}

const MonoNum = ({children, size=20, color='var(--accent-br)'}) => (
  <span style={{fontFamily:'var(--mono)',fontSize:size,fontWeight:500,color}}>{children}</span>
)

const StatGrid = ({stats}) => (
  <div style={{display:'flex',background:'var(--surf)',border:'1px solid var(--border)',borderRadius:10,overflow:'hidden',marginBottom:20}}>
    {stats.map((s,i)=>(
      <div key={i} style={{flex:1,padding:'11px 8px',textAlign:'center',borderRight:i<stats.length-1?'1px solid var(--border)':'none'}}>
        <MonoNum size={17}>{s.val}</MonoNum>
        <div style={{fontSize:9,color:'var(--text3)',letterSpacing:'0.8px',marginTop:2,textTransform:'uppercase',fontFamily:'var(--sans)'}}>{s.lbl}</div>
      </div>
    ))}
  </div>
)

const ProgressBar = ({pct,glow=true}) => (
  <div style={{background:'rgba(127,119,221,0.12)',borderRadius:99,height:6,overflow:'hidden'}}>
    <div style={{height:'100%',width:`${Math.min(pct,100)}%`,background:'var(--teal)',borderRadius:99,transition:'width 0.5s ease',boxShadow:glow?'0 0 8px rgba(0,200,150,0.45)':'none'}}/>
  </div>
)

const Confetti = () => {
  const colors = ['#7F77DD','#00C896','#F0A030','#D85A30','#A39AF0','#5DCAA5','#EDE9FF']
  const pieces = Array.from({length:28},(_,i)=>({
    id:i, left:Math.random()*100,
    color:colors[i%colors.length],
    delay:(Math.random()*1.8).toFixed(2),
    dur:(2.2+Math.random()*2).toFixed(2),
    size:Math.round(5+Math.random()*8),
    rotate:Math.random()>0.5?'2px':'50%',
  }))
  return (
    <div style={{position:'absolute',inset:0,overflow:'hidden',pointerEvents:'none',zIndex:0}}>
      {pieces.map(p=>(
        <div key={p.id} style={{
          position:'absolute',left:`${p.left}%`,top:'-14px',
          width:p.size,height:p.size,borderRadius:p.rotate,
          background:p.color,
          animation:`confettiFall ${p.dur}s linear ${p.delay}s forwards`,
        }}/>
      ))}
    </div>
  )
}

function Landing({onStart}) {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)
  const submit = () => { if(email.includes('@')) setJoined(true) }

  return (
    <Shell>
      <Screen>
        <div style={{...DOT_GRID,padding:'20px 20px 0',flex:1,display:'flex',flexDirection:'column'}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:32}}>
            <Logo/>
            <span style={{fontSize:10,color:'var(--text3)',letterSpacing:'1.5px',textTransform:'uppercase'}}>Financial</span>
          </div>

          <div style={{flex:1}}>
            <div style={{display:'inline-flex',alignItems:'center',gap:6,background:'var(--accent-dim)',border:'1px solid var(--border2)',borderRadius:99,padding:'4px 10px',marginBottom:18}}>
              <div style={{width:5,height:5,borderRadius:'50%',background:'var(--teal)',boxShadow:'0 0 6px var(--teal)'}}/>
              <span style={{fontSize:9,color:'var(--text3)',letterSpacing:'1.5px',textTransform:'uppercase'}}>Beta · coming soon</span>
            </div>

            <h1 style={{fontSize:30,fontWeight:700,color:'var(--text)',lineHeight:1.15,marginBottom:12,letterSpacing:'-0.5px'}}>
              Build wealth<br/>the right way.
            </h1>
            <p style={{fontSize:13,fontWeight:300,color:'var(--text2)',lineHeight:1.65,marginBottom:24}}>
              Earn real cash for building healthy financial habits. Save, build credit, invest — one mission at a time.
            </p>

            {joined
              ? <div style={{display:'flex',alignItems:'center',gap:8,background:'var(--teal-dim)',border:'1px solid rgba(0,200,150,0.3)',borderRadius:10,padding:'11px 14px',fontSize:12,color:'var(--teal)',marginBottom:20}}>
                  ✓ &nbsp;You're on the list. We'll reach out before launch.
                </div>
              : <div style={{display:'flex',marginBottom:20}}>
                  <input type="email" placeholder="your@email.com" value={email}
                    onChange={e=>setEmail(e.target.value)}
                    onKeyDown={e=>e.key==='Enter'&&submit()}
                    style={{flex:1,background:'var(--surf)',border:'1px solid var(--border)',borderRight:'none',borderRadius:'10px 0 0 10px',padding:'12px 14px',fontSize:13,color:'var(--text)',outline:'none'}}
                  />
                  <button onClick={submit} style={{background:'var(--accent)',color:'#fff',border:'none',borderRadius:'0 10px 10px 0',padding:'12px 14px',fontSize:12,fontWeight:600,cursor:'pointer'}}>
                    Join →
                  </button>
                </div>
            }

            <StatGrid stats={[{val:'$10',lbl:'1st reward'},{val:'60',lbl:'days'},{val:'3',lbl:'milestones'}]}/>

            <div style={{display:'flex',flexDirection:'column',gap:14,marginBottom:24}}>
              {[
                {icon:'🎯',label:'Pick a mission',body:'Save an emergency fund, build credit, or start investing.'},
                {icon:'📈',label:'Track progress', body:'Log deposits, watch your bar move, hit checkpoints.'},
                {icon:'💰',label:'Earn real cash', body:'Every milestone pays real money into your account.'},
              ].map((item,i)=>(
                <div key={i} style={{display:'flex',gap:12,alignItems:'flex-start'}}>
                  <div style={{width:36,height:36,background:'var(--surf)',border:'1px solid var(--border)',borderRadius:9,display:'flex',alignItems:'center',justifyContent:'center',fontSize:16,flexShrink:0}}>{item.icon}</div>
                  <div>
                    <div style={{fontSize:13,fontWeight:600,color:'var(--text)',marginBottom:2}}>{item.label}</div>
                    <div style={{fontSize:12,color:'var(--text3)',lineHeight:1.5}}>{item.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{paddingBottom:28}}>
            <Btn onClick={onStart}>Try a mission demo →</Btn>
            <p style={{fontSize:11,color:'var(--text3)',textAlign:'center',marginTop:10}}>No account needed · 2-minute demo</p>
          </div>
        </div>
      </Screen>
    </Shell>
  )
}

function Onboarding({onComplete, onBack}) {
  const [step, setStep] = useState(0)
  const [data, setData] = useState({name:'',income:'',goal:'emergency_fund'})
  const goals = [
    {id:'emergency_fund',label:'Build an emergency fund',sub:'Save 3 months of expenses',icon:'🛡️'},
    {id:'credit',        label:'Improve my credit score', sub:'Build toward 700+',        icon:'📊'},
    {id:'invest',        label:'Start investing',          sub:'Open a Roth IRA',          icon:'📈'},
  ]
  const valid = () => step === 0 ? data.name.trim().length > 0 : true
  const next = () => { if (!valid()) return; step < 2 ? setStep(s=>s+1) : onComplete(data) }
  const back = () => step > 0 ? setStep(s=>s-1) : onBack()
  const fn = data.name.trim().split(' ')[0]

  return (
    <Shell>
      <Screen>
        <NavBar onBack={back}/>
        <div style={{padding:'4px 20px 28px',flex:1,display:'flex',flexDirection:'column'}}>
          <div style={{display:'flex',gap:6,marginBottom:28}}>
            {[0,1,2].map(i=>(
              <div key={i} style={{height:3,flex:1,borderRadius:99,background:i<=step?'var(--accent)':'var(--surf3)',transition:'background 0.3s'}}/>
            ))}
          </div>

          {step === 0 && <>
            <div style={{fontSize:22,fontWeight:700,marginBottom:5,letterSpacing:'-0.3px'}}>What's your name?</div>
            <div style={{fontSize:13,color:'var(--text3)',marginBottom:22,lineHeight:1.5}}>We'll personalise your GRIT experience.</div>
            <input autoFocus placeholder="First name" value={data.name}
              onChange={e=>setData(d=>({...d,name:e.target.value}))}
              onKeyDown={e=>e.key==='Enter'&&next()}
              style={{background:'var(--surf)',border:'1px solid var(--border)',borderRadius:10,padding:'14px 16px',fontSize:16,color:'var(--text)',outline:'none',width:'100%',transition:'border-color 0.2s'}}
              onFocus={e=>{e.target.style.borderColor='var(--accent)'}}
              onBlur={e=>{e.target.style.borderColor='var(--border)'}}
            />
          </>}

          {step === 1 && <>
            <div style={{fontSize:22,fontWeight:700,marginBottom:5,letterSpacing:'-0.3px'}}>Monthly take-home pay?</div>
            <div style={{fontSize:13,color:'var(--text3)',marginBottom:22,lineHeight:1.5}}>Sets realistic mission targets for {fn||'you'}.</div>
            <div style={{position:'relative'}}>
              <span style={{position:'absolute',left:15,top:'50%',transform:'translateY(-50%)',fontSize:16,color:'var(--text3)',fontFamily:'var(--mono)'}}>$</span>
              <input autoFocus type="number" placeholder="e.g. 3,500" value={data.income}
                onChange={e=>setData(d=>({...d,income:e.target.value}))}
                style={{width:'100%',background:'var(--surf)',border:'1px solid var(--border)',borderRadius:10,padding:'14px 16px 14px 30px',fontSize:16,color:'var(--text)',outline:'none',fontFamily:'var(--mono)',transition:'border-color 0.2s'}}
                onFocus={e=>{e.target.style.borderColor='var(--accent)'}}
                onBlur={e=>{e.target.style.borderColor='var(--border)'}}
              />
            </div>
            <p style={{fontSize:11,color:'var(--text3)',marginTop:10}}>Used only to personalise missions. Never shared.</p>
          </>}

          {step === 2 && <>
            <div style={{fontSize:22,fontWeight:700,marginBottom:5,letterSpacing:'-0.3px'}}>Top goal{fn?`, ${fn}`:''}?</div>
            <div style={{fontSize:13,color:'var(--text3)',marginBottom:22,lineHeight:1.5}}>We'll suggest the best first mission.</div>
            {goals.map(g=>(
              <div key={g.id} onClick={()=>setData(d=>({...d,goal:g.id}))}
                style={{display:'flex',alignItems:'center',gap:13,background:data.goal===g.id?'var(--accent-dim)':'var(--surf)',border:`1px solid ${data.goal===g.id?'var(--border2)':'var(--border)'}`,borderRadius:12,padding:'14px 15px',marginBottom:10,cursor:'pointer',transition:'all 0.2s'}}>
                <div style={{width:40,height:40,background:data.goal===g.id?'var(--accent)':'var(--surf3)',borderRadius:9,display:'flex',alignItems:'center',justifyContent:'center',fontSize:18,flexShrink:0,transition:'background 0.2s'}}>{g.icon}</div>
                <div>
                  <div style={{fontSize:14,fontWeight:500,color:'var(--text)'}}>{g.label}</div>
                  <div style={{fontSize:12,color:'var(--text3)',marginTop:2}}>{g.sub}</div>
                </div>
              </div>
            ))}
          </>}

          <div style={{marginTop:'auto',paddingTop:24}}>
            <Btn onClick={next} disabled={!valid()}>{step<2?'Continue →':'See my missions →'}</Btn>
          </div>
        </div>
      </Screen>
    </Shell>
  )
}

function MissionSelect({user, onSelect, onBack}) {
  const fn = user.name.trim().split(' ')[0]
  return (
    <Shell>
      <Screen>
        <NavBar onBack={onBack}/>
        <div style={{padding:'4px 20px 28px',flex:1,display:'flex',flexDirection:'column'}}>
          <div style={{fontSize:22,fontWeight:700,marginBottom:5,letterSpacing:'-0.3px'}}>
            Choose your mission{fn?`, ${fn}`:'.'}.
          </div>
          <div style={{fontSize:13,color:'var(--text3)',marginBottom:22,lineHeight:1.55}}>
            Complete missions to earn real cash. Start with one.
          </div>
          {MISSIONS.map(m=>(
            <div key={m.id} onClick={()=>onSelect(m)}
              style={{background:'var(--surf)',border:'1px solid var(--border)',borderRadius:14,padding:'18px',marginBottom:12,cursor:'pointer',transition:'all 0.2s'}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--border2)';e.currentTarget.style.background='var(--surf2)'}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.background='var(--surf)'}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:10}}>
                <div style={{display:'flex',alignItems:'center',gap:10}}>
                  <div style={{width:38,height:38,background:'var(--surf3)',borderRadius:9,display:'flex',alignItems:'center',justifyContent:'center',fontSize:18}}>{m.emoji}</div>
                  <div>
                    <div style={{fontSize:15,fontWeight:600,color:'var(--text)'}}>{m.title}</div>
                    <div style={{fontSize:12,color:'var(--text3)',marginTop:1}}>{m.subtitle}</div>
                  </div>
                </div>
                <div style={{background:'var(--gold-dim)',border:'1px solid var(--gold-border)',color:'var(--gold)',fontSize:11,fontWeight:600,padding:'4px 9px',borderRadius:99,whiteSpace:'nowrap',flexShrink:0}}>
                  +${m.reward} cash
                </div>
              </div>
              <div style={{fontSize:12,color:'var(--text3)',lineHeight:1.55,marginBottom:14}}>{m.description}</div>
              <div style={{display:'flex',gap:6,paddingTop:13,borderTop:'1px solid var(--border)'}}>
                {[`${m.days} days`, m.category, `${m.milestones.length} milestones`].map((t,i)=>(
                  <Pill key={i}>{t}</Pill>
                ))}
              </div>
            </div>
          ))}
          <div style={{background:'var(--surf)',border:'1px solid var(--border)',borderRadius:12,padding:'13px 15px',marginTop:4}}>
            <span style={{fontSize:11,fontWeight:600,color:'var(--accent-br)'}}>How rewards work — </span>
            <span style={{fontSize:11,color:'var(--text3)',lineHeight:1.6}}>
              Hit a milestone, earn real cash to your bank account. Funded by partner referral revenue when you're genuinely ready for a new financial product.
            </span>
          </div>
        </div>
      </Screen>
    </Shell>
  )
}

function Dashboard({user, mission, onReward, onBack}) {
  const [saved, setSaved] = useState(0)
  const [input, setInput] = useState('')
  const [logs, setLogs] = useState([])
  const isEF = mission.id === 'emergency_fund'
  const pct = Math.min((saved/mission.goal)*100,100)
  const needed = Math.max(mission.goal-saved,0)
  const fn = user.name.trim().split(' ')[0]

  const prevIdx = (amt) => {
    for (let i=mission.milestones.length-1;i>=0;i--) if (amt>=mission.milestones[i].amount) return i
    return -1
  }
  const mStatus = (i) => {
    if (saved>=mission.milestones[i].amount) return 'done'
    const prev = i>0?mission.milestones[i-1].amount:0
    return saved>=prev?'active':'pending'
  }
  const logDeposit = () => {
    const amt = parseFloat(input); if(!amt||amt<=0) return
    const prev = prevIdx(saved); const next = saved+amt
    setSaved(next)
    setLogs(l=>[{amt,time:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})},...l])
    setInput('')
    const newIdx = prevIdx(next)
    if (newIdx>prev&&newIdx>=0) setTimeout(()=>onReward(mission.milestones[newIdx]),350)
  }

  return (
    <Shell>
      <Screen>
        <div style={{background:'var(--surf)',borderBottom:'1px solid var(--border)',padding:'16px 20px 18px'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:18}}>
            <button onClick={onBack} style={{background:'none',border:'none',color:'var(--text3)',fontSize:12,cursor:'pointer',padding:0}}>← missions</button>
            <Logo/>
          </div>
          <div style={{fontSize:10,textTransform:'uppercase',letterSpacing:'2px',color:'var(--text3)',marginBottom:4}}>{mission.title}</div>
          <div style={{fontFamily:'var(--mono)',fontSize:40,fontWeight:500,color:'var(--text)',lineHeight:1,marginBottom:4}}>
            {isEF?'$':''}{Math.round(saved)}<span style={{fontSize:20,color:'var(--text3)'}}>/{mission.goal}</span>
          </div>
          <div style={{fontSize:12,color:'var(--text3)',marginBottom:14}}>earn ${mission.reward} cash · {mission.days} days</div>
          <ProgressBar pct={pct}/>
          <div style={{display:'flex',justifyContent:'space-between',marginTop:5,fontSize:10,fontFamily:'var(--mono)',color:'var(--text3)'}}>
            <span>{Math.round(pct)}%</span>
            <span>{isEF?'$':''}{Math.round(needed)} to go</span>
          </div>
        </div>

        <div style={{padding:'18px 20px 28px',flex:1,display:'flex',flexDirection:'column',overflowY:'auto'}}>
          <StatGrid stats={[
            {val:isEF?`$${Math.round(saved)}`:`+${Math.round(saved)}`,lbl:'progress'},
            {val:mission.days,lbl:'days left'},
            {val:isEF?`$${Math.ceil(needed/mission.days*7)}`:`${Math.ceil(needed/mission.days*7)}`,lbl:'/ week'},
          ]}/>

          <div style={{fontSize:13,fontWeight:600,color:'var(--text2)',marginBottom:10}}>Log a {isEF?'deposit':'score update'}</div>
          <div style={{display:'flex',gap:0,marginBottom:22,borderRadius:10,overflow:'hidden',border:'1px solid var(--border)'}}>
            {isEF&&<span style={{background:'var(--surf)',padding:'13px 0 13px 14px',fontFamily:'var(--mono)',fontSize:15,color:'var(--text3)',borderRight:'none'}}>$</span>}
            <input type="number"
              style={{flex:1,background:'var(--surf)',border:'none',padding:isEF?'13px 10px':'13px 14px',fontSize:14,color:'var(--text)',outline:'none',fontFamily:'var(--mono)'}}
              placeholder={isEF?'Amount':'Points gained'} value={input}
              onChange={e=>setInput(e.target.value)}
              onKeyDown={e=>e.key==='Enter'&&logDeposit()}
              onFocus={e=>{e.closest('[style]').style.borderColor='var(--border2)'}}
              onBlur={e=>{e.closest('[style]').style.borderColor='var(--border)'}}
            />
            <button onClick={logDeposit} style={{background:'var(--accent)',color:'#fff',border:'none',padding:'13px 16px',fontSize:13,fontWeight:600,cursor:'pointer',fontFamily:'var(--sans)'}}>
              Log it
            </button>
          </div>

          <div style={{fontSize:12,fontWeight:600,color:'var(--text3)',letterSpacing:'1px',textTransform:'uppercase',marginBottom:12}}>Milestones</div>
          {mission.milestones.map((m,i)=>{
            const st = mStatus(i)
            return (
              <div key={i} style={{display:'flex',alignItems:'center',gap:12,marginBottom:13}}>
                <div style={{
                  width:28,height:28,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',
                  fontSize:11,fontWeight:700,flexShrink:0,
                  background:st==='done'?'var(--teal)':st==='active'?'var(--accent)':'var(--surf)',
                  color:st==='done'?'#07050F':st==='active'?'#fff':'var(--text3)',
                  border:st==='pending'?'1px solid var(--border)':'none',
                  boxShadow:st==='active'?'0 0 0 0 var(--accent-glow)':'none',
                  animation:st==='active'?'pulseRing 2.5s ease infinite':'none',
                }}>{st==='done'?'✓':i+1}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:500,color:st==='pending'?'var(--text3)':'var(--text)'}}>{m.label}</div>
                  <div style={{fontSize:11,color:'var(--text3)',marginTop:1}}>earn ${m.reward} cash</div>
                </div>
                <MonoNum size={12} color="var(--text3)">{isEF?'$':''}{m.amount}</MonoNum>
              </div>
            )
          })}

          {logs.length>0&&(
            <div style={{marginTop:8,paddingTop:14,borderTop:'1px solid var(--border)'}}>
              <div style={{fontSize:10,color:'var(--text3)',letterSpacing:'1px',textTransform:'uppercase',marginBottom:10}}>Activity</div>
              {logs.slice(0,3).map((l,i)=>(
                <div key={i} style={{display:'flex',justifyContent:'space-between',fontSize:12,color:'var(--text3)',marginBottom:7,fontFamily:'var(--mono)'}}>
                  <span style={{fontFamily:'var(--sans)',fontSize:12}}>Deposit logged</span>
                  <span style={{color:'var(--teal)'}}>+{isEF?'$':''}{l.amt} · {l.time}</span>
                </div>
              ))}
            </div>
          )}

          <div style={{marginTop:'auto',paddingTop:20}}>
            <Btn variant="ghost" onClick={()=>{
              const thresh = mission.milestones[0].amount
              if(saved<thresh){const prev=prevIdx(saved);setSaved(thresh);const ni=prevIdx(thresh);if(ni>prev)setTimeout(()=>onReward(mission.milestones[ni]),350)}
            }}>Demo: jump to first checkpoint →</Btn>
            <p style={{fontSize:10,color:'var(--text3)',textAlign:'center',marginTop:8}}>Fast-forward button for demos only</p>
          </div>
        </div>
      </Screen>
    </Shell>
  )
}

function Reward({milestone, user, onContinue}) {
  const fn = user.name.trim().split(' ')[0]
  return (
    <Shell style={{background:'var(--bg)'}}>
      <div style={{...DOT_GRID,flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'40px 24px',textAlign:'center',position:'relative',animation:'fadeIn 0.4s ease'}}>
        <Confetti/>
        <div style={{position:'relative',zIndex:1,width:'100%',display:'flex',flexDirection:'column',alignItems:'center'}}>
          <div style={{
            width:72,height:72,borderRadius:'50%',
            background:'var(--accent-dim)',border:'1px solid var(--border2)',
            display:'flex',alignItems:'center',justifyContent:'center',fontSize:30,
            marginBottom:22,animation:'checkPop 0.5s ease 0.15s both',
            boxShadow:'0 0 24px var(--accent-glow)',
          }}>✓</div>

          <div style={{fontSize:10,letterSpacing:'2px',textTransform:'uppercase',color:'var(--text3)',marginBottom:6}}>
            checkpoint unlocked{fn?` · ${fn}`:''}
          </div>
          <div style={{fontFamily:'var(--mono)',fontSize:58,fontWeight:500,color:'var(--gold)',lineHeight:1,marginBottom:5}}>
            ${milestone.reward}
          </div>
          <div style={{fontSize:14,color:'var(--text3)',marginBottom:28,fontWeight:300}}>cash reward earned</div>

          <div style={{background:'var(--surf)',border:'1px solid var(--border)',borderRadius:13,padding:'15px 18px',marginBottom:14,width:'100%',maxWidth:300}}>
            <div style={{fontSize:11,color:'var(--text3)',marginBottom:4}}>Milestone reached</div>
            <div style={{fontSize:15,fontWeight:600,color:'var(--text)'}}>{milestone.label}</div>
          </div>

          <div style={{background:'var(--gold-dim)',border:'1px solid var(--gold-border)',borderRadius:12,padding:'12px 16px',marginBottom:28,width:'100%',maxWidth:300}}>
            <div style={{fontSize:10,color:'rgba(240,160,48,0.5)',letterSpacing:'1px',textTransform:'uppercase',marginBottom:4}}>This is real money</div>
            <div style={{fontSize:12,color:'rgba(240,160,48,0.8)',lineHeight:1.55}}>
              GRIT deposits cash directly to your linked bank account within 24 hours of milestone completion.
            </div>
          </div>

          <div style={{width:'100%',maxWidth:300}}>
            <Btn variant="white" onClick={onContinue}>Keep building wealth →</Btn>
          </div>
        </div>
      </div>
    </Shell>
  )
}

export default function App() {
  const [screen,    setScreen]    = useState('landing')
  const [user,      setUser]      = useState({name:'',income:'',goal:'emergency_fund'})
  const [mission,   setMission]   = useState(null)
  const [milestone, setMilestone] = useState(null)

  return (
    <>
      {screen==='landing'    && <Landing     onStart={()=>setScreen('onboarding')}/>}
      {screen==='onboarding' && <Onboarding  onComplete={d=>{setUser(d);setScreen('missions')}} onBack={()=>setScreen('landing')}/>}
      {screen==='missions'   && <MissionSelect user={user} onSelect={m=>{setMission(m);setScreen('dashboard')}} onBack={()=>setScreen('onboarding')}/>}
      {screen==='dashboard'  && <Dashboard   user={user} mission={mission} onReward={m=>{setMilestone(m);setScreen('reward')}} onBack={()=>setScreen('missions')}/>}
      {screen==='reward'     && <Reward      milestone={milestone} user={user} onContinue={()=>setScreen('dashboard')}/>}
    </>
  )
}
