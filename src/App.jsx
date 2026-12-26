import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const initial = { value:'0', left:null, op:'', fresh:true }
const keys = ['AC','±','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','⌫','=']
function format(n) {
  return Number.isFinite(n) ? String(Number(n.toPrecision(12))) : 'Error'
}
function press(state, k) {
  const {value:v,left:a,op,fresh} = state
  if (k === 'AC') return initial
  if ('0123456789.'.includes(k)) {
    let s = fresh ? '0' : v
    if (k === '.') s = s.includes('.') ? s : s+'.'
    else s = s === '0' ? k : s === '-0' ? '-'+k : s+k
    return s.length > 13 ? state : {...state,value:s,fresh:false}
  }
  if (v === 'Error') return initial
  if (k === '⌫') {
    if (fresh) return op ? state : initial
    const s = v.slice(0,-1)
    return {...state,value:!s || s==='-' ? '0' : s}
  }
  if (k === '±') {
    const s = fresh && op ? '0' : v
    return {...state,value:s.startsWith('-') ? s.slice(1) : '-'+s, fresh:s.includes('e')}
  }
  const b = Number(v)
  if (k === '%') {
    if (fresh && op) return state
    const x = op==='+' || op==='−' ? a*(b/100) : b/100
    return {...state,value:format(x),fresh:!op}
  }
  if (k==='=' && (!op || fresh)) return state
  let n = b
  if (op && !fresh) {
    if (op==='+') n=a+b
    if (op==='−') n=a-b
    if (op==='×') n=a*b
    if (op==='÷') n=a/b
  }
  const value = format(n)
  if (value==='Error' || k==='=') return {...initial,value}
  return {value,left:Number(value),op:k,fresh:true}
}

function Calculator() {
  const [s,set] = useState(initial)
  return (
    <div className="phoneCalc" role="group" aria-label="Calculator">
      <style>{`
        .phoneCalc{width:min(390px,92vw,100%);box-sizing:border-box;margin:20px auto;padding:clamp(14px,4vw,22px);background:#141622;color:#fff;border-radius:32px;box-shadow:0 18px 48px #10102233;font-family:system-ui;letter-spacing:0}
        .phoneCalc header{display:flex;justify-content:space-between;color:#c7c3ff;font-size:16px;line-height:24px}
        .phoneCalc output{display:block;text-align:right;padding:18px 0 24px;line-height:1.2;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
        .phoneCalc .pad{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
        .phoneCalc .pad button{border:0;margin:0;padding:0;min-width:0;height:clamp(56px,17vw,76px);border-radius:22px;background:#2c3041;color:white;font:500 27px system-ui;cursor:pointer;touch-action:manipulation}
        .phoneCalc .pad button:nth-child(-n+3){background:#42475d}
        .phoneCalc .pad button:nth-child(4n){background:#c4b5fd;color:#211941}
        .phoneCalc .pad button:last-child{background:#67e8cf;color:#102c28}
        .phoneCalc .pad button:active{transform:scale(.94)}
        .phoneCalc .pad button:hover{filter:brightness(1.18)}
      `}</style>
      <header>My Calculator <span>{s.op && s.left+' '+s.op}</span></header>
      <output aria-live="polite" style={{fontSize:s.value.length>9?'clamp(20px,5vw,31px)':s.value.length>6?'clamp(30px,8vw,48px)':'clamp(46px,13vw,68px)'}}>{s.value}</output>
      <div className="pad">
        {keys.map(k=><button type="button" key={k} aria-label={k==='⌫'?'Delete digit':k} onClick={()=>set(old=>press(old,k))}>{k}</button>)}
      </div>
    </div>
  )
}

export default function App() {
  const [count,setCount] = useState(0)
  return (
    <>
      <section id="center" style={{height:'auto',flexShrink:0}}>
        <Calculator />
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Welcome to My React Project</h1>
          <h2>My Learning Journey</h2>
          <p>I am learning React, GitHub and frontend deployment.</p>
          <p>My website is successfully deployed on Vercel.</p>
        </div>
        <button type="button" className="counter" onClick={()=>document.getElementById('next-steps').scrollIntoView({behavior:'smooth'})}>Explore More</button>
        <button type="button" className="counter" onClick={()=>setCount(count+1)}>Count is {count}</button>
      </section>
      <div className="ticks"></div>
      <section id="next-steps">
        <div id="docs">
          <h2>My Skills</h2>
          <ul><li>HTML</li><li>CSS</li><li>React</li><li>Git and GitHub</li><li>Vercel Deployment</li></ul>
        </div>
        <div id="social">
          <h2>Learning Resources</h2>
          <ul>
            <li><a href="https://vite.dev/" target="_blank" rel="noreferrer">Explore Vite</a></li>
            <li><a href="https://react.dev/" target="_blank" rel="noreferrer">Learn React</a></li>
            <li><a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a></li>
          </ul>
        </div>
      </section>
      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}
