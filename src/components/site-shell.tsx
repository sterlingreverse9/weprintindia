import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
export function Header() {
  const [open,setOpen]=useState(false); const [ready,setReady]=useState(false);
  useEffect(()=>setReady(true),[]);
  return <header className="site-header"><Link to="/" className="wordmark" aria-label="weprintindia home">weprint<span>india</span><i /></Link><nav className="desktop-nav" aria-label="Main navigation"><a href="/#craft">The craft</a><a href="/#how-it-works">How it works</a><Link to="/design">Design studio <ArrowUpRight size={14}/></Link></nav><Link to="/design" className="header-cta">Make it yours <ArrowUpRight size={15}/></Link><button className="menu-button" aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)} disabled={!ready}>{open?<X/>:<Menu/>}</button>{open&&<nav className="mobile-nav" aria-label="Mobile navigation"><a href="/#craft" onClick={()=>setOpen(false)}>The craft</a><a href="/#how-it-works" onClick={()=>setOpen(false)}>How it works</a><Link to="/design" onClick={()=>setOpen(false)}>Design studio ↗</Link></nav>}</header>;
}
export function Footer() {return <footer className="footer"><div className="footer-top"><Link to="/" className="wordmark">weprint<span>india</span><i/></Link><p>Your idea. Your tee. Your statement.</p><span className="made-india"><i/> Designed for India.</span></div><div className="footer-bottom"><span>© {new Date().getFullYear()} weprintindia</span><nav aria-label="Policy navigation"><Link to="/refund">Refund policy</Link><Link to="/shipping">Shipping</Link><Link to="/privacy">Privacy</Link></nav><span className="footer-note">A little ink. A lot of you.</span></div></footer>}
