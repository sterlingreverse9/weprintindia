import { createFileRoute,Link } from '@tanstack/react-router';
import { LockKeyhole, ArrowUpRight } from 'lucide-react';
import { pageHead } from '../lib/seo';
export const Route=createFileRoute('/admin')({component:Admin,head:()=>({...pageHead('Admin','Private order management for weprintindia.'),meta:[...pageHead('Admin','Private order management for weprintindia.').meta,{name:'robots',content:'noindex,nofollow'}]})});
function Admin(){return <main className="admin-page"><LockKeyhole size={30}/><span className="eyebrow">AUTHORISED ACCESS ONLY</span><h1>THE PRINT DESK.</h1><p>Admin sign-in and private order management are not connected yet.</p><div className="admin-note">No real orders or design files are stored in this preview. When connected, only an authenticated admin will be able to view orders and download designs.</div><Link to="/design" className="button-primary">Explore the design studio <ArrowUpRight size={17}/></Link></main>}
