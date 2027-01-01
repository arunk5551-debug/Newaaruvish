import { useEffect, useMemo, useState } from 'react'
import { LayoutDashboard, Inbox, FileText, ShoppingBag, CreditCard, Truck, Package, GraduationCap, Users, Sprout, Image as ImageIcon, BarChart3, Settings, Search, RefreshCw, ArrowLeft, ShieldCheck, Plus, Menu, X, Save, Pencil, Power, ClipboardList } from 'lucide-react'
import './admin.css'

type Initiative = 'Soil to Soul'|'Mushroom Mantra'|'Harvest to Heritage'|'Wisdom to Wings'|'Earth to Essence'
type Product = {id:string;name:string;initiative:Initiative;category:string;description:string;sku:string;pack:string;price:string;stock:string;availability:string;active:boolean}
type Enquiry = {reference:string;initiative:Initiative;item:string;name:string;phone:string;email:string;address:string;quantity:string;status:string;createdAt:string;notes:string}
type Quote = {id:string;enquiryRef:string;customer:string;item:string;quantity:number;unitPrice:number;delivery:number;total:number;validUntil:string;status:string;notes:string}
type Order = {id:string;quoteId:string;customer:string;item:string;total:number;status:string;paymentStatus:string;packingNotes:string;createdAt:string}
type Shipment = {orderId:string;awb:string;bookingDate:string;trackingUrl:string;charge:string;status:string;notes:string}
type Programme = {id:string;name:string;description:string;fee:string;mode:string;seats:string;status:string}
type Registration = {id:string;student:string;phone:string;programme:string;classBoard:string;status:string;notes:string}
type Content = {id:string;title:string;subtitle:string;description:string;image:string;active:boolean}

const initiatives:Initiative[]=['Soil to Soul','Mushroom Mantra','Harvest to Heritage','Wisdom to Wings','Earth to Essence']

const catalog: [Initiative,string,string][] = [
['Soil to Soul','फसल घुट्टी','Natural farming input'],['Soil to Soul','जैव रसायन – खट्टा','Natural farming input'],['Soil to Soul','जैव रसायन – मीठा','Natural farming input'],['Soil to Soul','अन्न द्रव रसायन','Natural farming input'],['Soil to Soul','छाछ द्रव रसायन','Natural farming input'],['Soil to Soul','ऊर्जा जल','Natural farming input'],['Soil to Soul','भूमिसार','Proposed name – verify before commercial use'],['Soil to Soul','WDC','Natural farming input'],
['Mushroom Mantra','Fresh Button Mushroom','Fresh mushroom'],['Mushroom Mantra','Fresh Oyster Mushroom','Fresh mushroom'],['Mushroom Mantra','Dried Button Mushroom','Dried mushroom'],['Mushroom Mantra','Dried Oyster Mushroom','Dried mushroom'],['Mushroom Mantra','Mushroom Powder','Value-added product'],['Mushroom Mantra','Mushroom Pickle','Value-added product'],['Mushroom Mantra','Other mushroom value-added products','Other'],
['Harvest to Heritage','Green Chilli Powder','Powder'],['Harvest to Heritage','Dried Green Chilli','Dried produce'],['Harvest to Heritage','Coriander Powder','Powder'],['Harvest to Heritage','Dried Coriander Leaves','Dried produce'],['Harvest to Heritage','Onion Powder','Powder'],['Harvest to Heritage','Dried Onion Flakes','Dried produce'],['Harvest to Heritage','Garlic Powder','Powder'],['Harvest to Heritage','Dried Garlic Flakes','Dried produce'],['Harvest to Heritage','Amla Powder','Powder'],['Harvest to Heritage','Dried Amla','Dried produce'],['Harvest to Heritage','Moringa Powder','Powder'],['Harvest to Heritage','Mushroom Powder','Powder'],
['Wisdom to Wings','Class 11 Physics','Coaching'],['Wisdom to Wings','Class 12 Physics','Coaching'],['Wisdom to Wings','Foundation and career guidance','Guidance'],['Wisdom to Wings','ICAR UG preparation','Entrance preparation'],['Wisdom to Wings','UPCATET preparation','Entrance preparation'],['Wisdom to Wings','Food Technology guidance','Career guidance'],['Wisdom to Wings','Dairy Technology guidance','Career guidance'],['Wisdom to Wings','Agriculture and allied career guidance','Career guidance'],['Wisdom to Wings','Higher education and admission guidance','Career guidance'],
['Earth to Essence','Violet Potato','Agricultural produce'],['Earth to Essence','Organic Wheat','Agricultural produce'],['Earth to Essence','Maize','Agricultural produce'],['Earth to Essence','Paddy / Rice','Agricultural produce'],['Earth to Essence','Panchratan Atta','Flour'],['Earth to Essence','Wheat Flour','Flour'],['Earth to Essence','Maize Flour','Flour'],['Earth to Essence','Mixed Grain Flour','Flour'],['Earth to Essence','Other agricultural produce and food formulations','Other']
]

const seedProducts:Product[]=catalog.map(([initiative,name,category],i)=>({id:`seed-${i+1}`,name,initiative,category,description:category==='Proposed name – verify before commercial use'?'Proposed product name. Confirm identity and commercial suitability before publication.':'',sku:'',pack:'',price:'',stock:'',availability:'To be confirmed',active:true}))

const seedProgrammes:Programme[]=[
['Class 11 Physics','₹500/month'],['Class 12 Physics','₹500/month'],['ICAR UG preparation','₹2,000/month'],['UPCATET preparation','₹2,000/month'],['Food Technology guidance','To be confirmed'],['Dairy Technology guidance','To be confirmed'],['Foundation and career guidance','Negotiable'],['Agriculture and allied career guidance','To be confirmed'],['Higher education and admission guidance','To be confirmed']
].map(([name,fee],i)=>({id:`prog-${i}`,name,fee,description:'',mode:'Hybrid',seats:'To be confirmed',status:'Admissions enquiry'}))

const read=<T,>(key:string,fallback:T):T=>{try{const v=localStorage.getItem(key);return v?JSON.parse(v) as T:fallback}catch{return fallback}}
const money=(n:number)=>`₹${Number(n||0).toLocaleString('en-IN',{maximumFractionDigits:2})}`
const persist=(key:string,value:unknown)=>localStorage.setItem(key,JSON.stringify(value))

const nav=[['dashboard','Dashboard',LayoutDashboard],['enquiries','Enquiries',Inbox],['quotations','Quotations',FileText],['orders','Orders',ShoppingBag],['payments','Payments',CreditCard],['courier','Courier & Delivery',Truck],['products','Product Management',Package],['programmes','Programme Management',GraduationCap],['registrations','Registrations',Users],['initiatives','Initiative Management',Sprout],['content','Website Content',ImageIcon],['reports','Reports',BarChart3],['settings','Settings',Settings]] as const

const blankEnquiry:Enquiry={reference:'',initiative:'Soil to Soul',item:'',name:'',phone:'',email:'',address:'',quantity:'1',status:'New',createdAt:new Date().toISOString(),notes:''}

export function AdminDashboard({onBack}:{hindi:boolean;onBack:()=>void}) {
 const [section,setSection]=useState('dashboard'),[mobileNav,setMobileNav]=useState(false),[notice,setNotice]=useState('')
 const [products,setProducts]=useState<Product[]>(()=>read('aaruvish_v20_products',seedProducts))
 const [enquiries,setEnquiries]=useState<Enquiry[]>(()=>read('aaruvish_v20_enquiries',[]))
 const [quotes,setQuotes]=useState<Quote[]>(()=>read('aaruvish_v20_quotes',[]))
 const [orders,setOrders]=useState<Order[]>(()=>read('aaruvish_v20_orders',[]))
 const [shipments,setShipments]=useState<Shipment[]>(()=>read('aaruvish_v20_shipments',[]))
 const [programmes,setProgrammes]=useState<Programme[]>(()=>read('aaruvish_v20_programmes',seedProgrammes))
 const [registrations,setRegistrations]=useState<Registration[]>(()=>read('aaruvish_v20_registrations',[]))
 const [initiativeContent,setInitiativeContent]=useState<Content[]>(()=>read('aaruvish_v20_initiatives',initiatives.map(title=>({id:title,title,subtitle:'',description:'',image:'',active:true}))))
 const [banners,setBanners]=useState<Content[]>(()=>read('aaruvish_v20_banners',[{id:'hero-1',title:'Growing Together.',subtitle:'Creating Possibilities.',description:'From Soil to Skills, From Learning to Livelihoods.',image:'',active:true}]))
 const [query,setQuery]=useState(''),[filter,setFilter]=useState('All'),[editProduct,setEditProduct]=useState<Product|null>(null)
 const [editProgramme,setEditProgramme]=useState<Programme|null>(null),[editRegistration,setEditRegistration]=useState<Registration|null>(null)
 const [quoteForm,setQuoteForm]=useState({enquiryRef:'',item:'',quantity:'1',unitPrice:'',delivery:'',validUntil:'',notes:''})
 const [shipmentForm,setShipmentForm]=useState<Shipment>({orderId:'',awb:'',bookingDate:'',trackingUrl:'',charge:'',status:'Booking pending',notes:''})
 const [contentForm,setContentForm]=useState<Content|null>(null)

 useEffect(()=>{persist('aaruvish_v20_products',products)},[products])
 useEffect(()=>{persist('aaruvish_v20_enquiries',enquiries)},[enquiries])
 useEffect(()=>{persist('aaruvish_v20_quotes',quotes)},[quotes])
 useEffect(()=>{persist('aaruvish_v20_orders',orders)},[orders])
 useEffect(()=>{persist('aaruvish_v20_shipments',shipments)},[shipments])
 useEffect(()=>{persist('aaruvish_v20_programmes',programmes)},[programmes])
 useEffect(()=>{persist('aaruvish_v20_registrations',registrations)},[registrations])
 useEffect(()=>{persist('aaruvish_v20_initiatives',initiativeContent)},[initiativeContent])
 useEffect(()=>{persist('aaruvish_v20_banners',banners)},[banners])

 const title=nav.find(n=>n[0]===section)?.[1]||'Dashboard'
 const notify=(s:string)=>setNotice(s)

 const exportCsv=(name:string,rows:Record<string,unknown>[])=>{
  if(!rows.length){notify('There are no records to export.');return}
  const keys=Object.keys(rows[0])
  const csv=[keys.join(','),...rows.map(r=>keys.map(k=>`"${String(r[k]??'').replace(/"/g,'""')}"`).join(','))].join('\n')
  const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}))
  const a=document.createElement('a')
  a.href=url
  a.download=`aaruvish-${name}.csv`
  a.click()
  URL.revokeObjectURL(url)
 }

 const filteredEnquiries=useMemo(()=>enquiries.filter(r=>(filter==='All'||r.initiative===filter)&&(!query||[r.name,r.phone,r.reference,r.item,r.email].join(' ').toLowerCase().includes(query.toLowerCase()))),[enquiries,filter,query])
 const updateEnquiry=(ref:string,status:string)=>setEnquiries(x=>x.map(r=>r.reference===ref?{...r,status}:r))

 const saveProduct=()=>{
  if(!editProduct?.name.trim()){notify('Product name is required.');return}
  setProducts(x=>x.some(p=>p.id===editProduct.id)?x.map(p=>p.id===editProduct.id?editProduct:p):[...x,editProduct])
  setEditProduct(null)
  notify('Product saved in this browser preview.')
 }

 const newProduct=()=>{
  setEditProduct({id:`p-${Date.now()}`,name:'',initiative:'Soil to Soul',category:'',description:'',sku:'',pack:'',price:'',stock:'',availability:'To be confirmed',active:true})
 }

 const saveProgramme=()=>{
  if(!editProgramme?.name.trim())return
  setProgrammes(x=>x.some(p=>p.id===editProgramme.id)?x.map(p=>p.id===editProgramme.id?editProgramme:p):[...x,editProgramme])
  setEditProgramme(null)
  notify('Programme saved.')
 }

 const createQuote=()=>{
  const enq=enquiries.find(e=>e.reference===quoteForm.enquiryRef)
  if(!enq||!quoteForm.item||Number(quoteForm.quantity)<=0||quoteForm.unitPrice===''||quoteForm.delivery===''){
   notify('Select an enquiry and enter item, quantity, unit price and delivery charge.')
   return
  }
  const subtotal=Number(quoteForm.quantity)*Number(quoteForm.unitPrice)
  const delivery=Number(quoteForm.delivery)
  if([subtotal,delivery].some(n=>!Number.isFinite(n)||n<0)){
   notify('Enter valid non-negative amounts.')
   return
  }
  const q:Quote={id:`QT-${Date.now()}`,enquiryRef:enq.reference,customer:enq.name,item:quoteForm.item,quantity:Number(quoteForm.quantity),unitPrice:Number(quoteForm.unitPrice),delivery,total:subtotal+delivery,validUntil:quoteForm.validUntil,status:'Draft',notes:quoteForm.notes}
  setQuotes(x=>[q,...x])
  setQuoteForm({enquiryRef:'',item:'',quantity:'1',unitPrice:'',delivery:'',validUntil:'',notes:''})
  notify('Draft quotation created. Review it before marking as sent.')
 }

 const createOrder=(q:Quote)=>{
  if(q.status!=='Accepted'){notify('Only an accepted quotation can become an order.');return}
  if(orders.some(o=>o.quoteId===q.id)){notify('An order already exists for this quotation.');return}
  setOrders(x=>[{id:`ORD-${Date.now()}`,quoteId:q.id,customer:q.customer,item:q.item,total:q.total,status:'Confirmed',paymentStatus:'Awaiting verified Razorpay payment',packingNotes:'',createdAt:new Date().toISOString()},...x])
  notify('Order record created. Payment remains unverified until Razorpay backend confirmation.')
 }

 const field=(label:string,value:string,onChange:(v:string)=>void,type='text')=><label className="v2-field">{label}<input type={type} value={value} onChange={e=>onChange(e.target.value)}/></label>
 const selectField=(label:string,value:string,options:string[],onChange:(v:string)=>void)=><label className="v2-field">{label}<select value={value} onChange={e=>onChange(e.target.value)}>{options.map(x=><option key={x}>{x}</option>)}</select></label>
 const table=(heads:string[],body:React.ReactNode)=><div className="ad-table-wrap"><table className="ad-table"><thead><tr>{heads.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{body}</tbody></table></div>

 const stats=[['Enquiries',enquiries.length],['Draft / sent quotations',quotes.filter(q=>['Draft','Sent'].includes(q.status)).length],['Orders',orders.length],['Pending dispatch',orders.filter(o=>['Packed','Processing','Confirmed'].includes(o.status)).length]]
 const updateQuote=(id:string,status:string)=>setQuotes(x=>x.map(q=>q.id===id?{...q,status}:q))
 const updateOrder=(id:string,status:string)=>setOrders(x=>x.map(o=>o.id===id?{...o,status}:o))
 const addContent=(kind:'initiative'|'banner')=>{setContentForm({id:`${kind}-${Date.now()}`,title:'',subtitle:'',description:'',image:'',active:true})}

 return <main className="ad-shell">
  <aside className={`ad-sidebar ${mobileNav?'open':''}`}>
   <div className="ad-logo"><span><Sprout/></span><div><b>AARUVISH<span>.</span></b><small>SUPER ADMIN · V2.0</small></div><button className="ad-close" onClick={()=>setMobileNav(false)}><X/></button></div>
   <div className="ad-side-label">BUSINESS MANAGEMENT</div>
   <nav>{nav.map(([id,name,Icon])=><button key={id} className={section===id?'active':''} onClick={()=>{setSection(id);setMobileNav(false);setNotice('')}}><Icon size={18}/><span>{name}</span></button>)}</nav>
   <div className="ad-side-bottom"><div className="ad-admin-chip"><ShieldCheck/><div><b>Single Admin</b><small>One-owner workspace</small></div></div><button onClick={onBack}><ArrowLeft size={17}/> Return to website</button></div>
  </aside>

  <section className="ad-main">
   <header className="ad-topbar">
    <button className="ad-mobile-menu" onClick={()=>setMobileNav(true)}><Menu/></button>
    <div><span>Workspace · V2.0 development</span><b>{title}</b></div>
    <div className="ad-top-right"><span className="ad-live-dot"/>Local preview <span className="ad-avatar">A</span></div>
   </header>

   <div className="ad-body">
    <div className="ad-page-heading">
     <div><p>AARUVISH.COM / SUPER ADMIN</p><h1>{title}</h1><span>Central control across five initiatives. Local preview data is stored in this browser only.</span></div>
     <div className="ad-head-actions"><button onClick={()=>notify('Current browser data refreshed from local storage.')}><RefreshCw size={16}/> Refresh</button></div>
    </div>

    {notice&&<div className="ad-notice" onClick={()=>setNotice('')}>{notice} <b>×</b></div>}

    {section==='dashboard'&&<>
     <div className="ad-welcome"><div><span>ADMINISTRATOR OVERVIEW</span><h2>Welcome to AARUVISH.</h2><p>One administrator. Five initiatives. One business workspace.</p></div><ShieldCheck size={42}/></div>
     <div className="ad-metrics">{stats.map(([k,v])=><article key={k}><span><ClipboardList/></span><small>{k}</small><b>{v}</b></article>)}</div>
     <div className="ad-metrics">
      <article><span><Package/></span><small>Active catalogue items</small><b>{products.filter(p=>p.active).length}</b></article>
      <article><span><GraduationCap/></span><small>Programmes</small><b>{programmes.length}</b></article>
      <article><span><CreditCard/></span><small>Payment records</small><b>{orders.filter(o=>o.paymentStatus==='Verified').length}</b></article>
      <article><span><Truck/></span><small>Shipment records</small><b>{shipments.length}</b></article>
     </div>
     <div className="ad-panel"><h3>Workflow overview</h3><p>Enquiry → quotation → customer acceptance → order → Razorpay verification → packing → Delhivery dispatch → delivery.</p></div>
     <div className="ad-panel"><h3>Recent enquiries</h3>{table(['Reference','Customer','Request','Initiative','Status'],enquiries.slice(0,8).map(e=><tr key={e.reference}><td>{e.reference}</td><td>{e.name}</td><td>{e.item}</td><td>{e.initiative}</td><td>{e.status}</td></tr>))}</div>
    </>}

    {section==='enquiries'&&<>
     <div className="ad-toolbar">
      <div className="ad-search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name, phone, reference or item"/></div>
      {selectField('Initiative',filter,['All',...initiatives],setFilter)}
      <button className="ad-primary" onClick={()=>{setEnquiries(x=>[{...blankEnquiry,reference:`MAN-${Date.now()}`,createdAt:new Date().toISOString()},...x]);notify('Blank manual enquiry added; edit its fields in the source record list is not yet available.')}}><Plus size={15}/> Add enquiry</button>
     </div>
     {table(['Reference / date','Customer / contact','Request','Initiative','Status'],filteredEnquiries.map(e=><tr key={e.reference}><td><b>{e.reference}</b><small>{new Date(e.createdAt).toLocaleDateString()}</small></td><td><b>{e.name}</b><small>{e.phone} · {e.email}</small><small>{e.address}</small></td><td>{e.item}<small>Qty: {e.quantity}</small></td><td>{e.initiative}</td><td><select value={e.status} onChange={v=>updateEnquiry(e.reference,v.target.value)}>{['New','Reviewing','Quotation requested','Quotation sent','Closed'].map(s=><option key={s}>{s}</option>)}</select></td></tr>))}
    </>}

    {section==='products'&&<>
     <div className="ad-panel-head"><div><h3>Initial catalogue · {products.length} entries</h3><p>Prices, packs and stock remain unconfirmed until entered by the administrator.</p></div><button className="ad-primary" onClick={newProduct}><Plus size={15}/> Add product</button></div>
     {editProduct&&<div className="ad-form-panel">
      {field('Product name',editProduct.name,v=>setEditProduct({...editProduct,name:v}))}
      {selectField('Initiative',editProduct.initiative,initiatives,v=>setEditProduct({...editProduct,initiative:v as Initiative}))}
      {field('Category',editProduct.category,v=>setEditProduct({...editProduct,category:v}))}
      {field('SKU / reference',editProduct.sku,v=>setEditProduct({...editProduct,sku:v}))}
      {field('Pack size / unit',editProduct.pack,v=>setEditProduct({...editProduct,pack:v}))}
      {field('Price (INR)',editProduct.price,v=>setEditProduct({...editProduct,price:v}))}
      {field('Stock quantity',editProduct.stock,v=>setEditProduct({...editProduct,stock:v}))}
      {field('Availability',editProduct.availability,v=>setEditProduct({...editProduct,availability:v}))}
      <label className="v2-field">Description<textarea value={editProduct.description} onChange={e=>setEditProduct({...editProduct,description:e.target.value})}/></label>
      <label className="v2-field">Active<select value={String(editProduct.active)} onChange={e=>setEditProduct({...editProduct,active:e.target.value==='true'})}><option value="true">Active</option><option value="false">Inactive</option></select></label>
      <button className="ad-primary" onClick={saveProduct}><Save size={15}/> Save product</button><button onClick={()=>setEditProduct(null)}>Cancel</button>
     </div>}
     {table(['Product','Initiative / category','Pack','Price','Stock / availability','Visibility','Actions'],products.map(p=><tr key={p.id}><td><b>{p.name}</b><small>{p.sku}</small></td><td>{p.initiative}<small>{p.category}</small></td><td>{p.pack||'Not set'}</td><td>{p.price?money(Number(p.price)): 'Not confirmed'}</td><td>{p.stock||'—'} · {p.availability}</td><td><span className={p.active?'ad-pill active':'ad-pill'}>{p.active?'Active':'Inactive'}</span></td><td><button className="ad-text-btn" onClick={()=>setEditProduct(p)}><Pencil size={13}/> Edit</button><button className="ad-text-btn" onClick={()=>setProducts(x=>x.map(a=>a.id===p.id?{...a,active:!a.active}:a))}><Power size={13}/> {p.active?'Deactivate':'Activate'}</button></td></tr>))}
    </>}

    {section==='quotations'&&<>
     <div className="ad-panel"><h3>Create quotation</h3><p>Delivery is a separate charge. No default product price is assumed.</p>
      <div className="ad-form-panel">
       {selectField('Enquiry',quoteForm.enquiryRef,enquiries.map(e=>e.reference),v=>{const e=enquiries.find(x=>x.reference===v);setQuoteForm({...quoteForm,enquiryRef:v,item:e?.item||''})})}
       {field('Line item',quoteForm.item,v=>setQuoteForm({...quoteForm,item:v}))}
       {field('Quantity',quoteForm.quantity,v=>setQuoteForm({...quoteForm,quantity:v}),'number')}
       {field('Unit price (₹)',quoteForm.unitPrice,v=>setQuoteForm({...quoteForm,unitPrice:v}),'number')}
       {field('Delivery charge (₹)',quoteForm.delivery,v=>setQuoteForm({...quoteForm,delivery:v}),'number')}
       {field('Valid until',quoteForm.validUntil,v=>setQuoteForm({...quoteForm,validUntil:v}),'date')}
       {field('Notes',quoteForm.notes,v=>setQuoteForm({...quoteForm,notes:v}))}
       <div><b>Estimated total: {money(Number(quoteForm.quantity||0)*Number(quoteForm.unitPrice||0)+Number(quoteForm.delivery||0))}</b></div>
       <button className="ad-primary" onClick={createQuote}><Plus size={15}/> Save draft quotation</button>
      </div>
     </div>
     {table(['Quotation','Customer / enquiry','Calculation','Validity','Status / action'],quotes.map(q=><tr key={q.id}><td><b>{q.id}</b></td><td>{q.customer}<small>{q.enquiryRef}</small></td><td>{q.quantity} × {money(q.unitPrice)}<small>Delivery: {money(q.delivery)}</small><b>{money(q.total)}</b></td><td>{q.validUntil||'Not set'}</td><td><select value={q.status} onChange={e=>updateQuote(q.id,e.target.value)}>{['Draft','Sent','Accepted','Rejected','Expired'].map(s=><option key={s}>{s}</option>)}</select>{q.status==='Accepted'&&<button className="ad-text-btn" onClick={()=>createOrder(q)}>Create order</button>}</td></tr>))}
    </>}

    {section==='orders'&&table(['Order','Customer / item','Total','Payment state','Order status','Packing notes'],orders.map(o=><tr key={o.id}><td><b>{o.id}</b><small>{new Date(o.createdAt).toLocaleDateString()}</small></td><td>{o.customer}<small>{o.item} · {o.quoteId}</small></td><td>{money(o.total)}</td><td>{o.paymentStatus}</td><td><select value={o.status} onChange={e=>updateOrder(o.id,e.target.value)}>{['Confirmed','Processing','Packed','Dispatched','Delivered','Cancelled'].map(s=><option key={s}>{s}</option>)}</select></td><td><input value={o.packingNotes} placeholder="Packing notes" onChange={e=>setOrders(x=>x.map(a=>a.id===o.id?{...a,packingNotes:e.target.value}:a))}/></td></tr>))}

    {section==='payments'&&<>
     <div className="ad-panel"><h3>Razorpay integration status</h3><p>Payment state must be updated only by a server-verified Razorpay signature, captured-payment check and webhook. This preview cannot mark a payment as verified.</p><span className="ad-pill">Backend credentials and end-to-end verification required</span></div>
     {table(['Order','Customer','Amount','Payment state','Action'],orders.map(o=><tr key={o.id}><td>{o.id}</td><td>{o.customer}</td><td>{money(o.total)}</td><td>{o.paymentStatus}</td><td>Server verification required</td></tr>))}
    </>}

    {section==='courier'&&<>
     <div className="ad-panel"><h3>Record Delhivery shipment</h3><p>Manual shipment record. API booking and live tracking remain disabled until credentials and carrier access are verified.</p>
      <div className="ad-form-panel">
       {selectField('Order',shipmentForm.orderId,orders.map(o=>o.id),v=>setShipmentForm({...shipmentForm,orderId:v}))}
       {field('AWB / booking reference',shipmentForm.awb,v=>setShipmentForm({...shipmentForm,awb:v}))}
       {field('Booking date',shipmentForm.bookingDate,v=>setShipmentForm({...shipmentForm,bookingDate:v}),'date')}
       {field('Tracking URL',shipmentForm.trackingUrl,v=>setShipmentForm({...shipmentForm,trackingUrl:v}))}
       {field('Shipping charge (₹)',shipmentForm.charge,v=>setShipmentForm({...shipmentForm,charge:v}))}
       {selectField('Status',shipmentForm.status,['Booking pending','Booked','Picked up','In transit','Out for delivery','Delivered','Exception','Returned'],v=>setShipmentForm({...shipmentForm,status:v}))}
       {field('Notes',shipmentForm.notes,v=>setShipmentForm({...shipmentForm,notes:v}))}
       <button className="ad-primary" onClick={()=>{if(!shipmentForm.orderId){notify('Select an order first.');return}setShipments(x=>[...x.filter(s=>s.orderId!==shipmentForm.orderId),shipmentForm]);notify('Shipment record saved locally.')}}><Save size={15}/> Save shipment</button>
      </div>
     </div>
     {table(['Order','AWB','Booking date','Charge','Status','Tracking'],shipments.map(s=><tr key={s.orderId}><td>{s.orderId}</td><td>{s.awb||'Not booked'}</td><td>{s.bookingDate}</td><td>{s.charge?money(Number(s.charge)):'—'}</td><td>{s.status}</td><td>{s.trackingUrl?<a href={s.trackingUrl} target="_blank" rel="noreferrer">Open tracking</a>:'—'}</td></tr>))}
    </>}

    {section==='programmes'&&<>
     <div className="ad-panel-head"><h3>Programme catalogue</h3><button className="ad-primary" onClick={()=>setEditProgramme({id:`prog-${Date.now()}`,name:'',description:'',fee:'',mode:'Hybrid',seats:'',status:'Admissions enquiry'})}><Plus size={15}/> Add programme</button></div>
     {editProgramme&&<div className="ad-form-panel">
      {field('Programme name',editProgramme.name,v=>setEditProgramme({...editProgramme,name:v}))}
      {field('Fee',editProgramme.fee,v=>setEditProgramme({...editProgramme,fee:v}))}
      {field('Mode',editProgramme.mode,v=>setEditProgramme({...editProgramme,mode:v}))}
      {field('Seats',editProgramme.seats,v=>setEditProgramme({...editProgramme,seats:v}))}
      {field('Admissions status',editProgramme.status,v=>setEditProgramme({...editProgramme,status:v}))}
      {field('Description',editProgramme.description,v=>setEditProgramme({...editProgramme,description:v}))}
      <button className="ad-primary" onClick={saveProgramme}><Save size={15}/> Save programme</button>
     </div>}
     {table(['Programme','Fee','Mode','Seats','Admissions','Action'],programmes.map(p=><tr key={p.id}><td>{p.name}<small>{p.description}</small></td><td>{p.fee}</td><td>{p.mode}</td><td>{p.seats||'Not set'}</td><td>{p.status}</td><td><button className="ad-text-btn" onClick={()=>setEditProgramme(p)}>Edit</button></td></tr>))}
    </>}

    {section==='registrations'&&<>
     <div className="ad-panel-head"><h3>Wisdom to Wings registrations</h3><button className="ad-primary" onClick={()=>setEditRegistration({id:`REG-${Date.now()}`,student:'',phone:'',programme:'',classBoard:'',status:'New',notes:''})}><Plus size={15}/> Add registration</button></div>
     {editRegistration&&<div className="ad-form-panel">
      {field('Student name',editRegistration.student,v=>setEditRegistration({...editRegistration,student:v}))}
      {field('Phone',editRegistration.phone,v=>setEditRegistration({...editRegistration,phone:v}))}
      {field('Programme',editRegistration.programme,v=>setEditRegistration({...editRegistration,programme:v}))}
      {field('Class / board',editRegistration.classBoard,v=>setEditRegistration({...editRegistration,classBoard:v}))}
      {field('Status',editRegistration.status,v=>setEditRegistration({...editRegistration,status:v}))}
      {field('Notes',editRegistration.notes,v=>setEditRegistration({...editRegistration,notes:v}))}
      <button className="ad-primary" onClick={()=>{setRegistrations(x=>x.some(r=>r.id===editRegistration.id)?x.map(r=>r.id===editRegistration.id?editRegistration:r):[editRegistration,...x]);setEditRegistration(null)}}>Save registration</button>
     </div>}
     {table(['Student','Contact','Programme','Class / board','Status','Action'],registrations.map(r=><tr key={r.id}><td>{r.student}</td><td>{r.phone}</td><td>{r.programme}</td><td>{r.classBoard}</td><td>{r.status}</td><td><button className="ad-text-btn" onClick={()=>setEditRegistration(r)}>Edit</button></td></tr>))}
    </>}

    {section==='initiatives'&&<>
     <div className="ad-panel-head"><h3>Five initiative pages</h3><p>Edit title, bilingual copy placeholder, image reference and visibility.</p></div>
     {initiativeContent.map(c=><div className="ad-panel" key={c.id}><div className="ad-panel-head"><h3>{c.title}</h3><button onClick={()=>setContentForm(c)}>Edit</button></div><p>{c.subtitle} {c.description}</p><span className={c.active?'ad-pill active':'ad-pill'}>{c.active?'Visible':'Hidden'}</span></div>)}
     {contentForm&&<div className="ad-form-panel">
      {field('Title',contentForm.title,v=>setContentForm({...contentForm,title:v}))}
      {field('Subtitle',contentForm.subtitle,v=>setContentForm({...contentForm,subtitle:v}))}
      {field('Description',contentForm.description,v=>setContentForm({...contentForm,description:v}))}
      {field('Image URL / asset reference',contentForm.image,v=>setContentForm({...contentForm,image:v}))}
      <label className="v2-field">Visibility<select value={String(contentForm.active)} onChange={e=>setContentForm({...contentForm,active:e.target.value==='true'})}><option value="true">Visible</option><option value="false">Hidden</option></select></label>
      <button className="ad-primary" onClick={()=>{setInitiativeContent(x=>x.map(c=>c.id===contentForm.id?contentForm:c));setContentForm(null)}}>Save initiative</button>
     </div>}
    </>}

    {section==='content'&&<>
     <div className="ad-panel-head"><h3>Homepage banners</h3><button className="ad-primary" onClick={()=>addContent('banner')}><Plus size={15}/> Add banner</button></div>
     {banners.map(b=><div className="ad-panel" key={b.id}><b>{b.title}</b><p>{b.subtitle} {b.description}</p><button onClick={()=>setContentForm(b)}>Edit</button></div>)}
     {contentForm&&<div className="ad-form-panel">
      {field('Heading',contentForm.title,v=>setContentForm({...contentForm,title:v}))}
      {field('Subheading',contentForm.subtitle,v=>setContentForm({...contentForm,subtitle:v}))}
      {field('Description',contentForm.description,v=>setContentForm({...contentForm,description:v}))}
      {field('Image URL / asset reference',contentForm.image,v=>setContentForm({...contentForm,image:v}))}
      <button className="ad-primary" onClick={()=>{setBanners(x=>x.some(b=>b.id===contentForm.id)?x.map(b=>b.id===contentForm.id?contentForm:b):[...x,contentForm]);setContentForm(null)}}>Save banner</button>
     </div>}
    </>}

    {section==='reports'&&<>
     <div className="ad-metrics">{stats.map(([k,v])=><article key={k}><span><BarChart3/></span><small>{k}</small><b>{v}</b></article>)}</div>
     <div className="ad-panel"><h3>Export records</h3><p>Exports are generated from this browser preview, not the central database.</p><div className="ad-head-actions"><button onClick={()=>exportCsv('enquiries',enquiries as unknown as Record<string,unknown>[])}>Export enquiries</button><button onClick={()=>exportCsv('quotations',quotes as unknown as Record<string,unknown>[])}>Export quotations</button><button onClick={()=>exportCsv('orders',orders as unknown as Record<string,unknown>[])}>Export orders</button><button onClick={()=>exportCsv('products',products as unknown as Record<string,unknown>[])}>Export products</button></div></div>
    </>}

    {section==='settings'&&<div className="ad-panel ad-settings"><h3>Integration readiness</h3>{[['Database','Supabase schema and API wiring required'],['Razorpay','Selected gateway; server credentials, payment association, webhook idempotency and refunds require completion'],['Delhivery','Manual AWB records supported in preview; API credentials required for automation'],['Administrator authentication','Secure sign-in/session protection not implemented in this preview'],['Storage','Current workspace uses browser localStorage; not suitable for multi-device or production records']].map(([a,b])=><div key={a}><b>{a}</b><span>{b}</span><em>Development only</em></div>)}</div>}

    <footer className="ad-footer">AARUVISH.COM · V2.0 DEVELOPMENT PREVIEW · BROWSER-LOCAL DATA · NOT PRODUCTION READY</footer>
   </div>
  </section>
 </main>
}