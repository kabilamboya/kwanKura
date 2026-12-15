import { useState } from 'react'
import './App.css'

const seats = [
  { label: 'President', count: '01', tone: 'coral' },
  { label: 'Women reps', count: '47', tone: 'mint' },
  { label: 'Governors', count: '47', tone: 'sky' },
  { label: 'Senators', count: '47', tone: 'gold' },
  { label: 'Members of parliament', count: '310', tone: 'violet' },
  { label: 'County assembly', count: '1,650', tone: 'blue' },
]

const polls = [
  { name: 'Mombasa Governor', location: 'Mombasa County', lead: 'Abdullahi Hassan', share: 42, delta: '+4.2', color: 'coral' },
  { name: 'Nairobi Women Rep', location: 'Nairobi County', lead: 'Wanjiku Njoroge', share: 38, delta: '+2.8', color: 'mint' },
  { name: 'Kisumu Senator', location: 'Kisumu County', lead: 'Otieno Ouma', share: 51, delta: '+6.1', color: 'sky' },
]

function App() {
  const [activeView, setActiveView] = useState('Overview')
  const [range, setRange] = useState('30 days')

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">K</span><span>Kura<span className="brand-dot">.</span></span></div>
        <div className="campaign-switcher"><span className="eyebrow">CAMPAIGN</span><strong>Kenya 2027</strong><span className="switch-arrow">⌄</span></div>
        <nav className="nav-list" aria-label="Main navigation">
          {['Overview', 'Poll tracker', 'Seat map', 'Market board'].map((item) => (
            <button className={activeView === item ? 'nav-item active' : 'nav-item'} key={item} onClick={() => setActiveView(item)}>
              <span className="nav-icon">{item === 'Overview' ? '◈' : item === 'Poll tracker' ? '↗' : item === 'Seat map' ? '⌘' : '◌'}</span>{item}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-item"><span className="nav-icon">⚙</span>Workspace settings</button>
          <div className="profile"><span className="avatar">AM</span><span><strong>Amina Mwangi</strong><small>Analyst workspace</small></span><span className="more">•••</span></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar"><div className="breadcrumb">CAMPAIGN CONTROL <span>/</span> {activeView.toUpperCase()}</div><div className="top-actions"><button className="icon-button" aria-label="Search">⌕</button><button className="icon-button" aria-label="Notifications">♧<i></i></button><button className="share-button">＋ <span>Invite analyst</span></button></div></header>
        <div className="page-wrap">
          <section className="page-heading"><div><p className="kicker">FRIDAY, 01 AUGUST 2026</p><h1>Good morning, Amina.</h1><p className="subheading">The national picture, at a glance.</p></div><div className="live-pill"><span></span> Live tracking</div></section>

          <section className="stat-grid">
            <article className="stat-card primary"><span className="stat-label">SEATS TRACKED</span><strong>2,102</strong><span className="stat-note"><b>+18</b> since last week</span><div className="mini-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></article>
            <article className="stat-card"><span className="stat-label">POLLING EVENTS</span><strong>186</strong><span className="stat-note"><b>12 new</b> this week</span><div className="stat-icon coral-icon">↗</div></article>
            <article className="stat-card"><span className="stat-label">ACTIVE MARKETS</span><strong>54</strong><span className="stat-note"><b>+9.4%</b> volume today</span><div className="stat-icon mint-icon">◌</div></article>
            <article className="stat-card"><span className="stat-label">DATA CONFIDENCE</span><strong>78<span className="small-percent">%</span></strong><span className="stat-note"><b>High</b> national coverage</span><div className="confidence-ring"><span>78</span></div></article>
          </section>

          <section className="content-grid">
            <article className="panel pulse-panel"><div className="panel-header"><div><span className="section-label">NATIONAL SIGNAL</span><h2>Momentum pulse</h2></div><div className="segmented">{['7 days', '30 days', '90 days'].map((item) => <button className={range === item ? 'selected' : ''} key={item} onClick={() => setRange(item)}>{item}</button>)}</div></div><div className="chart-summary"><strong>+6.4%</strong><span>weighted movement <em>↑</em></span></div><div className="chart"><div className="chart-y"><span>+10</span><span>+5</span><span>0</span><span>-5</span></div><div className="chart-area"><div className="grid-line one"></div><div className="grid-line two"></div><div className="grid-line three"></div><div className="grid-line four"></div><svg viewBox="0 0 690 190" preserveAspectRatio="none" role="img" aria-label={`National momentum over ${range}`}><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#e66d59" stopOpacity=".24"/><stop offset="1" stopColor="#e66d59" stopOpacity="0"/></linearGradient></defs><path d="M0 144 C38 132 48 136 70 124 S112 134 135 111 S173 113 198 122 S235 96 264 102 S303 82 332 95 S372 75 400 84 S440 90 464 65 S500 79 528 53 S559 60 585 38 S622 54 650 24 S675 26 690 10 L690 190 L0 190 Z" fill="url(#fill)"/><path d="M0 144 C38 132 48 136 70 124 S112 134 135 111 S173 113 198 122 S235 96 264 102 S303 82 332 95 S372 75 400 84 S440 90 464 65 S500 79 528 53 S559 60 585 38 S622 54 650 24 S675 26 690 10" fill="none" stroke="#e66d59" strokeWidth="3" strokeLinecap="round"/></svg><div className="chart-x"><span>01 Jul</span><span>08 Jul</span><span>15 Jul</span><span>22 Jul</span><span>01 Aug</span></div></div></div></article>
            <article className="panel watch-panel"><div className="panel-header"><div><span className="section-label">ON YOUR RADAR</span><h2>Watchlist</h2></div><button className="text-button">View all ↗</button></div><div className="watch-list">{polls.map((poll) => <div className="watch-row" key={poll.name}><div className={`watch-avatar ${poll.color}`}>{poll.name.charAt(0)}</div><div className="watch-copy"><strong>{poll.name}</strong><span>{poll.location}</span></div><div className="watch-value"><strong>{poll.share}%</strong><span className="up">{poll.delta}%</span></div></div>)}</div><button className="add-watch">＋ Add constituency to watchlist</button></article>
          </section>

          <section className="lower-grid"><article className="panel seat-panel"><div className="panel-header"><div><span className="section-label">COVERAGE</span><h2>Seat inventory</h2></div><button className="text-button">Open seat map ↗</button></div><div className="seat-grid">{seats.map((seat) => <div className="seat-row" key={seat.label}><span className={`seat-dot ${seat.tone}`}></span><span className="seat-label">{seat.label}</span><strong>{seat.count}</strong><div className="seat-progress"><i className={seat.tone} style={{ width: seat.label === 'County assembly' ? '92%' : seat.label === 'Members of parliament' ? '74%' : '100%' }}></i></div></div>)}</div></article><article className="panel market-panel"><div className="panel-header"><div><span className="section-label">MARKET BOARD</span><h2>Most traded</h2></div><span className="market-live">● Live</span></div><div className="market-row"><div><strong>2027 Presidential winner</strong><span>National market · 21,438 trades</span></div><strong className="market-price">38<span>¢</span></strong></div><div className="market-row"><div><strong>Nairobi Governor</strong><span>Nairobi County · 8,912 trades</span></div><strong className="market-price">62<span>¢</span></strong></div><div className="market-row"><div><strong>Ruto / Odinga runoff</strong><span>National market · 5,220 trades</span></div><strong className="market-price">44<span>¢</span></strong></div><button className="market-button">Explore market board</button></article></section>
          <footer><span><b>●</b> Data refreshed 4 min ago</span><span>Built for informed participation · 2027 General Election</span></footer>
        </div>
      </main>
    </div>
  )
}

export default App
