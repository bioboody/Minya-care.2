import { useState } from "react";
import { Link, NavLink, Route, Routes, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Activity, ArrowLeft, ArrowUpLeft, Baby, BriefcaseMedical, CalendarDays,
  ChevronDown, CircleHelp, Clock3, Eye, HeartPulse, Hospital, MapPin, Menu,
  Pill, Search, ShieldCheck, Stethoscope, UserRound, X, Phone, Mail,
  LayoutDashboard, Star, LockKeyhole, UserPlus, MapPinned, Headphones,
  Zap, BadgeCheck, ClipboardCheck, Building2, LocateFixed
} from "lucide-react";
import { specialties } from "./data";

const specialtyIcons = [HeartPulse, Baby, Activity, ShieldCheck, Stethoscope, Eye, UserRound, Activity, HeartPulse, BriefcaseMedical, Activity, Activity];

type ServiceKind = "clinic" | "hospital" | "pharmacy";

function Logo() {
  return <Link to="/" className="brand" aria-label="MinyaCare الرئيسية"><span className="brand-mark"><HeartPulse size={30}/></span><span className="brand-copy"><b>Minya<span>Care</span></b><small>صحتك.. في مكان واحد</small></span></Link>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header-shell"><div className="site-header container">
    <div className="header-actions"><Link className="btn btn-navy" to="/doctor-login"><Stethoscope size={18}/> دخول الطبيب</Link><Link className="btn btn-outline" to="/register"><UserPlus size={18}/> إنشاء حساب</Link><Link className="btn btn-teal" to="/login">تسجيل الدخول <ArrowUpLeft size={18}/></Link></div>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="القائمة">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? "main-nav open" : "main-nav"}>
      <NavLink to="/" onClick={() => setOpen(false)}>الرئيسية</NavLink><NavLink to="/doctors" onClick={() => setOpen(false)}>الأطباء</NavLink><NavLink to="/specialties" onClick={() => setOpen(false)}>التخصصات <ChevronDown size={14}/></NavLink><NavLink to="/about" onClick={() => setOpen(false)}>حول المنصة</NavLink><NavLink to="/contact" onClick={() => setOpen(false)}>تواصل معنا</NavLink>
    </nav>
    <Logo/>
  </div></header>;
}

function SearchPanel() {
  const [specialty, setSpecialty] = useState("");
  const navigate = useNavigate();
  return <div className="search-panel"><label><Stethoscope size={21}/><select value={specialty} onChange={e=>setSpecialty(e.target.value)}><option value="">اختر التخصص الطبي</option>{specialties.map(s=><option key={s} value={s}>{s}</option>)}</select><ChevronDown size={17}/></label><button className="btn btn-teal search-button" onClick={()=>navigate(specialty?`/doctors?specialty=${encodeURIComponent(specialty)}`:"/specialties")}><Search size={19}/> ابحث عن طبيب</button></div>;
}

function ServiceCard({kind,title,subtitle,to}:{kind:ServiceKind,title:string,subtitle:string,to:string}) {
  const Icon = kind === "clinic" ? MapPinned : kind === "hospital" ? Hospital : Pill;
  return <Link to={to} className={`service-card service-${kind}`}><span className="service-icon"><Icon size={42}/></span><strong>{title}</strong><small>{subtitle}</small><span className="service-arrow"><ArrowLeft size={18}/></span></Link>;
}

function BreathingArt() {
  return <div className="hero-art" aria-label="رمز MinyaCare الطبي"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="glass-orb orb-top"><Stethoscope size={68}/></div><div className="glass-orb orb-left"><Hospital size={72}/></div><div className="glass-orb orb-right"><Pill size={66}/></div><motion.div className="heart-core" animate={{scale:[1,1.045,1],filter:["drop-shadow(0 0 12px #35e8ec)","drop-shadow(0 0 28px #35e8ec)","drop-shadow(0 0 12px #35e8ec)"]}} transition={{duration:3.8,repeat:Infinity,ease:"easeInOut"}}><HeartPulse size={105}/></motion.div><span className="plus plus-one">+</span><span className="plus plus-two">+</span><span className="plus plus-three">+</span></div>;
}

function Home() {
  return <main className="home-page"><section className="hero"><div className="hero-shape shape-one"/><div className="hero-shape shape-two"/><div className="container hero-inner">
    <div className="hero-copy"><div className="hero-eyebrow"><span className="location-pill">المنيا <MapPin size={17}/></span><span>منصة طبية متكاملة تغطي بلدنا</span><HeartPulse size={30}/></div><h1>كل دكاترة المنيا<br/><em>في مكان واحد</em></h1><p className="hero-subtitle">ابحث .. احجز .. واعتني بصحتك بكل سهولة</p>
      <div className="services-row"><ServiceCard kind="pharmacy" title="أقرب صيدلية" subtitle="اعثر على أقرب صيدلية لك" to="/nearby/pharmacy"/><ServiceCard kind="clinic" title="أقرب عيادة" subtitle="اعثر على العيادات القريبة منك" to="/nearby/clinic"/><ServiceCard kind="hospital" title="أقرب مستشفى" subtitle="ابحث عن المستشفيات القريبة" to="/nearby/hospital"/></div>
      <SearchPanel/>
      <div className="trust-strip"><div><ShieldCheck/><b>بيانات آمنة<br/>وموثوقة</b></div><i/><div><Zap/><b>حجز سريع<br/>في دقائق</b></div><i/><div><Headphones/><b>دعم فني<br/>على مدار الساعة</b></div></div>
    </div><BreathingArt/>
  </div><div className="landmark-photo"/><div className="landmark-caption"><span>المنيا.. أقرب إليك <MapPin size={21}/></span></div><div className="bottom-wave"/></section>
    <section className="specialty-preview container"><div className="section-title"><span>اكتشف التخصصات</span><h2>اختار التخصص المناسب ليك</h2><p>ابدأ رحلتك الصحية من خلال التخصص الطبي.</p></div><div className="specialty-grid">{specialties.slice(0,8).map((s,i)=>{const Icon=specialtyIcons[i];return <Link className="specialty-tile" to={`/doctors?specialty=${encodeURIComponent(s)}`} key={s}><span><Icon size={25}/></span><b>{s}</b><small>استكشف التخصص <ArrowLeft size={13}/></small></Link>})}</div></section>
    <section className="premium-band"><div className="container premium-inner"><div><span className="premium-kicker"><Star size={17} fill="currentColor"/> MinyaCare Premium</span><h2>طبيب مميز.. ظهور أوضح</h2><p>مساحة مخصصة للأطباء المعتمدين الراغبين في إبراز ملفاتهم على المنصة.</p></div><Link to="/doctor-join" className="btn btn-white">انضم كطبيب <ArrowLeft size={17}/></Link></div></section>
  </main>;
}

function EmptyPage({title,description,icon:Icon=CircleHelp}:{title:string,description:string,icon?:typeof Search}) {
  return <div className="empty-state"><span><Icon size={34}/></span><h2>{title}</h2><p>{description}</p></div>;
}

function DoctorsPage() {
  const params = new URLSearchParams(window.location.search);
  const [specialty,setSpecialty]=useState(params.get("specialty")||"");
  return <main className="container page-shell"><div className="page-heading"><span className="eyebrow">دليل MinyaCare</span><h1>الأطباء</h1><p>اختر التخصص للوصول إلى الأطباء المعتمدين.</p></div><div className="filter-card"><label><Stethoscope/><select value={specialty} onChange={e=>setSpecialty(e.target.value)}><option value="">كل التخصصات</option>{specialties.map(s=><option key={s}>{s}</option>)}</select></label><button className="btn btn-teal" onClick={()=>window.history.replaceState({},"",specialty?`/doctors?specialty=${encodeURIComponent(specialty)}`:"/doctors")}>تطبيق التخصص</button></div><EmptyPage title="لا يوجد أطباء مضافون حتى الآن" description="سيظهر هنا الأطباء بعد مراجعة طلبات الانضمام واعتماد ملفاتهم." icon={Stethoscope}/></main>;
}

function SpecialtiesPage(){return <main className="container page-shell"><div className="page-heading"><span className="eyebrow">التخصصات الطبية</span><h1>اختر تخصصك</h1><p>تصفح التخصصات المتاحة على MinyaCare.</p></div><div className="specialty-grid specialty-grid-page">{specialties.map((s,i)=>{const Icon=specialtyIcons[i];return <Link className="specialty-tile" to={`/doctors?specialty=${encodeURIComponent(s)}`} key={s}><span><Icon size={26}/></span><b>{s}</b><small>عرض الأطباء <ArrowLeft size={13}/></small></Link>})}</div></main>}

function NearbyPage({kind="clinic"}:{kind?:ServiceKind}){const [permission,setPermission]=useState("idle");const names:Record<ServiceKind,string>={clinic:"العيادات القريبة",hospital:"المستشفيات القريبة",pharmacy:"الصيدليات القريبة"};const locate=()=>{if(!navigator.geolocation){setPermission("denied");return}navigator.geolocation.getCurrentPosition(()=>setPermission("granted"),()=>setPermission("denied"),{timeout:10000})};return <main className="container page-shell"><div className="page-heading"><span className="eyebrow">خدمات بالقرب منك</span><h1>{names[kind]}</h1><p>اسمح بالوصول إلى موقعك للبحث عن أقرب الخدمات المتاحة.</p></div><div className="nearby-panel"><div className="nearby-visual"><LocateFixed size={52}/><h2>{permission==="granted"?"تم تحديد موقعك":"اكتشف الخدمات القريبة منك"}</h2><p>{permission==="denied"?"تعذر الوصول للموقع. يمكنك المحاولة مرة أخرى من إعدادات المتصفح.":"لن نعرض نتائج أو مسافات إلا بعد إضافة بيانات مواقع موثوقة."}</p><button className="btn btn-teal" onClick={locate}><MapPin size={18}/> استخدم موقعي</button></div><div className="nearby-results"><EmptyPage title="لا توجد بيانات مواقع مضافة بعد" description="ستظهر النتائج هنا بعد إضافة الجهات الطبية ومواقعها الفعلية." icon={MapPinned}/></div></div></main>}

function AuthPage({mode="login"}:{mode?:"login"|"register"|"doctor"}){const title=mode==="login"?"تسجيل الدخول":mode==="register"?"إنشاء حساب مريض":"طلب الانضمام كطبيب";return <main className="container auth-shell"><div className="auth-card"><div className="auth-icon"><HeartPulse size={32}/></div><span className="eyebrow">أهلًا بك في MinyaCare</span><h1>{title}</h1>{mode==="doctor"?<p>املأ بياناتك لإرسال طلب مراجعة إلى إدارة المنصة.</p>:<p>{mode==="register"?"أنشئ حسابك لتتمكن من متابعة حجوزاتك.":"سجل الدخول إلى حسابك للمتابعة."}</p>}<form onSubmit={e=>e.preventDefault()}>{mode!=="login"&&<label className="field">{mode==="doctor"?"الاسم الثلاثي":"الاسم الكامل"}<input required placeholder="اكتب الاسم بالكامل"/></label>}<label className="field">رقم الهاتف<input required type="tel" inputMode="tel" placeholder="01XXXXXXXXX"/></label>{mode==="register"&&<label className="field">تاريخ الميلاد<input required type="date"/></label>}{mode==="doctor"&&<><label className="field">التخصص<select required defaultValue=""><option value="" disabled>اختر التخصص</option>{specialties.map(s=><option key={s}>{s}</option>)}</select></label><label className="field">صورة شخصية<input type="file" accept="image/*"/></label><label className="field">صورة كارنيه النقابة<input type="file" accept="image/*"/></label><label className="field">عنوان العيادة<input placeholder="عنوان العيادة"/></label><label className="field">مواعيد العمل<input placeholder="أيام وساعات العمل"/></label></>}<label className="field">كلمة المرور<input required type="password" minLength={8} placeholder="8 أحرف على الأقل"/></label><button className="btn btn-teal btn-full" type="submit">{mode==="doctor"?"إرسال طلب الانضمام":mode==="register"?"إنشاء الحساب":"تسجيل الدخول"}</button><p className="form-note">واجهة أمامية فقط: لن تُرسل البيانات أو تُحفظ قبل ربط النظام الخلفي.</p></form>{mode==="login"&&<div className="auth-links"><Link to="/register">إنشاء حساب مريض</Link><Link to="/doctor-login">دخول الطبيب</Link></div>}{mode==="register"&&<div className="auth-links"><Link to="/login">لديك حساب؟ تسجيل الدخول</Link></div>}{mode==="doctor"&&<div className="auth-links"><Link to="/doctor-login">لديك حساب طبيب؟ دخول الطبيب</Link></div>}</div></main>}

function AdminPage(){const [section,setSection]=useState("overview");const items=[{id:"overview",label:"نظرة عامة",icon:LayoutDashboard},{id:"applications",label:"طلبات الأطباء",icon:ClipboardCheck},{id:"doctors",label:"إدارة الأطباء",icon:Stethoscope},{id:"premium",label:"Premium والنجوم",icon:Star},{id:"admins",label:"المسؤولون",icon:UserPlus},{id:"settings",label:"الإعدادات",icon:LockKeyhole}];const current=items.find(x=>x.id===section)!;return <main className="container admin-shell"><aside className="admin-sidebar"><Logo/><div className="admin-label">إدارة المنصة</div>{items.map(({id,label,icon:Icon})=><button key={id} className={section===id?"admin-nav active":"admin-nav"} onClick={()=>setSection(id)}><Icon size={18}/>{label}</button>)}<Link className="admin-back" to="/">العودة للمنصة <ArrowLeft size={16}/></Link></aside><section className="admin-main"><div className="page-heading"><span className="eyebrow">لوحة تحكم الإدارة</span><h1>{current.label}</h1><p>إدارة MinyaCare والتحكم في محتوى المنصة.</p></div>{section==="premium"?<div className="admin-panel"><Star size={34}/><h2>إدارة الظهور المميز</h2><p>ستظهر هنا ملفات الأطباء المعتمدين للتحكم يدويًا في شارة Premium ومدة الاشتراك بعد ربط البيانات.</p></div>:section==="admins"?<div className="admin-panel"><UserPlus size={34}/><h2>إدارة المسؤولين</h2><p>يمكنك إضافة مسؤولين وتحديد صلاحيات كل مسؤول بعد تفعيل نظام الحسابات والصلاحيات.</p></div>:<EmptyPage title={section==="overview"?"مرحبًا بك في إدارة MinyaCare":"لا توجد بيانات حاليًا"} description="لا توجد سجلات مضافة بعد. ستظهر هنا البيانات الحقيقية بعد ربط المنصة." icon={current.icon}/>}</section></main>}

function AboutPage(){return <main className="container page-shell"><div className="page-heading"><span className="eyebrow">حول المنصة</span><h1>MinyaCare.. صحتك في مكان واحد</h1><p>منصة تهدف إلى تسهيل الوصول إلى الأطباء والخدمات الطبية في مدينة المنيا.</p></div><div className="about-panel"><HeartPulse size={48}/><h2>رعاية أقرب إليك</h2><p>نجمع التخصصات الطبية وخدمات البحث والحجز في تجربة رقمية بسيطة وواضحة لأهالي المنيا.</p></div></main>}
function ContactPage(){return <main className="container page-shell"><div className="page-heading"><span className="eyebrow">تواصل معنا</span><h1>يسعدنا تواصلك</h1><p>قنوات التواصل الرسمية ستضاف هنا عند تجهيزها.</p></div><div className="contact-empty"><Mail size={32}/><p>لم تتم إضافة بيانات تواصل حتى الآن.</p></div></main>}
function Footer(){return <footer className="footer"><div className="container footer-inner"><div><Logo/><p>منصة طبية لأهالي المنيا.</p></div><div className="footer-links"><Link to="/doctors">الأطباء</Link><Link to="/specialties">التخصصات</Link><Link to="/about">حول المنصة</Link><Link to="/contact">تواصل معنا</Link></div><span>© MinyaCare</span></div></footer>}

export default function App(){return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/doctors" element={<DoctorsPage/>}/><Route path="/specialties" element={<SpecialtiesPage/>}/><Route path="/nearby" element={<NearbyPage/>}/><Route path="/nearby/:kind" element={<NearbyRoute/>}/><Route path="/login" element={<AuthPage/>}/><Route path="/register" element={<AuthPage mode="register"/>}/><Route path="/doctor-login" element={<AuthPage/>}/><Route path="/doctor-join" element={<AuthPage mode="doctor"/>}/><Route path="/admin" element={<AdminPage/>}/><Route path="/doctor-dashboard" element={<AdminPage/>}/><Route path="/about" element={<AboutPage/>}/><Route path="/contact" element={<ContactPage/>}/><Route path="*" element={<main className="container page-shell"><EmptyPage title="الصفحة غير موجودة" description="الرابط الذي فتحته غير متاح."/></main>}/></Routes><Footer/></>}
function NearbyRoute(){const path=window.location.pathname.split("/").pop();const kind:ServiceKind=path==="hospital"?"hospital":path==="pharmacy"?"pharmacy":"clinic";return <NearbyPage kind={kind}/>}
