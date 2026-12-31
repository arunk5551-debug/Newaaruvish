import { useMemo, useState } from 'react'
import {
  LayoutDashboard, Inbox, FileText, ShoppingBag, CreditCard, Truck, Package,
  GraduationCap, Users, Sprout, Image, BarChart3, Settings, Search, RefreshCw,
  Download, ArrowLeft, ShieldCheck, Plus, CheckCircle2, Clock3, IndianRupee,
  Menu, X, ExternalLink, Save, CircleAlert
} from 'lucide-react'
import './admin.css'

type RequestRecord = {
  reference?: string; initiativeId?: string; initiativeName?: string; item?: string;
  pack?: string; quantity?: string | number; unit?: string; name?: string;
  phone?: string; email?: string; place?: string; note?: string; mode?: string;
  customerType?: string; status?: string; createdAt?: string
}
type Product = { id:number; name:string; initiative:string; price:string; availability:string; active:boolean }
const REQUEST_KEY = 'aaruvish_phase03_requests'
const PRODUCT_KEY = 'aaruvish_admin_products'
const nav = [
  ['dashboard','Dashboard',LayoutDashboard],['enquiries','Enquiries',Inbox],['quotations','Quotations',FileText],
  ['orders','Orders',ShoppingBag],['payments','Payments',CreditCard],['courier','Courier & Delivery',Truck],
  ['products','Product Management',Package],['programmes','Programme Management',GraduationCap],
  ['registrations','Registrations',Users],['initiatives','Initiative Management',Sprout],
  ['content','Website Content',Image],['reports','Reports',BarChart3],['settings','Settings',Settings]
] as const
const initiatives = ['Soil to Soul','Mushroom Mantra','Harvest to Heritage','Wisdom to Wings','Earth to Essence']
const statuses = ['new','quotation_requested','quotation_sent','quotation_approved','payment_pending','paid','processing','packed','dispatched','out_for_delivery','completed','closed']
const statusLabel:Record<string,string> = {
 new:'New',quotation_requested:'Quotation requested',quotation_sent:'Quotation sent',
 quotation_approved:'Quotation approved',payment_pending:'Payment pending',paid:'Paid',
 processing:'Processing',packed:'Packed',dispatched:'Dispatched',out_for_delivery:'Out for delivery',
 completed:'Delivered',closed:'Closed'
}
const starterProducts:Product[] = [
 {id:1,name:'Jav Rasayan',initiative:'Soil to Soul',price:'Admin to confirm',availability:'To confirm',active:true},
 {id:2,name:'Fresh Button Mushroom',initiative:'Mushroom Mantra',price:'Admin to confirm',availability:'To confirm',active:true},
 {id:3,name:'Green Chilli Powder',initiative:'Harvest to Heritage',price:'Admin to confirm',availability:'To confirm',active:true},
 {id:4,name:'ICAR UG Entrance Preparation',initiative:'Wisdom to Wings',price:'₹2,000/month',availability:'Admission subject to seats',active:true},
 {id:5,name:'Panchratan Atta',initiative:'Earth to Essence',price:'Admin to confirm',availability:'To confirm',active:true}
]
const readRequests=():RequestRecord[]=>{try{return JSON.parse(localStorage.getItem(REQUEST_KEY)||'[]')}catch{return []}}
export function AdminDashboard({hindi,onBack}:{hindi:boolean;onBack:()=>void}) {
 const [section,setSection]=useState('dashboard')
 const [rows,setRows]=useState<RequestRecord[]>(readRequests)
 const [query,setQuery]=useState('')
 const [initiative,setInitiative]=useState('All initiatives')
 const [notice,setNotice]=useState('')
 const [products,setProducts]=useState<Product[]>(()=>{try{return JSON.parse(localStorage.getItem(PRODUCT_KEY)||'null')||starterProducts}catch{return starterProducts}})
 const [showProduct,setShowProduct]=useState(false)
 const [productName,setProductName]=useState('')
 const [productInitiative,setProductInitiative]=useState(initiatives[0])
 const [productPrice,setProductPrice]=useState('Admin to confirm')
 const [productAvailability,setProductAvailability]=useState('To confirm')
 const [mobileNav,setMobileNav]=useState(false)
 const refresh=()=>{setRows(readRequests());setNotice('Local enquiry list refreshed.')}
 const updateStatus=(index:number,status:string)=>{const next=[...rows];next[index]={...next[index],status};setRows(next);localStorage.setItem(REQUEST_KEY,JSON.stringify(next));setNotice('Status updated in this browser. Database sync is not configured yet.')}
 const exportCsv=()=>{const head=['Reference','Initiative','Item','Customer','Phone','Email','Quantity','Address','Mode','Status','Created'];const data=rows.map(r=>[r.reference,r.initiativeName,r.item,r.name,r.phone,r.email,`${r.quantity||''} ${r.unit||''}`,r.place,r.mode,r.status,r.createdAt]);const csv=[head,...data].map(a=>a.map(v=>`"${String(v??'').replace(/"/g,'""')}"`).join(',')).join('\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='aaruvish-admin-enquiries.csv';a.click();URL.revokeObjectURL(url)}
 const saveProduct=()=>{if(!productName.trim())return;const next=[...products,{id:Date.now(),name:productName.trim(),initiative:productInitiative,price:productPrice,availability:productAvailability,active:true}];setProducts(next);localStorage.setItem(PRODUCT_KEY,JSON.stringify(next));setProductName('');setShowProduct(false);setNotice('Product saved in this browser demo.')}
 const filtered=useMemo(()=>rows.map((r,i)=>({...r,_i:i})).filter(r=>(initiative==='All initiatives'||(r.initiativeName||r.initiativeId)===initiative||r.initiativeId===initiative.toLowerCase().replaceAll(' ','-'))&&(!query||[r.name,r.phone,r.reference,r.item,r.initiativeName].join(' ').toLowerCase().includes(query.toLowerCase()))),[rows,query,initiative])
 const count=(fn:(r:RequestRecord)=>boolean)=>rows.filter(fn).length
 const title=nav.find(n=>n[0]===section)?.[1]||'Dashboard'
 const label=(r:RequestRecord)=>r.initiativeName||r.initiativeId||'—'
 const sectionIntro:Record<string,string>={
 dashboard:'Your complete business control centre across all five initiatives.',
 enquiries:'Review incoming product enquiries and programme requests.',
 quotations:'Prepare and record quotations after checking availability and delivery charges.',
 orders:'Manage order confirmation, processing, packing and dispatch.',
 payments:'Review Razorpay payment records and reconciliation status.',
 courier:'Manage Delhivery booking references, AWB numbers and delivery tracking.',
 products:'Maintain products, prices and availability across the initiatives.',
 programmes:'Manage course details, fees, teaching mode and seat availability.',
 registrations:'Review Wisdom to Wings programme enquiries and admissions.',
 initiatives:'Manage the five AARUVISH initiative areas from one workspace.',
 content:'Manage homepage banners, images, descriptions and announcements.',
 reports:'Review business activity and export enquiry records.',
 settings:'Manage business configuration and integration readiness.'
 }
 const coming=(name:string)=> <div className="ad-coming"><div className="ad-coming-icon"><Clock3/></div><h3>{name} workspace</h3><p>This module is included in the approved admin architecture. Its secure database and service integration will be connected in the next implementation stage.</p><span>Configuration pending</span></div>
 const table=<div className="ad-table-wrap"><table className="ad-table"><thead><tr><th>Customer</th><th>Request</th><th>Initiative</th><th>Contact / Delivery</th><th>Received</th><th>Status</th></tr></thead><tbody>{filtered.map((r:any)=><tr key={r.reference||r._i}><td><b>{r.name||'—'}</b><small>{r.reference||'Reference pending'}</small></td><td><b>{r.item||'—'}</b><small>{r.quantity||'—'} {r.unit||''} {r.pack||''}</small></td><td>{label(r)}</td><td>{r.phone||'—'}<small>{r.place||r.email||''}</small></td><td>{r.createdAt?new Date(r.createdAt).toLocaleDateString():'—'}</td><td><select value={r.status||'new'} onChange={e=>updateStatus(r._i,e.target.value)}>{statuses.map(s=><option value={s} key={s}>{statusLabel[s]}</option>)}</select></td></tr>)}</tbody></table>{!filtered.length&&<div className="ad-empty">No records found. New customer enquiries will appear here after the form is connected.</div>}</div>
 return <main className="ad-shell">
  <aside className={`ad-sidebar ${mobileNav?'open':''}`}>
   <div className="ad-logo"><span><Sprout/></span><div><b>AARUVISH<span>.</span></b><small>SUPER ADMIN</small></div><button className="ad-close" onClick={()=>setMobileNav(false)}><X/></button></div>
   <div className="ad-side-label">BUSINESS MANAGEMENT</div>
   <nav>{nav.map(([id,name,Icon])=><button key={id} className={section===id?'active':''} onClick={()=>{setSection(id);setMobileNav(false)}}><Icon size={18}/><span>{name}</span>{id==='enquiries'&&rows.length>0&&<em>{rows.length}</em>}</button>)}</nav>
   <div className="ad-side-bottom"><div className="ad-admin-chip"><ShieldCheck/><div><b>Single Admin</b><small>Full business control</small></div></div><button onClick={onBack}><ArrowLeft size={17}/> Return to website</button></div>
  </aside>
  <section className="ad-main">
   <header className="ad-topbar"><button className="ad-mobile-menu" onClick={()=>setMobileNav(true)}><Menu/></button><div><span>Workspace</span><b>{title}</b></div><div className="ad-top-right"><span className="ad-live-dot"/>Local preview <span className="ad-avatar">A</span></div></header>
   <div className="ad-body">
    <div className="ad-page-heading"><div><p>AARUVISH.COM / ADMIN</p><h1>{title}</h1><span>{sectionIntro[section]}</span></div><div className="ad-head-actions"><button onClick={refresh}><RefreshCw size={16}/> Refresh</button><button className="ad-export" onClick={exportCsv}><Download size={16}/> Export enquiries</button></div></div>
    {notice&&<div className="ad-notice" onClick={()=>setNotice('')}>{notice} <b>×</b></div>}
    {section==='dashboard'&&<>
      <div className="ad-welcome"><div><span>ADMINISTRATOR OVERVIEW</span><h2>Welcome to AARUVISH.</h2><p>One administrator. Five initiatives. Complete business visibility.</p></div><ShieldCheck size={42}/></div>
      <div className="ad-metrics">
       <article><span><Inbox/></span><small>Total enquiries</small><b>{rows.length}</b><em>Across all initiatives</em></article>
       <article><span><ShoppingBag/></span><small>Product requests</small><b>{count(r=>r.initiativeId!=='wisdom-to-wings')}</b><em>Product-related enquiries</em></article>
       <article><span><GraduationCap/></span><small>Programme enquiries</small><b>{count(r=>r.initiativeId==='wisdom-to-wings')}</b><em>Wisdom to Wings</em></article>
       <article><span><IndianRupee/></span><small>Paid records</small><b>{count(r=>r.status==='paid')}</b><em>Verified records only</em></article>
      </div>
      <div className="ad-grid-two"><section className="ad-panel"><div className="ad-panel-head"><div><h3>Recent enquiries</h3><p>Latest requests received in this browser</p></div><button onClick={()=>setSection('enquiries')}>View all <ExternalLink size={14}/></button></div>{rows.length?table:<div className="ad-empty">No enquiries yet. Customer form submissions will appear here after backend connection.</div>}</section>
       <section className="ad-panel"><div className="ad-panel-head"><div><h3>Order journey</h3><p>Approved business workflow</p></div></div><div className="ad-journey">{['Enquiry received','Availability checked','Quotation prepared','Customer accepts','Razorpay payment verified','Order packed','Delhivery shipment','Delivered'].map((x,i)=><div key={x}><span>{i+1}</span>{x}</div>)}</div></section></div>
      <div className="ad-panel ad-initiative-panel"><div className="ad-panel-head"><div><h3>Five initiatives</h3><p>One central administration workspace</p></div></div><div className="ad-initiative-grid">{initiatives.map((x,i)=><div key={x}><span>0{i+1}</span><b>{x}</b><small>{i===3?'Programmes & registrations':'Products & enquiries'}</small></div>)}</div></div>
    </>}
    {section==='enquiries'&&<><div className="ad-toolbar"><div className="ad-search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search customer, phone, reference or item"/></div><select value={initiative} onChange={e=>setInitiative(e.target.value)}><option>All initiatives</option>{initiatives.map(x=><option key={x}>{x}</option>)}</select></div>{table}</>}
    {section==='products'&&<><div className="ad-panel-head ad-product-head"><div><h3>Product catalogue</h3><p>Prices and availability must be confirmed by the administrator.</p></div><button className="ad-primary" onClick={()=>setShowProduct(!showProduct)}><Plus size={16}/> Add product</button></div>{showProduct&&<div className="ad-form-panel"><label>Product name<input value={productName} onChange={e=>setProductName(e.target.value)} placeholder="Enter product name"/></label><label>Initiative<select value={productInitiative} onChange={e=>setProductInitiative(e.target.value)}>{initiatives.map(x=><option key={x}>{x}</option>)}</select></label><label>Price / fee<input value={productPrice} onChange={e=>setProductPrice(e.target.value)}/></label><label>Availability<input value={productAvailability} onChange={e=>setProductAvailability(e.target.value)}/></label><button className="ad-primary" onClick={saveProduct}><Save size={16}/> Save product</button></div>}<div className="ad-table-wrap"><table className="ad-table"><thead><tr><th>Product / Programme</th><th>Initiative</th><th>Price / fee</th><th>Availability</th><th>Visibility</th><th>Action</th></tr></thead><tbody>{products.map(p=><tr key={p.id}><td><b>{p.name}</b></td><td>{p.initiative}</td><td>{p.price}</td><td>{p.availability}</td><td><span className={p.active?'ad-pill active':'ad-pill'}>{p.active?'Active':'Inactive'}</span></td><td><button className="ad-text-btn" onClick={()=>{const next=products.map(x=>x.id===p.id?{...x,active:!x.active}:x);setProducts(next);localStorage.setItem(PRODUCT_KEY,JSON.stringify(next))}}>{p.active?'Deactivate':'Activate'}</button></td></tr>)}</tbody></table></div></>}
    {section==='quotations'&&coming('Quotations & delivery charges')}
    {section==='orders'&&coming('Order processing & packing')}
    {section==='payments'&&coming('Razorpay payments & refunds')}
    {section==='courier'&&coming('Delhivery shipment & tracking')}
    {section==='programmes'&&coming('Programme and fee management')}
    {section==='registrations'&&coming('Wisdom to Wings registrations')}
    {section==='initiatives'&&coming('Five initiative content management')}
    {section==='content'&&coming('Homepage and website content')}
    {section==='reports'&&<><div className="ad-metrics"><article><span><Inbox/></span><small>All enquiries</small><b>{rows.length}</b></article><article><span><Package/></span><small>Products listed</small><b>{products.length}</b></article><article><span><GraduationCap/></span><small>Programme requests</small><b>{count(r=>r.initiativeId==='wisdom-to-wings')}</b></article><article><span><CircleAlert/></span><small>Integration pending</small><b>3</b></article></div><div className="ad-panel"><h3>Export business records</h3><p>Download the enquiries currently stored in this browser as a CSV file.</p><button className="ad-primary" onClick={exportCsv}><Download size={16}/> Export enquiry report</button></div></>}
    {section==='settings'&&<div className="ad-panel ad-settings"><h3>Integration readiness</h3>{[['Supabase database','Project created; schema and server credentials still need configuration.'],['Razorpay','Test mode account available; API credentials and merchant activation need confirmation.'],['Delhivery','Shipment API credentials and account configuration required.'],['Administrator access','Final secure server-side sign-in and session protection required before production.']].map(([a,b])=><div key={a}><b>{a}</b><span>{b}</span><em>Pending configuration</em></div>)}</div>}
    <footer className="ad-footer">AARUVISH.COM · SINGLE ADMIN CONTROL · LOCAL DEVELOPMENT PREVIEW · NOT FOR LIVE CUSTOMER DATA</footer>
   </div>
  </section>
 </main>
}
