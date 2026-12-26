import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
function Calculator() {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [result, setResult] = useState(0)

  return (
    <div>
      <h2>My Calculator</h2>

      <input type="number" value={a}
        onChange={e => setA(e.target.value)}
        placeholder="First number" />

      <input type="number" value={b}
        onChange={e => setB(e.target.value)}
        placeholder="Second number" />

      <button onClick={() => setResult(Number(a) + Number(b))}>+</button>
      <button onClick={() => setResult(Number(a) - Number(b))}>-</button>
      <button onClick={() => setResult(Number(a) * Number(b))}>×</button>
      <button onClick={() => setResult(Number(b) === 0 ? 'Error' : Number(a) / Number(b))}>÷</button>

      <h3>Result: {result}</h3>
    </div>
  )
}




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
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

        <button
          type="button"
          className="counter"
          onClick={() => document.getElementById('next-steps').scrollIntoView({ behavior: 'smooth' })}
        >
          Explore More
        </button>

        <button
          type="button"
          className="counter"
          onClick={() => setCount(count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <h2>My Skills</h2>
          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>React</li>
            <li>Git and GitHub</li>
            <li>Vercel Deployment</li>
          </ul>
        </div>

        <div id="social">
          <h2>Learning Resources</h2>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank" rel="noreferrer">
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank" rel="noreferrer">
                Learn React
              </a>
            </li>
            <li>
              <a href="https://github.com/" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
