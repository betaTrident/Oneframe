import { useState } from 'react';
import type { ReactNode } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { CameraProbe } from './features/media/CameraProbe';

type Route = '/' | '/studios' | '/room' | '/camera' | '/capture' | '/edit' | '/result' | '/privacy';

const routes: Route[] = ['/', '/studios', '/room', '/camera', '/capture', '/edit', '/result', '/privacy'];

function routeFromPath(path: string): Route {
  return routes.includes(path as Route) ? (path as Route) : '/';
}

function Brand() {
  return <Link className="brand" to="/" aria-label="OneFrame home"><span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span><span>oneframe</span></Link>;
}

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

function Header({ route }: { route: Route }) {
  return <header className="site-header">
    <Brand />
    <nav className="main-nav" aria-label="Main navigation">
      <Link className={route === '/studios' ? 'active' : ''} to="/studios">The studio</Link>
      <Link className={route === '/privacy' ? 'active' : ''} to="/privacy">Privacy</Link>
    </nav>
    <Link className="header-cta" to="/studios">Explore preview <Arrow /></Link>
  </header>;
}

function Footer() {
  return <footer className="site-footer"><span>OneFrame <span className="footer-dot">·</span> Made for being together</span><span>Preview · in development</span></footer>;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span className="eyebrow-line" />{children}</p>;
}

function Home() {
  return <>
    <main>
      <section className="hero page-wrap">
        <div className="hero-copy">
          <Eyebrow>THE DISTANCE CAN WAIT</Eyebrow>
          <h1>A little closer,<br /><em>this Christmas.</em></h1>
          <p className="hero-lede">Bring the people you love into one photograph, wherever this season finds them.</p>
          <div className="hero-actions"><Link className="button button-dark" to="/studios">Explore the preview <Arrow /></Link><a className="text-link" href="#how-it-works">See how it works <span aria-hidden="true">↓</span></a></div>
          <div className="hero-note"><span className="note-spark" aria-hidden="true">✳</span><span>A design preview of<br />one shared portrait.</span></div>
        </div>
        <div className="hero-visual">
          <img src="/studios/home-for-christmas.webp" alt="A warm Christmas room prepared as the setting for a family portrait" />
          <span className="photo-label"><span className="label-dot" /> HOME FOR CHRISTMAS <span>NO. 01</span></span>
          <div className="photo-caption"><span>One room, many miles.</span><span className="caption-star" aria-hidden="true">✳</span></div>
        </div>
      </section>
      <section className="how-section page-wrap" id="how-it-works">
        <div><Eyebrow>A SIMPLE LITTLE RITUAL</Eyebrow><h2>From far away<br />to <em>right here.</em></h2></div>
        <div className="steps">
          <article><span className="step-number">01</span><h3>Choose a room</h3><p>Pick a Christmas scene that feels like home.</p></article>
          <article><span className="step-number">02</span><h3>Bring your people</h3><p>Invite loved ones to join from wherever they are.</p></article>
          <article><span className="step-number">03</span><h3>Keep the moment</h3><p>Make a portrait together and save it for yourself.</p></article>
        </div>
      </section>
      <section className="privacy-band page-wrap"><span className="privacy-icon" aria-hidden="true">✳</span><p>OneFrame is being designed around the people in the picture—and the people who get to keep it.</p><Link to="/privacy">Privacy intentions <Arrow /></Link></section>
    </main>
  </>;
}

function StudioSelection() {
  const [selected, setSelected] = useState('home-for-christmas');
  return <main className="page-wrap interior-page">
    <Eyebrow>STEP 01 <span className="eyebrow-slash">/</span> YOUR SETTING</Eyebrow>
    <div className="interior-heading"><div><h1 className="interior-title">Choose your <em>scene.</em></h1><p className="interior-lede">A familiar little corner for a not-so-ordinary photograph.</p></div><span className="progress-note">01 <i /> 06</span></div>
    <div className="studio-grid">
      <button type="button" className={`studio-card ${selected === 'home-for-christmas' ? 'selected' : ''}`} aria-pressed={selected === 'home-for-christmas'} onClick={() => setSelected('home-for-christmas')}>
        <span className="studio-image"><img src="/studios/home-for-christmas.webp" alt="" /><span className="studio-check" aria-hidden="true">✓</span></span>
        <span className="studio-meta"><span><strong>Home for Christmas</strong><small>A warm welcome, wherever you are.</small></span><span className="studio-index">01</span></span>
      </button>
      <div className="coming-card"><span className="coming-mark" aria-hidden="true">✳</span><strong>More rooms, in time.</strong><p>This is the first scene. We’ll make space for more moments together.</p><span className="coming-label">ONE SCENE TO BEGIN</span></div>
    </div>
    <div className="bottom-action"><span className="quiet-note">Selected: Home for Christmas</span><Link className="button button-dark" to="/room">Continue <Arrow /></Link></div>
  </main>;
}

function PreviewFrame({ step, title, lede, children }: { step: string; title: ReactNode; lede: string; children?: ReactNode }) {
  const route = routeFromPath(useLocation().pathname);
  const flow: Route[] = ['/studios', '/room', '/camera', '/capture', '/edit', '/result'];
  const index = flow.indexOf(route);
  return <main className="page-wrap interior-page preview-page"><Eyebrow>{step} <span className="eyebrow-slash">/</span> PREVIEW</Eyebrow><div className="interior-heading"><div><h1 className="interior-title">{title}</h1><p className="interior-lede">{lede}</p></div><span className="preview-pill">STATIC PREVIEW</span></div>{children}{index > 0 && <nav className="preview-flow" aria-label="Portrait preview steps"><Link to={flow[index - 1]}>← Previous preview</Link><span>Preview journey · {String(index + 1).padStart(2, '0')} / {String(flow.length).padStart(2, '0')}</span>{index < flow.length - 1 ? <Link to={flow[index + 1]}>Next preview →</Link> : <Link to="/">Back to home →</Link>}</nav>}</main>;
}

function PreviewCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`preview-card ${className}`} aria-label="Planned screen preview">{children}</section>;
}

function Lobby() {
  return <PreviewFrame step="STEP 02" title={<>Your room, <em>together.</em></>} lede="The invitation lobby is being designed. Here’s the shape of the moment to come.">
    <PreviewCard className="lobby-card"><div className="room-topline"><span className="room-symbol" aria-hidden="true">✳</span><span className="preview-tag">INVITATION ROOM</span><span className="room-dash">—</span></div><h2>A little space<br />for your people.</h2><p className="card-description">A private invitation, a few familiar faces, and a portrait you make together.</p><div className="participant-preview"><span className="person-avatar host-avatar">Y</span><span><strong>You</strong><small>Host · ready when you are</small></span><span className="ready-mark">Host</span></div><div className="participant-preview ghost-person"><span className="person-avatar">+</span><span><strong>Your guests</strong><small>They’ll appear here when invited</small></span></div><div className="wireframe-action">Invite link <span>Preview only</span></div></PreviewCard>
    <p className="preview-footnote">Invites, approvals, and room connections aren’t live yet.</p>
  </PreviewFrame>;
}

function Camera() {
  return <PreviewFrame step="STEP 03" title={<>A moment to <em>get ready.</em></>} lede="Your camera only starts after you choose to turn it on. This local probe checks camera access on this device.">
    <div className="camera-layout"><PreviewCard className="camera-card"><CameraProbe /></PreviewCard><aside className="camera-guide"><span className="guide-number">A FEW THINGS THAT HELP</span><ul><li>Find a little soft light.</li><li>Leave a bit of room above your head.</li><li>Set your device somewhere steady.</li></ul><p className="privacy-small">This probe is local. It does not send or save a photograph.</p></aside></div>
  </PreviewFrame>;
}

function Capture() {
  return <PreviewFrame step="STEP 04" title={<>Everyone in the <em>frame.</em></>} lede="A shared Christmas scene for the moment you’re ready to make together.">
    <div className="capture-preview"><img src="/studios/home-for-christmas.webp" alt="Home for Christmas studio background preview" /><div className="capture-overlay"><span className="preview-tag">HOME FOR CHRISTMAS</span><div className="silhouette-row" aria-label="Wireframe placeholders for portrait participants"><span /><span /><span /></div><span className="capture-caption">Your portrait will take shape here.</span></div></div><p className="preview-footnote">Shared capture and participant images are not connected in this preview.</p>
  </PreviewFrame>;
}

function Editor() {
  return <PreviewFrame step="STEP 05" title={<>Make it <em>yours.</em></>} lede="The portrait editor will give you room to arrange each person and find a natural balance.">
    <div className="editor-shell"><div className="editor-canvas"><img src="/studios/home-for-christmas.webp" alt="Christmas portrait scene shown as an editor preview" /><span className="editor-empty">Your portrait<br />will appear here</span></div><aside className="editor-tools"><span className="preview-tag">PORTRAIT TOOLS</span>{['Position', 'Scale', 'Layer order'].map((item) => <div className="tool-placeholder" key={item}><span>{item}</span><span className="tool-lines" aria-hidden="true"><i /></span></div>)}<span className="disabled-note">Controls appear with a portrait</span></aside></div><p className="preview-footnote">Editing controls and portrait composition are not active yet.</p>
  </PreviewFrame>;
}

function Result() {
  return <PreviewFrame step="STEP 06" title={<>A moment to <em>keep.</em></>} lede="When the portrait is ready, you’ll see it here with a clear way to save your own copy.">
    <PreviewCard className="result-card"><div className="result-image"><img src="/studios/home-for-christmas.webp" alt="Christmas scene placeholder for the finished portrait" /><span className="result-placeholder">A place for<br />your portrait</span></div><div className="result-copy"><span className="preview-tag">YOUR PORTRAIT</span><h2>Something to<br /><em>come back to.</em></h2><p>Finished portraits and downloads will appear here when the studio is ready.</p><span className="wireframe-action disabled">Download portrait <span>Not available in preview</span></span></div></PreviewCard>
  </PreviewFrame>;
}

function Privacy() {
  return <main className="page-wrap interior-page privacy-page"><Eyebrow>A NOTE ABOUT YOUR PHOTOGRAPHS</Eyebrow><h1 className="interior-title">Your photographs<br /><em>stay yours.</em></h1><p className="privacy-intro">OneFrame is being shaped around a simple idea: a shared moment should still belong to the people who made it.</p><div className="privacy-columns"><article><span>01</span><h2>Nothing without your say.</h2><p>Camera access should begin only when you ask. Sharing a portrait with other people should require a clear choice.</p></article><article><span>02</span><h2>Made to be temporary.</h2><p>The product is designed so portraits are handled in your browser and aren’t kept in a OneFrame photo library.</p></article><article><span>03</span><h2>Real limits, clearly said.</h2><p>Once someone receives an image, they may save a copy. A website can’t promise to remove copies from another person’s device.</p></article></div><p className="privacy-disclaimer">These are design intentions for an experience still in development, not a description of a launched service.</p></main>;
}

function AppShell() {
  const route = routeFromPath(useLocation().pathname);
  return <div className="app-shell"><a className="skip-link" href="#main-content">Skip to content</a><Header route={route} /><div id="main-content" tabIndex={-1} key={route}>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/studios" element={<StudioSelection />} />
      <Route path="/room" element={<Lobby />} />
      <Route path="/camera" element={<Camera />} />
      <Route path="/capture" element={<Capture />} />
      <Route path="/edit" element={<Editor />} />
      <Route path="/result" element={<Result />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="*" element={<Home />} />
    </Routes>
  </div><Footer /></div>;
}

export default function App() {
  return <BrowserRouter><AppShell /></BrowserRouter>;
}
