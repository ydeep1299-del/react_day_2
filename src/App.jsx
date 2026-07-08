import React, { useState } from 'react'
import './App.css'
import Home from './Home'
import Toggle from './Toggle'
import InputExample from './InputExample'
import ShowHide from './ShowHide'
import MultiForm from './MultiForm'
import Counter from './Counter'

const Module = ({ index, title, subtitle, children }) => (
  <article className="panel module">
    <div className="module-head">
      <span className="module-index">{index}</span>
      <div>
        <h3 className="module-title">{title}</h3>
        <p className="module-kicker">{subtitle}</p>
      </div>
    </div>
    <div className="module-body">{children}</div>
  </article>
)

const App = () => {
  const [count, setCount] = useState(0)

  const handleIncrement = () => setCount((prev) => prev + 1)
  const handleDecrement = () => setCount((prev) => prev - 1)
  const handleReset = () => setCount(0)

  return (
    <div className="dashboard-shell">
      <header className="topbar">
        <div>
          <span className="brand-badge">React · Day 02</span>
          <h1>Statecraft Studio</h1>
          <p>
            A refreshed workspace for exploring hooks, forms, toggles, and live UI state.
          </p>
        </div>
        <div className="topbar-actions">
          <div className="status-pill">
            <span className="status-dot" /> Live preview
          </div>
          <button>View source</button>
        </div>
      </header>

      <main className="main-layout">
        <section className="hero-card">
          <div className="hero-copy">
            <span className="eyebrow">Interactive playground</span>
            <h2>Elegant controls, calm motion, and clear feedback.</h2>
            <p>
              Each demo behaves like a polished interface block, giving your state changes a more intentional feel.
            </p>
            <div className="hero-actions">
              <button onClick={handleIncrement}>+ Add one</button>
              <button className="ghost-btn" onClick={handleReset}>Reset</button>
            </div>
          </div>

          <div className="hero-metrics">
            <div className="metric-card metric-main">
              <span className="metric-label">Live counter</span>
              <strong>{count}</strong>
              <span className="metric-caption">{count === 0 ? 'Ready to begin' : 'State is active'}</span>
            </div>
            <div className="metric-card">
              <span className="metric-label">Quick actions</span>
              <div className="mini-controls">
                <button className="ghost-btn" onClick={handleDecrement}>−</button>
                <button onClick={handleIncrement}>+</button>
              </div>
            </div>
          </div>
        </section>

        <section className="insight-strip">
          <div className="insight-card">
            <span>01</span>
            <h3>Focused demos</h3>
            <p>Every module stays compact and readable.</p>
          </div>
          <div className="insight-card">
            <span>02</span>
            <h3>Smoother transitions</h3>
            <p>Motion feels lighter and more deliberate.</p>
          </div>
          <div className="insight-card">
            <span>03</span>
            <h3>Cleaner hierarchy</h3>
            <p>Visual hierarchy guides the eye naturally.</p>
          </div>
        </section>

        <section className="module-grid">
          <Module index="01" title="Home" subtitle="Welcome block">
            <Home />
          </Module>
          <Module index="02" title="Counter" subtitle="Number state">
            <Counter />
          </Module>
          <Module index="03" title="Toggle Switch" subtitle="Boolean interaction">
            <Toggle />
          </Module>
          <Module index="04" title="Live Input" subtitle="Text feedback">
            <InputExample />
          </Module>
          <Module index="05" title="Show / Hide" subtitle="Conditional rendering">
            <ShowHide />
          </Module>
          <Module index="06" title="Multi Field Form" subtitle="Structured data">
            <MultiForm />
          </Module>
        </section>
      </main>
    </div>
  )
}

export default App
