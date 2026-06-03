import { useState } from 'react'

// ─── Brand data ──────────────────────────────────────────────────────────────
const MISSIONS = [
  {
    id: 'emergency_fund',
    title: 'Emergency fund',
    subtitle: 'Save $500 in 60 days',
    description: 'Build a financial safety net. One of the most impactful things you can do for your long-term financial health.',
    goal: 500,
    days: 60,
    reward: 10,
    category: 'Savings',
    emoji: '🛡️',
    milestones: [
      { amount: 100, reward: 2, label: 'First $100 saved',   sub: 'A strong start' },
      { amount: 250, reward: 3, label: 'Halfway there',      sub: '$250 saved' },
      { amount: 500, reward: 10, label: 'Mission complete!', sub: 'Full emergency fund' },
    ]
  },
  {
    id: 'credit_builder',
    title: 'Credit score builder',
    subtitle: 'Reach a 680 credit score',
    description: 'A better credit score unlocks lower rates, better apartments, and more financial options.',
    goal: 40,
    days: 90,
    reward: 15,
    category: 'Credit',
    emoji: '📊',
    milestones: [
      { amount: 10, reward: 3,  label: 'First 10 points',   sub: '+10 credit score' },
      { amount: 25, reward: 5,  label: 'Halfway to 680',    sub: '+25 points' },
      { amount: 40, reward: 15, label: 'Mission complete!', sub: '680 credit score' },
    ]
  }
]

// ─── Shared components ────────────────────────────────────────────────────────
const TiwazMark = ({ size = 28, color = '#534AB7' }) => (
  <svg width={size} height={Math.round(size * 1.1)} viewBox="0 0 28 32" fill="none">
    <line x1="14" y1="1"  x2="14" y2="31" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="14" y1="10" x2="3"  y2="21" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="14" y1="10" x2="25" y2="21" stroke={color} strokeWidth="3.5" strokeLinecap="round"/>
  </svg>
)

const Logo = ({ light = false }) => (
  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
    <TiwazMark size={20} color={light ? 'rgba(255,255,255,0.9)' : 'var(--purple)'} />
    <span style={{
      fontSize: 18, fontWeight: 700, letterSpacing: 3,
      color: light ? 'white' : 'var(--purple)'
    }}>GRIT</span>
  </div>
)

const Btn = ({ children, variant = 'purple', onClick, disabled, style = {} }) => {
  const base = {
    border: 'none', borderRadius: 12, padding: '15px 20px',
    fontSize: 15, fontWeight: 600, width: '100%',
    transition: 'transform 0.1s, opacity 0.15s',
    opacity: disabled ? 0.45 : 1,
    cursor: disabled ? 'not-allowed' : 'pointer',
    ...style
  }
  const variants = {
    purple:  { background: 'var(--purple)',  color: '#fff' },
    white:   { background: '#fff', color: 'var(--purple)' },
    outline: { background: 'transparent', color: 'var(--purple)', border: '1.5px solid var(--purple-mid)' },
    ghost:   { background: 'var(--purple-light)', color: 'var(--purple)', border: 'none', padding: '12px 20px' },
  }
  return (
    <button
      style={{ ...base, ...variants[variant] }}
      onClick={disabled ? undefined : onClick}
      onMouseDown={e => { if (!disabled) e.currentTarget.style.transform = 'scale(0.97)' }}
      onMouseUp={e => { e.currentTarget.style.transform = 'scale(1)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)' }}
    >{children}</button>
  )
}

const BackBtn = ({ onClick }) => (
  <button onClick={onClick} style={{
    background: 'none', border: 'none', color: 'var(--text-muted)',
    fontSize: 13, padding: '6px 0', display: 'flex', alignItems: 'center', gap: 4
  }}>← Back</button>
)

const Header = ({ onBack, light = false }) => (
  <div style={{ padding: '18px 22px 14px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
    {onBack
      ? <button onClick={onBack} style={{ background:'none', border:'none', color: light ? 'rgba(255,255,255,0.6)' : 'var(--text-muted)', fontSize:13, padding:'4px 0', display:'flex', alignItems:'center', gap:4 }}>← back</button>
      : <div style={{width:60}}/>
    }
    <Logo light={light} />
    <div style={{width:60}}/>
  </div>
)

const Shell = ({ children, style = {} }) => (
  <div style={{
    width: '100%', maxWidth: 430, minHeight: '100vh',
    background: 'var(--white)', display: 'flex', flexDirection: 'column',
    position: 'relative', overflow: 'hidden', ...style
  }}>{children}</div>
)

const Screen = ({ children, style = {} }) => (
  <div style={{ animation: 'fadeUp 0.28s ease forwards', flex: 1, display:'flex', flexDirection:'column', ...style }}>
    {children}
  </div>
)

const StatStrip = ({ stats }) => (
  <div style={{ display:'flex', background:'var(--purple-light)', borderRadius:12, overflow:'hidden', marginBottom:22 }}>
    {stats.map((s, i) => (
      <div key={i} style={{
        flex:1, padding:'13px 10px', textAlign:'center',
        borderRight: i < stats.length - 1 ? '1px solid rgba(83,74,183,0.15)' : 'none'
      }}>
        <div style={{ fontSize:19, fontWeight:700, color:'var(--purple)' }}>{s.val}</div>
        <div style={{ fontSize:10, color:'var(--purple-mid)', letterSpacing:'0.5px', marginTop:2, textTransform:'uppercase' }}>{s.lbl}</div>
      </div>
    ))}
  </div>
)

const ProgressBar = ({ pct, color = 'var(--teal-mid)', height = 10 }) => (
  <div style={{ background:'var(--border)', borderRadius:99, height, overflow:'hidden' }}>
    <div style={{ height:'100%', width:`${Math.min(pct,100)}%`, background:color, borderRadius:99, transition:'width 0.5s ease' }}/>
  </div>
)

// ─── Confetti ─────────────────────────────────────────────────────────────────
const Confetti = () => {
  const colors = ['#534AB7','#1D9E75','#EF9F27','#D85A30','#AFA9EC','#5DCAA5','#fff']
  const pieces = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    color: colors[i % colors.length],
    delay: (Math.random() * 1.6).toFixed(2),
    dur: (2 + Math.random() * 2).toFixed(2),
    size: Math.round(6 + Math.random() * 8),
  }))
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden', pointerEvents:'none', zIndex:0 }}>
      {pieces.map(p => (
        <div key={p.id} style={{
          position: 'absolute',
          left: `${p.left}%`,
          top: '-14px',
          width: p.size,
          height: p.size,
          borderRadius: 2,
          background: p.color,
          animation: `confettiFall ${p.dur}s linear ${p.delay}s forwards`,
        }}/>
      ))}
    </div>
  )
}

// ─── Screen: Landing ─────────────────────────────────────────────────────────
function Landing({ onStart }) {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  const submitEmail = () => {
    if (email.includes('@')) setJoined(true)
  }

  return (
    <Shell>
      <Screen>
        <Header />
        {/* Hero */}
        <div style={{ background:'var(--purple)', padding:'36px 22px 44px', position:'relative', overflow:'hidden' }}>
          <div style={{ position:'absolute', top:-50, right:-60, width:200, height:200, borderRadius:'50%', background:'rgba(255,255,255,0.04)' }}/>
          <div style={{ position:'absolute', bottom:-30, left:-40, width:140, height:140, borderRadius:'50%', background:'rgba(255,255,255,0.03)' }}/>
          <div style={{ position:'relative', zIndex:1 }}>
            <div style={{ display:'inline-block', background:'rgba(255,255,255,0.15)', color:'rgba(255,255,255,0.9)', fontSize:11, letterSpacing:'1.5px', textTransform:'uppercase', padding:'4px 12px', borderRadius:99, marginBottom:14 }}>
              Beta · coming soon
            </div>
            <h1 style={{ fontSize:32, fontWeight:700, color:'#fff', lineHeight:1.2, marginBottom:12, letterSpacing:'-0.5px' }}>
              Build wealth<br/>the hard way.
            </h1>
            <p style={{ fontSize:14, fontWeight:300, color:'rgba(255,255,255,0.78)', lineHeight:1.65, marginBottom:26 }}>
              Earn real cash rewards for building healthy financial habits. Save, build credit, invest — one mission at a time.
            </p>
            {joined
              ? <div style={{ display:'flex', alignItems:'center', gap:8, background:'rgba(255,255,255,0.15)', borderRadius:10, padding:'11px 14px', fontSize:13, color:'white' }}>
                  ✓ &nbsp;You're on the list! We'll reach out before launch.
                </div>
              : <div style={{ display:'flex', gap:0 }}>
                  <input
                    type="email" placeholder="your@email.com"
                    value={email} onChange={e => setEmail(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && submitEmail()}
                    style={{ flex:1, background:'rgba(255,255,255,0.15)', border:'1.5px solid rgba(255,255,255,0.3)', borderRight:'none', borderRadius:'12px 0 0 12px', padding:'13px 14px', fontSize:14, color:'#fff', outline:'none' }}
                  />
                  <button onClick={submitEmail} style={{ background:'#fff', color:'var(--purple)', border:'none', borderRadius:'0 12px 12px 0', padding:'13px 16px', fontSize:13, fontWeight:600 }}>
                    Join waitlist
                  </button>
                </div>
            }
          </div>
        </div>

        {/* Body */}
        <div style={{ padding:'24px 22px', flex:1, display:'flex', flexDirection:'column' }}>
          <StatStrip stats={[{ val:'$10', lbl:'First reward' }, { val:'60', lbl:'Days' }, { val:'3', lbl:'Milestones' }]} />

          <div style={{ flex:1 }}>
            {[
              { icon:'🎯', title:'Pick a mission', body:'Save an emergency fund, build credit, or start investing — whatever matters most to you right now.' },
              { icon:'📈', title:'Track your progress', body:'Log deposits, watch your progress bar move, and hit checkpoints that keep you motivated.' },
              { icon:'💰', title:'Earn real cash',     body:'Every milestone you hit unlocks a real cash reward deposited straight to your account.' },
            ].map((item, i) => (
              <div key={i} style={{ display:'flex', gap:14, marginBottom:18, alignItems:'flex-start' }}>
                <div style={{ width:42, height:42, background:'var(--purple-light)', borderRadius:11, display:'flex', alignItems:'center', justifyContent:'center', fontSize:19, flexShrink:0 }}>{item.icon}</div>
                <div>
                  <div style={{ fontSize:14, fontWeight:600, marginBottom:3 }}>{item.title}</div>
                  <div style={{ fontSize:13, color:'var(--text-muted)', lineHeight:1.55 }}>{item.body}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop:8 }}>
            <Btn onClick={onStart}>Try a mission demo →</Btn>
            <p style={{ fontSize:11, color:'var(--text-muted)', textAlign:'center', marginTop:10 }}>No account needed · 2-minute interactive demo</p>
          </div>
        </div>
      </Screen>
    </Shell>
  )
}

// ─── Screen: Onboarding ───────────────────────────────────────────────────────
function Onboarding({ onComplete, onBack }) {
  const [step, setStep] = useState(0)
  const [data, setData] = useState({ name:'', income:'', goal:'emergency_fund' })

  const goals = [
    { id:'emergency_fund', label:'Build an emergency fund', sub:'Save 3 months of expenses', icon:'🛡️' },
    { id:'credit',         label:'Improve my credit score', sub:'Build toward 700+',         icon:'📊' },
    { id:'invest',         label:'Start investing',         sub:'Open a Roth IRA',           icon:'📈' },
  ]

  const valid = () => {
    if (step === 0) return data.name.trim().length > 0
    return true
  }

  const next = () => {
    if (!valid()) return
    if (step < 2) setStep(s => s + 1)
    else onComplete(data)
  }
  const back = () => step > 0 ? setStep(s => s - 1) : onBack()
  const firstName = data.name.trim().split(' ')[0]

  return (
    <Shell>
      <Screen>
        <Header onBack={back} />
        <div style={{ padding:'0 22px 28px', flex:1, display:'flex', flexDirection:'column' }}>
          {/* Step dots */}
          <div style={{ display:'flex', gap:6, marginBottom:28 }}>
            {[0,1,2].map(i => (
              <div key={i} style={{ height:4, flex:1, borderRadius:99, background: i <= step ? 'var(--purple)' : 'var(--border)', transition:'background 0.3s' }}/>
            ))}
          </div>

          {step === 0 && (
            <div>
              <div style={{ fontSize:22, fontWeight:700, marginBottom:6, letterSpacing:'-0.3px' }}>What's your name?</div>
              <div style={{ fontSize:14, color:'var(--text-muted)', marginBottom:22, lineHeight:1.5 }}>We'll personalise your GRIT experience.</div>
              <input
                style={{ width:'100%', background:'var(--bg)', border:'1.5px solid var(--border)', borderRadius:12, padding:'14px 16px', fontSize:16, color:'var(--text)', outline:'none' }}
                placeholder="First name"
                value={data.name}
                onChange={e => setData(d => ({...d, name: e.target.value}))}
                onKeyDown={e => e.key === 'Enter' && next()}
                autoFocus
              />
            </div>
          )}

          {step === 1 && (
            <div>
              <div style={{ fontSize:22, fontWeight:700, marginBottom:6, letterSpacing:'-0.3px' }}>Monthly take-home pay?</div>
              <div style={{ fontSize:14, color:'var(--text-muted)', marginBottom:22, lineHeight:1.5 }}>Helps us set realistic goals for {firstName || 'you'}.</div>
              <div style={{ position:'relative' }}>
                <span style={{ position:'absolute', left:16, top:'50%', transform:'translateY(-50%)', fontSize:16, color:'var(--text-muted)' }}>$</span>
                <input
                  type="number"
                  style={{ width:'100%', background:'var(--bg)', border:'1.5px solid var(--border)', borderRadius:12, padding:'14px 16px 14px 30px', fontSize:16, color:'var(--text)', outline:'none' }}
                  placeholder="e.g. 3,500"
                  value={data.income}
                  onChange={e => setData(d => ({...d, income: e.target.value}))}
                  autoFocus
                />
              </div>
              <p style={{ fontSize:12, color:'var(--text-muted)', marginTop:10 }}>Used only to personalise missions. Never shared or sold.</p>
            </div>
          )}

          {step === 2 && (
            <div>
              <div style={{ fontSize:22, fontWeight:700, marginBottom:6, letterSpacing:'-0.3px' }}>
                Top goal{firstName ? `, ${firstName}` : ''}?
              </div>
              <div style={{ fontSize:14, color:'var(--text-muted)', marginBottom:22, lineHeight:1.5 }}>We'll suggest the best first mission.</div>
              {goals.map(g => (
                <div
                  key={g.id}
                  onClick={() => setData(d => ({...d, goal: g.id}))}
                  style={{
                    display:'flex', alignItems:'center', gap:14,
                    background: data.goal === g.id ? 'var(--purple-light)' : 'var(--white)',
                    border: `1.5px solid ${data.goal === g.id ? 'var(--purple)' : 'var(--border)'}`,
                    borderRadius:13, padding:'15px 16px', marginBottom:10, cursor:'pointer',
                    transition:'border-color 0.2s, background 0.2s'
                  }}
                >
                  <div style={{ width:42, height:42, background: data.goal === g.id ? 'var(--purple)' : 'var(--purple-light)', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center', fontSize:19, flexShrink:0, transition:'background 0.2s' }}>{g.icon}</div>
                  <div>
                    <div style={{ fontSize:14, fontWeight:600 }}>{g.label}</div>
                    <div style={{ fontSize:12, color:'var(--text-muted)', marginTop:2 }}>{g.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div style={{ marginTop:'auto', paddingTop:24 }}>
            <Btn onClick={next} disabled={!valid()}>
              {step < 2 ? 'Continue →' : 'See my missions →'}
            </Btn>
          </div>
        </div>
      </Screen>
    </Shell>
  )
}

// ─── Screen: Mission Select ───────────────────────────────────────────────────
function MissionSelect({ user, onSelect, onBack }) {
  const firstName = user.name.trim().split(' ')[0]

  return (
    <Shell>
      <Screen>
        <Header onBack={onBack} />
        <div style={{ padding:'0 22px 28px', flex:1, display:'flex', flexDirection:'column' }}>
          <div style={{ fontSize:22, fontWeight:700, marginBottom:5, letterSpacing:'-0.3px' }}>
            Choose your mission{firstName ? `, ${firstName}` : ''}.
          </div>
          <div style={{ fontSize:14, color:'var(--text-muted)', marginBottom:22, lineHeight:1.55 }}>
            Complete missions to earn real cash. Start with one — you can stack more later.
          </div>

          {MISSIONS.map(m => (
            <div
              key={m.id}
              onClick={() => onSelect(m)}
              style={{ background:'var(--white)', border:'1.5px solid var(--border)', borderRadius:16, padding:'18px 18px', marginBottom:12, cursor:'pointer', transition:'border-color 0.2s, box-shadow 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--purple-mid)'; e.currentTarget.style.boxShadow = '0 2px 14px rgba(83,74,183,0.1)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:8 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                  <div style={{ fontSize:24 }}>{m.emoji}</div>
                  <div>
                    <div style={{ fontSize:16, fontWeight:600 }}>{m.title}</div>
                    <div style={{ fontSize:13, color:'var(--text-muted)', marginTop:1 }}>{m.subtitle}</div>
                  </div>
                </div>
                <div style={{ background:'var(--amber-light)', color:'var(--amber)', fontSize:12, fontWeight:600, padding:'4px 10px', borderRadius:99, whiteSpace:'nowrap', flexShrink:0 }}>
                  +${m.reward} cash
                </div>
              </div>
              <div style={{ fontSize:13, color:'var(--text-muted)', lineHeight:1.55, marginBottom:14 }}>{m.description}</div>
              <div style={{ display:'flex', gap:8, paddingTop:12, borderTop:'1px solid var(--border)' }}>
                {[`${m.days} days`, m.category, `${m.milestones.length} milestones`].map((tag, i) => (
                  <span key={i} style={{ background:'var(--purple-light)', color:'var(--purple)', fontSize:11, fontWeight:500, padding:'3px 10px', borderRadius:99 }}>{tag}</span>
                ))}
              </div>
            </div>
          ))}

          <div style={{ background:'var(--bg)', borderRadius:12, padding:'13px 16px', marginTop:4 }}>
            <div style={{ fontSize:12, color:'var(--text-muted)', lineHeight:1.6 }}>
              <strong style={{ color:'var(--purple)', fontWeight:600 }}>How rewards work — </strong>
              Hit a milestone, earn real cash deposited to your bank account. Our referral model means one partner signup funds rewards for multiple users.
            </div>
          </div>
        </div>
      </Screen>
    </Shell>
  )
}

// ─── Screen: Dashboard ────────────────────────────────────────────────────────
function Dashboard({ user, mission, onReward, onBack }) {
  const [saved, setSaved] = useState(0)
  const [input, setInput] = useState('')
  const [logs, setLogs] = useState([])

  const pct = Math.min((saved / mission.goal) * 100, 100)
  const needed = Math.max(mission.goal - saved, 0)
  const weeklyNeeded = (needed / mission.days * 7).toFixed(0)
  const firstName = user.name.trim().split(' ')[0] || 'you'
  const isEmergency = mission.id === 'emergency_fund'
  const unit = isEmergency ? '$' : 'pts'

  const milestoneStatus = (i) => {
    const thresh = mission.milestones[i].amount
    if (saved >= thresh) return 'done'
    const prevThresh = i > 0 ? mission.milestones[i-1].amount : 0
    if (saved >= prevThresh) return 'active'
    return 'pending'
  }

  const prevCheckpointIdx = (amount) => {
    for (let i = mission.milestones.length - 1; i >= 0; i--) {
      if (amount >= mission.milestones[i].amount) return i
    }
    return -1
  }

  const logDeposit = () => {
    const amt = parseFloat(input)
    if (!amt || amt <= 0) return
    const prev = prevCheckpointIdx(saved)
    const next = saved + amt
    const newIdx = prevCheckpointIdx(next)
    setSaved(next)
    setLogs(l => [{ amt, time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) }, ...l])
    setInput('')
    if (newIdx > prev && newIdx >= 0) {
      setTimeout(() => onReward(mission.milestones[newIdx]), 350)
    }
  }

  return (
    <Shell>
      <Screen>
        {/* Purple dashboard header */}
        <div style={{ background:'var(--purple)', padding:'18px 22px 24px' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
            <button onClick={onBack} style={{ background:'none', border:'none', color:'rgba(255,255,255,0.55)', fontSize:13, padding:0 }}>← missions</button>
            <Logo light />
          </div>
          <div style={{ fontSize:12, textTransform:'uppercase', letterSpacing:'1.5px', color:'rgba(255,255,255,0.5)', marginBottom:4 }}>{mission.title}</div>
          <div style={{ fontSize:44, fontWeight:700, color:'#fff', lineHeight:1, marginBottom:4 }}>
            {isEmergency ? '$' : ''}{Math.round(saved)}<span style={{ fontSize:22, fontWeight:400, color:'rgba(255,255,255,0.45)' }}>/{mission.goal}</span>
          </div>
          <div style={{ fontSize:13, color:'rgba(255,255,255,0.65)', marginBottom:14 }}>
            Earn ${mission.reward} cash · {mission.days} days
          </div>
          <ProgressBar pct={pct} color="var(--teal-mid)" height={8} />
          <div style={{ display:'flex', justifyContent:'space-between', marginTop:6, fontSize:11, color:'rgba(255,255,255,0.45)' }}>
            <span>{Math.round(pct)}% complete</span>
            <span>{unit}{Math.round(needed)} to go</span>
          </div>
        </div>

        <div style={{ padding:'20px 22px 28px', flex:1, display:'flex', flexDirection:'column', overflowY:'auto' }}>
          <StatStrip stats={[
            { val: isEmergency ? `$${Math.round(saved)}` : `+${Math.round(saved)}`, lbl:'progress' },
            { val: mission.days, lbl:'days left' },
            { val: isEmergency ? `$${weeklyNeeded}` : `${Math.ceil(needed/mission.days*7)}`, lbl:'/ week' },
          ]} />

          {/* Log deposit */}
          <div style={{ marginBottom:6, fontSize:14, fontWeight:600 }}>Log a {isEmergency ? 'deposit' : 'score update'}</div>
          <div style={{ display:'flex', gap:10, marginBottom:22 }}>
            <div style={{ position:'relative', flex:1 }}>
              {isEmergency && <span style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', fontSize:15, color:'var(--text-muted)' }}>$</span>}
              <input
                type="number"
                style={{ width:'100%', background:'var(--bg)', border:'1.5px solid var(--border)', borderRadius:12, padding: isEmergency ? '13px 14px 13px 28px' : '13px 14px', fontSize:15, color:'var(--text)', outline:'none' }}
                placeholder={isEmergency ? 'Amount saved' : 'Points gained'}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && logDeposit()}
              />
            </div>
            <Btn onClick={logDeposit} style={{ width:'auto', padding:'13px 18px', fontSize:14 }}>Log it</Btn>
          </div>

          {/* Milestones */}
          <div style={{ fontSize:14, fontWeight:600, marginBottom:14 }}>Milestones</div>
          {mission.milestones.map((m, i) => {
            const status = milestoneStatus(i)
            return (
              <div key={i} style={{ display:'flex', alignItems:'center', gap:13, marginBottom:12 }}>
                <div style={{
                  width:30, height:30, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:13, fontWeight:600, flexShrink:0,
                  background: status === 'done' ? 'var(--teal-mid)' : status === 'active' ? 'var(--purple)' : 'var(--border)',
                  color: status === 'pending' ? 'var(--text-muted)' : '#fff',
                  animation: status === 'active' ? 'pulse 2s ease infinite' : 'none',
                }}>
                  {status === 'done' ? '✓' : i + 1}
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:500, color: status === 'pending' ? 'var(--text-muted)' : 'var(--text)' }}>{m.label}</div>
                  <div style={{ fontSize:12, color:'var(--text-muted)' }}>Earn ${m.reward} cash</div>
                </div>
                <div style={{ fontSize:13, color:'var(--text-muted)' }}>{isEmergency ? '$' : '+'}{m.amount}</div>
              </div>
            )
          })}

          {/* Recent logs */}
          {logs.length > 0 && (
            <div style={{ marginTop:4 }}>
              <div style={{ fontSize:13, fontWeight:600, color:'var(--text-muted)', marginBottom:10, textTransform:'uppercase', letterSpacing:'0.8px' }}>Recent activity</div>
              {logs.slice(0,3).map((l, i) => (
                <div key={i} style={{ display:'flex', justifyContent:'space-between', fontSize:13, color:'var(--text-muted)', marginBottom:6 }}>
                  <span>Deposit logged</span>
                  <span style={{ color:'var(--teal-mid)', fontWeight:500 }}>+{isEmergency ? '$' : ''}{l.amt} · {l.time}</span>
                </div>
              ))}
            </div>
          )}

          {/* Demo shortcut */}
          <div style={{ marginTop:'auto', paddingTop:20 }}>
            <Btn variant="outline" onClick={() => {
              const thresh = mission.milestones[0].amount
              if (saved < thresh) {
                const prev = prevCheckpointIdx(saved)
                setSaved(thresh)
                const newIdx = prevCheckpointIdx(thresh)
                if (newIdx > prev) setTimeout(() => onReward(mission.milestones[newIdx]), 350)
              }
            }}>
              Demo: jump to first checkpoint →
            </Btn>
            <p style={{ fontSize:11, color:'var(--text-muted)', textAlign:'center', marginTop:8 }}>
              This button fast-forwards for demos only
            </p>
          </div>
        </div>
      </Screen>
    </Shell>
  )
}

// ─── Screen: Reward ───────────────────────────────────────────────────────────
function Reward({ milestone, mission, user, onContinue }) {
  const firstName = user.name.trim().split(' ')[0] || ''
  return (
    <Shell style={{ background:'var(--purple)' }}>
      <div style={{
        flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
        padding:'40px 28px', textAlign:'center', position:'relative',
        animation:'fadeIn 0.35s ease forwards'
      }}>
        <Confetti />
        <div style={{ position:'relative', zIndex:1, width:'100%', display:'flex', flexDirection:'column', alignItems:'center' }}>
          <div style={{
            width:80, height:80, background:'rgba(255,255,255,0.15)', borderRadius:'50%',
            display:'flex', alignItems:'center', justifyContent:'center', fontSize:36,
            marginBottom:24, animation:'checkBounce 0.45s ease 0.15s both'
          }}>✓</div>

          <div style={{ fontSize:12, letterSpacing:'2px', textTransform:'uppercase', color:'rgba(255,255,255,0.55)', marginBottom:6 }}>
            Checkpoint unlocked{firstName ? ` · ${firstName}` : ''}
          </div>
          <div style={{ fontSize:62, fontWeight:700, color:'#fff', lineHeight:1, marginBottom:6 }}>
            ${milestone.reward}
          </div>
          <div style={{ fontSize:15, color:'rgba(255,255,255,0.65)', marginBottom:32, fontWeight:300 }}>
            cash reward earned
          </div>

          <div style={{ background:'rgba(255,255,255,0.12)', borderRadius:14, padding:'16px 20px', marginBottom:16, width:'100%', maxWidth:300 }}>
            <div style={{ fontSize:13, color:'rgba(255,255,255,0.6)', marginBottom:4 }}>Milestone reached</div>
            <div style={{ fontSize:16, fontWeight:600, color:'#fff' }}>{milestone.label}</div>
          </div>

          <div style={{ background:'rgba(255,255,255,0.08)', borderRadius:12, padding:'13px 18px', marginBottom:32, width:'100%', maxWidth:300 }}>
            <div style={{ fontSize:11, color:'rgba(255,255,255,0.45)', marginBottom:4, textTransform:'uppercase', letterSpacing:'1px' }}>This is real money</div>
            <div style={{ fontSize:13, color:'rgba(255,255,255,0.75)', lineHeight:1.55 }}>
              GRIT deposits cash rewards directly to your linked bank account. Your ${milestone.reward} will arrive within 24 hours.
            </div>
          </div>

          <div style={{ width:'100%', maxWidth:320 }}>
            <Btn variant="white" onClick={onContinue}>Keep building wealth →</Btn>
          </div>
        </div>
      </div>
    </Shell>
  )
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen]       = useState('landing')
  const [user, setUser]           = useState({ name:'', income:'', goal:'emergency_fund' })
  const [mission, setMission]     = useState(null)
  const [milestone, setMilestone] = useState(null)

  return (
    <>
      {screen === 'landing'   && <Landing     onStart={() => setScreen('onboarding')} />}
      {screen === 'onboarding'&& <Onboarding  onComplete={d => { setUser(d); setScreen('missions') }} onBack={() => setScreen('landing')} />}
      {screen === 'missions'  && <MissionSelect user={user} onSelect={m => { setMission(m); setScreen('dashboard') }} onBack={() => setScreen('onboarding')} />}
      {screen === 'dashboard' && <Dashboard   user={user} mission={mission} onReward={m => { setMilestone(m); setScreen('reward') }} onBack={() => setScreen('missions')} />}
      {screen === 'reward'    && <Reward      milestone={milestone} mission={mission} user={user} onContinue={() => setScreen('dashboard')} />}
    </>
  )
}
