import { useEffect,useId,useRef,useState,type ButtonHTMLAttributes,type ReactNode,type FormEvent,type InputHTMLAttributes,type Ref,type SelectHTMLAttributes,type TextareaHTMLAttributes } from 'react';
import { ArrowRight,Check,ChevronLeft,ChevronRight,Eye,EyeOff,Inbox,Loader2,Plus,RefreshCw,Search,X } from 'lucide-react';
import { useOptionalSession } from './session';
export function CmdaLogo({size=32,variant='mark'}:{size?:number;variant?:'mark'|'full'}){
 if(variant==='full')return <img src="/cmda-full-logo.png" alt="Christian Medical and Dental Association of Nigeria (CMDA Nigeria)" style={{height:size,width:'auto',display:'block',flex:'none'}}/>;
 const h=Math.round(size*1.6);
 return <img src="/cmda-mark.png" alt="CMDA Nigeria" width={size} height={h} style={{height:h,width:size,objectFit:'contain',background:'#fff',borderRadius:3,padding:1,display:'block',flex:'none'}}/>;
}
export function Button({children,primary=false,danger=false,small=false,allowReadOnly=false,icon:Icon,...props}:ButtonHTMLAttributes<HTMLButtonElement>&{primary?:boolean;danger?:boolean;small?:boolean;allowReadOnly?:boolean;icon?:typeof Plus}){const actor=useOptionalSession()?.actor;const denied=(primary||danger)&&actor?.role==='analyst'&&!allowReadOnly;return <button type="button" {...props} disabled={props.disabled||denied} title={denied?'Your account has read-only access':props.title} className={`btn ${primary?'primary':''} ${danger?'danger':''} ${small?'sm':''} ${props.className??''}`}>{Icon?<Icon size={16}/>:null}{children}</button>;}
export function PageHeader({title,description,actions,back}:{title:string;description:string;actions?:ReactNode;back?:()=>void}){return <div className="page-heading"><div>{back?<button className="back-link" onClick={back}><ChevronLeft size={15}/>Back</button>:null}<h1>{title}</h1><p>{description}</p></div><div className="heading-actions">{actions}</div></div>;}
export function Input({label,hint,type,allowTogglePassword=true,...props}:InputHTMLAttributes<HTMLInputElement>&{label:string;hint?:string;allowTogglePassword?:boolean}){
 const [showPassword,setShowPassword]=useState(false);
 const isPassword=type==='password';
 const actualType=isPassword?(showPassword?'text':'password'):type;
 return (
  <label className="field control">
   <span>{label}</span>
   <div className="input-wrap" style={{position:'relative',display:'flex',alignItems:'center'}}>
    <input {...props} type={actualType} className={`inp ${props.className??''}`} style={isPassword&&allowTogglePassword?{paddingRight:38}:undefined}/>
    {isPassword&&allowTogglePassword?(
     <button
      type="button"
      className="iconbtn"
      aria-label={showPassword?'Hide password':'Show password'}
      title={showPassword?'Hide password':'Show password'}
      onClick={()=>setShowPassword(!showPassword)}
      style={{
       position:'absolute',
       right:4,
       top:'50%',
       transform:'translateY(-50%)',
       background:'transparent',
       border:0,
       padding:6,
       cursor:'pointer',
       color:'var(--mute)',
       display:'inline-flex',
       alignItems:'center',
       justifyContent:'center',
       borderRadius:6
      }}
     >
      {showPassword?<EyeOff size={16}/>:<Eye size={16}/>}
     </button>
    ):null}
   </div>
   {hint?<small>{hint}</small>:null}
  </label>
 );
}
export function Select({label,children,...props}:SelectHTMLAttributes<HTMLSelectElement>&{label:string;children:ReactNode}){return <label className="field control"><span>{label}</span><select aria-label={label} {...props} className="inp">{children}</select></label>;}
export function Textarea({label,textareaRef,...props}:TextareaHTMLAttributes<HTMLTextAreaElement>&{label:string;textareaRef?:Ref<HTMLTextAreaElement>}){return <label className="field control"><span>{label}</span><textarea ref={textareaRef} {...props} className={`inp ${props.className??''}`}/></label>;}
export function Toggle({label,checked,onChange,hint}:{label:string;checked:boolean;onChange:(v:boolean)=>void;hint?:string}){return <label className="toggle-row"><div><strong>{label}</strong>{hint?<small>{hint}</small>:null}</div><input type="checkbox" checked={checked} onChange={e=>onChange(e.target.checked)}/></label>;}
export function Badge({children,tone}:{children:ReactNode;tone?:string}){const raw=String(children);const key=tone??raw;const color=['sent','completed','active','published','subscribed','delivery','ready','configured','Sync received'].includes(key)?'green':['queued','scheduled','sending','dry_run','dry-run','pending','Awaiting first sync'].includes(key)?'blue':['failed','unknown','complaint','bounce','cancelled','unsubscribed','disabled','revoked','Stale members'].includes(key)?'red':'gray';const label=typeof children==='string'?({dry_run:'Dry run','dry-run':'Dry run',opt_in:'Double opt-in',list_join:'List join',tag_added:'Tag added',form_submitted:'Form confirmed',ses:'Live SES'}[children]??children.replaceAll('_',' ')):children;return <span className={`status-badge ${color}`}><i/>{label}</span>;}
export function Empty({title,description,action}:{title:string;description?:string;action?:ReactNode}){return <div className="empty-view"><span className="empty-icon"><Inbox size={25}/></span><h3>{title}</h3>{description?<p>{description}</p>:null}{action}</div>;}
export function Loading(){return <div className="loading-view" aria-label="Loading"><Loader2 size={22} className="spin"/><span>Loading your workspace…</span></div>;}
export function ErrorState({message,retry}:{message:string;retry:()=>void}){return <div className="error-view" role="alert"><h3>This page couldn’t load</h3><p>{message}</p><Button icon={RefreshCw} onClick={retry}>Try again</Button></div>;}
export function Resource({loading,error,retry,children}:{loading:boolean;error:string;retry:()=>void;children:ReactNode}){return error?<ErrorState message={error} retry={retry}/>:loading?<Loading/>:<>{children}</>;}
export function Modal({title,description,children,onClose,wide=false,drawer=false}:{title:string;description?:string;children:ReactNode;onClose:()=>void;wide?:boolean;drawer?:boolean}){
 const ref=useRef<HTMLDialogElement>(null);const close=useRef(onClose);close.current=onClose;
 const titleId=useId(),descriptionId=useId();
 useEffect(()=>{const previous=document.activeElement as HTMLElement|null;const dialog=ref.current;dialog?.showModal();const handler=(e:Event)=>{e.preventDefault();close.current();};dialog?.addEventListener('cancel',handler);return()=>{dialog?.removeEventListener('cancel',handler);dialog?.close();previous?.focus();};},[]);
 return <dialog ref={ref} aria-labelledby={titleId} aria-describedby={description?descriptionId:undefined} className={`product-modal ${wide?'wide':''} ${drawer?'sheet':''}`} onClick={e=>{
  if(e.target!==e.currentTarget)return;
  const {left,right,top,bottom}=e.currentTarget.getBoundingClientRect();
  if(e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom)onClose();
 }}><div className="modal-heading"><div><h2 id={titleId}>{title}</h2>{description?<p id={descriptionId}>{description}</p>:null}</div><button className="iconbtn" type="button" aria-label="Close dialog" onClick={onClose}><X size={18}/></button></div><div className="modal-body">{children}</div></dialog>;
}
export function Confirm({title,description,onConfirm,onClose,danger=false,busy=false}:{title:string;description:string;onConfirm:()=>void;onClose:()=>void;danger?:boolean;busy?:boolean}){return <Modal title={title} onClose={onClose}><p className="confirm-description">{description}</p><div className="form-actions"><Button disabled={busy} onClick={onClose}>Cancel</Button><Button primary={!danger} danger={danger} disabled={busy} onClick={onConfirm}>{busy?'Working…':'Confirm'}</Button></div></Modal>;}
export function SaveForm({children,onSubmit,label='Save changes',onCancel,allowReadOnly=false,disabled=false}:{children:ReactNode;onSubmit:()=>Promise<unknown>;label?:string;onCancel?:()=>void;allowReadOnly?:boolean;disabled?:boolean}){const [busy,setBusy]=useState(false);const [error,setError]=useState('');const actor=useOptionalSession()?.actor;async function submit(e:FormEvent){e.preventDefault();if(disabled||(actor?.role==='analyst'&&!allowReadOnly)){setError('Your account has read-only access');return;}setBusy(true);setError('');try{await onSubmit();}catch(e){setError(e instanceof Error?e.message:'Unable to save');}finally{setBusy(false);}}return <form onSubmit={submit}>{children}{error?<p role="alert" className="inline-error">{error}</p>:null}<div className="form-actions">{onCancel?<Button onClick={onCancel} disabled={busy}>Cancel</Button>:null}<Button primary allowReadOnly={allowReadOnly} type="submit" disabled={busy||disabled} icon={busy?Loader2:Check}>{busy?'Saving…':label}</Button></div></form>;}
export function Pagination({page,total,pageSize,onChange}:{page:number;total:number;pageSize:number;onChange:(p:number)=>void}){return <div className="pagination"><span>{total?`${(page-1)*pageSize+1}–${Math.min(page*pageSize,total)} of ${total}`:'0 results'}</span><div><Button small disabled={page<=1} onClick={()=>onChange(page-1)} icon={ChevronLeft}>Previous</Button><Button small disabled={page*pageSize>=total} onClick={()=>onChange(page+1)}>Next<ChevronRight size={15}/></Button></div></div>;}
export function SearchBox({value,onChange,placeholder='Search…'}:{value:string;onChange:(v:string)=>void;placeholder?:string}){return <label className="filter-search"><Search size={17}/><input value={value} aria-label={placeholder} placeholder={placeholder} onChange={e=>onChange(e.target.value)}/></label>;}
export function Tabs({items,value,onChange}:{items:{id:string;label:string;count?:number}[];value:string;onChange:(v:string)=>void}){
 const selectedIndex=Math.max(0,items.findIndex(item=>item.id===value));
 return <div className="product-tabs" role="tablist" onKeyDown={event=>{
  const tabs=Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const index=tabs.indexOf(event.target as HTMLButtonElement);
  if(index<0)return;
  let next:number;
  switch(event.key){
   case 'ArrowRight':next=(index+1)%items.length;break;
   case 'ArrowLeft':next=(index+items.length-1)%items.length;break;
   case 'Home':next=0;break;
   case 'End':next=items.length-1;break;
   default:return;
  }
  event.preventDefault();
  tabs[next].focus();
  onChange(items[next].id);
 }}>{items.map((item,index)=><button type="button" role="tab" tabIndex={index===selectedIndex?0:-1} aria-selected={value===item.id} className={value===item.id?'selected':''} key={item.id} onClick={()=>onChange(item.id)}>{item.label}{item.count!==undefined?<span>{item.count}</span>:null}</button>)}</div>;
}
export function Stat({label,value,detail,icon:Icon,href}:{label:string;value:ReactNode;detail?:string;icon:typeof Plus;href?:string}){const Tag=(href?'a':'div') as 'a';return <Tag className="metric" href={href}><div><span>{label}</span><Icon size={17}/></div><strong>{value}</strong>{detail?<small>{detail}</small>:null}</Tag>;}
export function SectionHeader({title,description,action}:{title:string;description?:string;action?:ReactNode}){return <div className="section-heading"><div><h2>{title}</h2>{description?<p>{description}</p>:null}</div>{action}</div>;}
export function LinkButton({href,children}:{href:string;children:ReactNode}){return <a className="text-link" href={href}>{children}<ArrowRight size={14}/></a>;}
