import { useState, useMemo } from "react";

const C = {
  primary:"#552F91",pL:"#9154B5",pBg:"#F3EDFA",
  mint:"#27B67B",mBg:"#EDFAF3",
  sky:"#01C2F3",sBg:"#E6F9FE",
  tx:"#454B4C",txS:"#6B7280",txM:"#9CA3AF",
  bg:"#F8FAFC",w:"#FFFFFF",bd:"#E2E8F0",bdS:"#F1F5F9",
  dng:"#DC2626",dBg:"#FEF2F2",wrn:"#D97706",wBg:"#FFFBEB",
  r:{s:8,m:10,l:12,x:16,f:9999},
  sh:{s:"0 1px 2px rgba(0,0,0,.04)",l:"0 4px 20px rgba(85,47,145,.08)",x:"0 10px 40px rgba(85,47,145,.12)"},
  f:"'Tajawal',system-ui,sans-serif",
};
const CLRS=["#552F91","#9154B5","#01C2F3","#27B67B","#D97706","#6366F1","#0891B2","#059669","#7C3AED","#DB2777","#EA580C","#DC2626"];
const gc=id=>{const n=typeof id==="number"?id:0;return CLRS[(n)%CLRS.length];};
const gi=n=>{const s=n.replace(/شركة|مؤسسة|مركز|معهد|منصة|للاتصالات|وتقنية|المعلومات|لتقنية|للتدريب|المحدودة/g,"").trim().split(/\s+/).filter(Boolean);return s.length>1?(s[0][0]+s[1][0]):n.substring(0,2);};

const STATUS_MAP={
  active:[1,5,8,13,18,25,33,42,57,76,91,108,142,189,221],
  expiring:[7,17,29,67,109,156,201],
  expired:[3,23,87,134,178],
};
const getSt=id=>{
  if(id==="demo")return "active";
  if(STATUS_MAP.active.includes(id))return "active";
  if(STATUS_MAP.expiring.includes(id))return "expiring";
  if(STATUS_MAP.expired.includes(id))return "expired";
  return "pending";
};
const ST_META={
  active:{l:"مؤهلة",c:C.mint,bg:C.mBg,ic:"✓"},
  expiring:{l:"قاربت الانتهاء",c:C.wrn,bg:C.wBg,ic:"⏳"},
  expired:{l:"منتهية",c:C.dng,bg:C.dBg,ic:"✗"},
  pending:{l:"قيد التأهيل",c:C.txM,bg:C.bg,ic:"…"},
};

const Ic={
  grid:z=><svg width={z||18} height={z||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>,
  bld:z=><svg width={z||18} height={z||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/></svg>,
  medal:z=><svg width={z||18} height={z||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>,
  book:z=><svg width={z||18} height={z||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
  cal:z=><svg width={z||18} height={z||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>,
  doc:z=><svg width={z||18} height={z||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
  rec:z=><svg width={z||18} height={z||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>,
  reg:z=><svg width={z||18} height={z||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>,
  srch:z=><svg width={z||16} height={z||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  mail:z=><svg width={z||14} height={z||14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
  ph:z=><svg width={z||14} height={z||14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  usr:z=><svg width={z||14} height={z||14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  bk:z=><svg width={z||14} height={z||14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>,
  ext:z=><svg width={z||13} height={z||13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>,
  x:z=><svg width={z||16} height={z||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  plus:z=><svg width={z||14} height={z||14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>,
  trash:z=><svg width={z||13} height={z||13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/></svg>,
  ai:z=><svg width={z||18} height={z||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 0-4 4v2H6a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-2V6a4 4 0 0 0-4-4Z"/><circle cx="9" cy="10" r="1"/><circle cx="15" cy="10" r="1"/></svg>,
  chev:z=><svg width={z||12} height={z||12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
  up:z=><svg width={z||16} height={z||16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>,
  chk:z=><svg width={z||14} height={z||14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  star:z=><svg width={z||14} height={z||14} viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
};

const DEMO={id:"demo",n:"شركة رؤية الإنتاج المتقدم",rep:"عبدالله محمد الزهراني",em:"info@royah-prod.sa",ph:"504567890",mgr:"أنس المالكي",nameEn:"Vision Advanced Production Co.",cr:"1010987654",vat:"300123456789003",type:"شركة ذات مسؤولية محدودة",est:"2018-03-15",city:"الرياض",emps:"26-50",exp:"8",addr:"حي العليا - طريق الملك فهد - مبنى 4521",website:"https://royah-prod.sa",linkedin:"https://linkedin.com/company/royah",repPos:"المدير التنفيذي",repEmail:"a.alzahrani@royah-prod.sa",repPhone:"504567890",bio:"شركة رائدة في صناعة المحتوى المرئي والتعليمي منذ 2018، نقدم حلولاً متكاملة في الإنتاج المرئي والتفاعلي لكبرى الجهات الحكومية والتعليمية في المملكة. حصلنا على شراكات استراتيجية مع جهات سيادية ومؤسسات تعليمية كبرى، ونعمل وفق أعلى معايير الجودة العالمية.",vision:"أن نكون الخيار الأول في إنتاج المحتوى التعليمي المرئي في المملكة والمنطقة",mission:"تقديم حلول إنتاج إبداعية ومبتكرة تواكب رؤية المملكة 2030 وتدعم التحول الرقمي في قطاع التعليم والتدريب",specs:["تصوير فيديو احترافي","بث مباشر","استوديوهات تصوير","موشن جرافيك","أنيميشن 2D","محتوى SCORM","تصميم تعليمي","إنفوجرافيك"],softwares:["Adobe Premiere","Adobe After Effects","Articulate Storyline","Adobe Illustrator","DaVinci Resolve","Cinema 4D"],capacity:"25 فيديو + 8 دروس تفاعلية شهرياً",team:[{name:"أحمد المالكي",role:"مخرج",email:"a.almalki@royah-prod.sa"},{name:"سارة الحربي",role:"مصمم تعليمي",email:"s.alharbi@royah-prod.sa"},{name:"محمد القحطاني",role:"مصور أول",email:"m.alqahtani@royah-prod.sa"},{name:"نورة السبيعي",role:"كاتب محتوى",email:"n.alsubaie@royah-prod.sa"},{name:"خالد الشمري",role:"مهندس صوت",email:"k.alshammari@royah-prod.sa"},{name:"فاطمة العمري",role:"محرر فيديو",email:"f.alamri@royah-prod.sa"}],works:[{title:"فيلم تعريفي لوزارة التعليم",client:"وزارة التعليم",url:"https://example.com/v1"},{title:"سلسلة الأمن السيبراني التوعوية",client:"الهيئة الوطنية للأمن السيبراني",url:"https://example.com/v2"},{title:"حملة رؤية 2030 التفاعلية",client:"هيئة الترفيه",url:"https://example.com/v3"},{title:"محتوى تدريبي لأرامكو",client:"أرامكو السعودية",url:"https://example.com/v4"}],partners:"وزارة التعليم، أرامكو السعودية، نيوم، هيئة الترفيه، الهيئة الملكية للجبيل وينبع",certExp:"2026-12-30",rate:4.8};

const CO=[DEMO,
{id:1,n:"إكساب المحترفة لتقنية المعلومات",rep:"شمس السليم",em:"s.alsalaeem@exab.sa",ph:"535588450",mgr:"أنس المالكي"},
{id:2,n:"شركة نظم الدوال لتقنية المعلومات",rep:"طاهر مرسي ابراهيم",em:"taher@aldawal.com",ph:"557414290",mgr:"أنس المالكي"},
{id:3,n:"شركة مستشار الخدمات لتقنية المعلومات",rep:"حمد المنصور",em:"hamad.almansour@itsc-saudi.com",ph:"",mgr:"أنس المالكي"},
{id:4,n:"مؤسسة واو الرقمية لتقنية المعلومات",rep:"عبدالقادر محمد الشيبي",em:"Qader@wowit.sa",ph:"594992733",mgr:"أنس المالكي"},
{id:5,n:"شركة لوحة الشرق الأوسط BME",rep:"منتصر",em:"m.khamaisah@bmeholding.com",ph:"548889018",mgr:"أنس المالكي"},
{id:6,n:"شركة صلني",rep:"عبيد السهلي",em:"o.alsahli@hotmail.com",ph:"544494014",mgr:"أنس المالكي"},
{id:7,n:"lenks.ai",rep:"عبدالعزيز المقبل",em:"abdulaziz@lenks.ai",ph:"505232572",mgr:""},
{id:8,n:"مركز المبتكر للتدريب",rep:"ا/منة راغب",em:"rmenna@almabtaker.com",ph:"966551206508",mgr:"أنس المالكي"},
{id:9,n:"مداد التطوير",rep:"محمد دياب",em:"m.diab@edubook.me",ph:"504108432",mgr:"أنس المالكي"},
{id:10,n:"مؤسسة المهندسين المتحدة لتقنية المعلومات",rep:"عبدالعزيز عبدالرحمن الشارخ",em:"Abdulaziz@courseat.com",ph:"504960500",mgr:"أنس المالكي"},
{id:11,n:"شركة هاد للاتصالات وتقنية المعلومات",rep:"عبدالعزيز العقيلي",em:"had@had.sa",ph:"502446660",mgr:"أنس المالكي"},
{id:12,n:"Perculus",rep:"Kağan Kanbur",em:"kagan@perculus.com",ph:"905056000000",mgr:"أنس المالكي"},
{id:13,n:"شركة تركيز حلول البرامج المحدودة",rep:"أحمد رسلان",em:"ahmad.raslan@focussoftnet.com",ph:"562598655",mgr:"أنس المالكي"},
{id:14,n:"شركة الحلول المتاحة لتقنية المعلومات",rep:"عبدالله",em:"abdullah@asolutions.sa",ph:"500846481",mgr:"أنس المالكي"},
{id:15,n:"منصة درس 360 التعليمية",rep:"حسين بن علي السعدي",em:"info@dars360.com",ph:"533215888",mgr:"أنس المالكي"},
{id:16,n:"شركة لوحة الشرق الأوسط لتقنية المعلومات",rep:"منتصر السليم",em:"M.khamaisah@bmeholding.com",ph:"548889018",mgr:"أنس المالكي"},
{id:17,n:"Jiff tech",rep:"عبدالله علي الشمراني",em:"a.alshamrani@jiff.tech",ph:"530065011",mgr:"أنس المالكي"},
{id:18,n:"منصة نبراس",rep:"محمد الغامدي",em:"m@e-tec.sa",ph:"544423354",mgr:"أنس المالكي"},
{id:19,n:"شركة فينسس العربية لتقنية المعلومات",rep:"عائشه طلال الصبحي",em:"aisha.alsobhi@vinsys.com",ph:"558622885",mgr:"أنس المالكي"},
{id:20,n:"شركة إمداد الخبرات",rep:"فيصل بن تركي بن باز",em:"Fbinbaz@ek.com.sa",ph:"538044213",mgr:"أنس المالكي"},
{id:21,n:"شركة إتقان الوطنية",rep:"بدور العتيبي",em:"budur@etqam.adu.sa",ph:"595010565",mgr:"حسين الزاهر"},
{id:22,n:"شركة موافقة للتدريب الصحي",rep:"عبدالله ملفي",em:"info@muwafaka.com",ph:"569579822",mgr:"حسين الزاهر"},
{id:23,n:"شركة أقدم للتدريب",rep:"فاطمة",em:"info@aqdim.sa",ph:"534548050",mgr:"أنس المالكي"},
{id:24,n:"مؤسسة حلول قافلة الصحراء",rep:"فواز العمار",em:"FAWAZ.ALAMMAR@GMAIL.COM",ph:"509696999",mgr:"حسين الزاهر"},
{id:25,n:"شركة نجد العالي للتدريب",rep:"يوسف العنزي",em:"yousef@njd.edu.sa",ph:"500424341",mgr:"أنس المالكي"},
{id:26,n:"مدير شركاء دادان",rep:"ثامر الصحبي",em:"talsahbi@dadan.io",ph:"559944288",mgr:"أنس المالكي"},
{id:27,n:"شركة معالج الأعمال للاتصالات وتقنية المعلومات",rep:"خالد عوض",em:"fouda@upward.sa",ph:"545217355",mgr:"حسين الزاهر"},
{id:28,n:"أجيال",rep:"زهراه المالكي",em:"zahrahalmalkii@gmail.com",ph:"502711326",mgr:"أنس المالكي"},
{id:29,n:"Maznexa",rep:"سمر بيطار",em:"Samar@maznexa.sa",ph:"",mgr:"أنس المالكي"},
{id:30,n:"معهد لبيب للتدريب",rep:"خالد المالكي",em:"hard4001@gmail.com",ph:"555601516",mgr:"حصة اليوسف"},
{id:31,n:"شركة تعليم للاستشارات و الخدمات التربوية",rep:"ياسر بكري",em:"yasserbakry0077@gmail.com",ph:"510239339",mgr:"حصة اليوسف"},
{id:32,n:"مركز المبدعون جامعه الملك عبد العزيز",rep:"اسرار الجفري",em:"mharat@almobdioon.com",ph:"",mgr:"حصة اليوسف"},
{id:33,n:"معهد علي موسى بن علي العامر للتدريب",rep:"علي جواد",em:"ali.j@nqsh-tech.com",ph:"",mgr:"حصة اليوسف"},
{id:34,n:"مؤسسة محمد جواد الفردان لتقنية المعلومات",rep:"علي جواد الفردان",em:"ali.j@nqsh-tech.com",ph:"572204751",mgr:"أنس المالكي"},
{id:35,n:"معهد العلم المتطور العالي",rep:"",em:"",ph:"",mgr:"حصة اليوسف"},
{id:36,n:"شركة الأعمال المتألقه للاتصالات وتقنية المعلومات",rep:"سعد الزهراني",em:"sparklingllcsa@gmail.com",ph:"504946206",mgr:"حصة اليوسف"},
{id:37,n:"شركة مسار التميز لتقنية المعلومات",rep:"شريف نبيل",em:"Info@masar-t.com.sa",ph:"508684795",mgr:"حصة اليوسف"},
{id:38,n:"وسم المعرفة",rep:"محمود الحسين",em:"m.alhssen2030@gmail.com",ph:"500798029",mgr:"حصة اليوسف"},
{id:39,n:"زاهد المتخصصين للإستشارات والبحوث",rep:"احمد زاهد",em:"ZAHID@EXPERTS-APP.COM",ph:"554105555",mgr:"حصة اليوسف"},
{id:40,n:"غرفة الرياض",rep:"محمد التويلي",em:"toweilaym@rdcci.org.sa",ph:"561684317",mgr:"حصة اليوسف"},
{id:41,n:"مركز مهارات واكثر للتدريب والتعليم",rep:"",em:"skillsplus10@gmail.com",ph:"539171744",mgr:"أنس المالكي"},
{id:42,n:"منصة ليرن",rep:"راكان مباركي",em:"rakan05m@gmail.com",ph:"503300923",mgr:"حصة اليوسف"},
{id:43,n:"منصة مدكر",rep:"",em:"info@moddakir.com",ph:"559525206",mgr:""},
{id:44,n:"منصة شركة سيين صاد للتدريب",rep:"",em:"shadady12@gmail.com",ph:"559590655",mgr:""},
{id:45,n:"مركز اسس القدرات للتدريب",rep:"فهد الدوسري",em:"ososquduart@gmail.com",ph:"531361046",mgr:"أنس المالكي"},
{id:46,n:"مسار التميز لتقنية المعلومات",rep:"شريف المنباوي",em:"info@masar-t.com.sa",ph:"508684795",mgr:"أنس المالكي"},
{id:47,n:"مؤسسة غيم الاعمال",rep:"",em:"ghymbusiness1@gmail.com",ph:"546912828",mgr:"أنس المالكي"},
{id:48,n:"سالم الفريدي",rep:"سالم الفريدي",em:"com.1.1.1@hotmail.com",ph:"501701717",mgr:"أنس المالكي"},
{id:49,n:"منصة سين التعليمية",rep:"ريم هزاع حمود",em:"seenedu9@gmail.com",ph:"569560666",mgr:"أنس المالكي"},
{id:50,n:"شركة ارت المعرفة للتدريب",rep:"محمد الحربي",em:"m.alharbi@arrc-sa.com",ph:"506227838",mgr:"أنس المالكي"},
{id:51,n:"منصة رائز التعليمية",rep:"عبدالله الدوسري",em:"TRMUNEER@YAHOO.COM",ph:"509967799",mgr:"أنس المالكي"},
{id:52,n:"الشؤون الأكاديمية بتجمع الأحساء الصحي",rep:"فاطمة العتيبي",em:"e2-DIO@moh.gov.sa",ph:"505928590",mgr:"حصة اليوسف"},
{id:53,n:"معهد الخيال",rep:"ناصر السعد",em:"mq404722@gmail.com",ph:"548991733",mgr:"حصة اليوسف"},
{id:54,n:"راسخ لتقنية المعلومات",rep:"حسام اشرف شاهين",em:"7ossamsh@gmail.com",ph:"565552764",mgr:"أنس المالكي"},
{id:55,n:"مركز أسس القدرات للتدريب",rep:"فهد ابراهيم الدرعان",em:"ososqudurat@gmail.com",ph:"531361046",mgr:"أنس المالكي"},
{id:56,n:"شركة رياديات",rep:"مزنة النفيعي",em:"info@riadiat.sa",ph:"505456384",mgr:"أنس المالكي"},
{id:57,n:"كن الرقمية لخدمات الأعمال",rep:"أنس عادل عبدالفتاح",em:"Anass@begroup.com.sa",ph:"",mgr:"أنس المالكي"},
{id:58,n:"QQ Assessment Platform presentation",rep:"علي لاشين",em:"Ali.lasheen@qqassessment.com",ph:"583305799",mgr:"أنس المالكي"},
{id:59,n:"شركة فرق التعلم لرعاية ذوي الإحتياجات الخاصة",rep:"محمد جواح",em:"info@farrg.com",ph:"546666450",mgr:"أنس المالكي"},
{id:60,n:"شركة محور المحتوى لتقنية المعلومات",rep:"أحمد مساعد العمار",em:"ceo@mfit.sa",ph:"يل",mgr:"أنس المالكي"},
{id:61,n:"SkillSolutions",rep:"أحمد",em:"ahmed@skillsolutions.io",ph:"535724162",mgr:"أنس المالكي"},
{id:62,n:"Hill international",rep:"مشعل القحطاني",em:"meshalalqahtani@hillintl.com",ph:"536476955",mgr:"أنس المالكي"},
{id:63,n:"مجتهد",rep:"مازن عبد المنعم الاحمدي",em:"tec.point0011@gmail.com",ph:"581105341",mgr:"أنس المالكي"},
{id:64,n:"شركة لندن للتعليم",rep:"ولاء ابراهيم",em:"walaa.ibrahim2024@gmail.com",ph:"549946460",mgr:"أنس المالكي"},
{id:65,n:"مركز الابتكار الأمثل للتدريب",rep:"عبدالرحمن المتعب",em:"eng.a.15@hotmail.com",ph:"500085055",mgr:"أنس المالكي"},
{id:66,n:"مؤسسة/ أكاديمية رعاية",rep:"د.خالد ابوحيمد",em:"moa@nalsgroup.com",ph:"505868643",mgr:"أنس المالكي"},
{id:67,n:"الضاد الرقمية لتقنية المعلومات",rep:"محمد الشمراني",em:"alshamrani.tri1@gmail.com",ph:"500364641",mgr:"حصة اليوسف"},
{id:68,n:"مركز إبداع المواهب للتدريب",rep:"أشواق العسيري",em:"afhwaq@expertfacademyfa.com",ph:"503623747",mgr:"أنس المالكي"},
{id:69,n:"منصة أنر للدروس الخصوصية",rep:"أ. محمد",em:"mohammed@anertutor.com",ph:"",mgr:"أنس المالكي"},
{id:70,n:"شركة دسر الابتكار",rep:"ناصر حسين",em:"Nasser.hussien@dosorx.com",ph:"⁦+966543087022⁩",mgr:"أنس المالكي"},
{id:71,n:"الجمعية السعودية العلمية للرعاية الصحية المنزلية",rep:"عطالله محمد العصيمي",em:"admin@sshhs.org.sa",ph:"505236439",mgr:"حصة اليوسف"},
{id:72,n:"شركة دار الجداول للنشر والتوزيع",rep:"محمود سمكري",em:"mahmood@aljadawel.sa",ph:"531904751",mgr:"أنس المالكي"},
{id:73,n:"شركة ايفوري للتدريب والاستشارات",rep:"محومد صلاح",em:"mahmoud.alsaleh@ivorytraining.com",ph:"539873560",mgr:"أنس المالكي"},
{id:74,n:"مركز ابداع المواهب",rep:"اشواق موسى",em:"a.alghammas@expertsacademysa.com",ph:"503623747",mgr:"أنس المالكي"},
{id:75,n:"ثراء للتدريب",rep:"مصطفي نبيه مراد",em:"mostafa@tharaaedu.com",ph:"570097434",mgr:"أنس المالكي"},
{id:76,n:"جامعة شقراء",rep:"محمد الرقاص",em:"mr4947@hotmail.com",ph:"505494740",mgr:"حصة اليوسف"},
{id:77,n:"شركة عصارة العالمية",rep:"رغد رامي",em:"raghad@osarh.com",ph:"537151999",mgr:"حصة اليوسف"},
{id:78,n:"منصة بنان التعليمية",rep:"حصه ستر اللحياني",em:"Hessa11seter@gmail.com",ph:"540997845",mgr:"أنس المالكي"},
{id:79,n:"شركة ناتج المستقبل لتقنية المعلومات",rep:"صالح الملاح",em:"s.mallah@natejsoft.com",ph:"549057133",mgr:"أنس المالكي"},
{id:80,n:"شركة منيف عامر عبدالله النهدي وشركاه لخدمات التعليم الأهلي وتطوير المباني",rep:"منيف عامر عبدالله النهدي",em:"abuaymun@hotmail.com",ph:"500553065",mgr:"أنس المالكي"},
{id:81,n:"فيوكلاس",rep:"احمد حسين",em:"info@viewclass.com",ph:"541866108",mgr:"أنس المالكي"},
{id:82,n:"شركة حلول قوتك لتقنية المعلومات",rep:"احمد الحربي",em:"ahmed1405@outlook.com",ph:"505518881",mgr:"حصة اليوسف"},
{id:83,n:"شركة مسارات المعرفة لتقنية المعلومات",rep:"اشواق العسيري",em:"info@kp.sa",ph:"503623747",mgr:"أنس المالكي"},
{id:84,n:"منصة مكنون",rep:"محمد عبدالله غيث",em:"alhwary@gmail.com",ph:"553323423",mgr:"أنس المالكي"},
{id:85,n:"شركة تعليمنا",rep:"رهف الشمري",em:"Rahafalshammari200@gmail.com",ph:"599886578",mgr:"أنس المالكي"},
{id:86,n:"منصة أبواب التعليمية",rep:"ندى البدنه",em:"nada.a@ext.abwaab.me",ph:"559102906",mgr:"أنس المالكي"},
{id:87,n:"اكاديمية المسواك للتدريب الصحي",rep:"رشا سعد",em:"rasha.saad@almeswak.com",ph:"545841891",mgr:"حصة اليوسف"},
{id:88,n:"شركة شور لخدمات الأعمال",rep:"محمد العنزي",em:"mohmd.nayel@gmail.com",ph:"505429074",mgr:"أنس المالكي"},
{id:89,n:"شركة حلول التجارية",rep:"محمد علي هجو",em:"mhajo@hloul.sa",ph:"500802575",mgr:"أنس المالكي"},
{id:90,n:"أكاديمية ثروة",rep:"د. محمد الباز",em:"mohammed.elbaz@tharwah.net",ph:"566561122",mgr:"حصة اليوسف"},
{id:91,n:"شركة كيان علم",rep:"منتصر الصاوي",em:"montaser@kyanalam.com",ph:"573466323",mgr:"أنس المالكي"},
{id:92,n:"مؤسسة حلول النمو لتقنية المعلومات",rep:"معاذ المبارك",em:"muathwm@gmail.com",ph:"566919666",mgr:"أنس المالكي"},
{id:93,n:"شركة كناز التنموية القابضة ( غير ربحية ) - أسم المنصة منصة كناز",rep:"عمر احمد باطهف",em:"kenaz.sa7@gmail.com",ph:":0504604422",mgr:"أنس المالكي"},
{id:94,n:"منصة توكيد",rep:"مها ال هتلان",em:"",ph:"500013297",mgr:""},
{id:95,n:"Salasah Go",rep:"جميل مشعل",em:"salasahgo@gmail.com",ph:"559500173",mgr:"حصة اليوسف"},
{id:96,n:"معهد مدينة المعرفة للقيادة والريادة للتدريب",rep:"م.هيثم السعيد",em:"hytham@mile.org",ph:"570771170",mgr:"حصة اليوسف"},
{id:97,n:"شركة توافق الحلول للاتصالات وتقنية المعلومات",rep:"يوسف رمضان العنزي",em:"",ph:"",mgr:"أنس المالكي"},
{id:98,n:"معهد أواصر المعرفة للتدريب",rep:"أحمد فاروق",em:"a.farouk@atc.edu.sa",ph:"554787893",mgr:"حصة اليوسف"},
{id:99,n:"شركة دروس التقوية",rep:"عبدالواحد غراب",em:"marwan@mediaoasisgroup.com",ph:"534648999",mgr:"حصة اليوسف"},
{id:100,n:"مركز الخطوة القادمة للتدريب",rep:"ممدوح الربيعاني",em:"-",ph:"544240650",mgr:"حصة اليوسف"},
{id:101,n:"منصة تعليمنا",rep:"رهف الشمري",em:"rahafalshammari200@gmail.com",ph:"0538129665-0599886578",mgr:"حصة اليوسف"},
{id:102,n:"شركة الجوال المتنقل الحديث",rep:"أحمد علي",em:"info@viewclass.com",ph:"541866108",mgr:"حصة اليوسف"},
{id:103,n:"شركة نطاق الاستدامة لخدمات الأعمال",rep:"وليد ابراهيم الحفظي",em:"walhefdi@sustainabilityband.com",ph:"554020474",mgr:"أنس المالكي"},
{id:104,n:"شركة حرف لتقنية المعلومات",rep:"سعد خالد",em:"S.badrah@harf.com.sa",ph:"593774744",mgr:"أنس المالكي"},
{id:105,n:"شركة اكستراماركس",rep:"ابوبكر سالم لعجم",em:"abobakr@extramarks.com",ph:"500898697",mgr:"أنس المالكي"},
{id:106,n:"درس مفهوم",rep:"ناصر الجربوع",em:"darsedu3@gmail.com",ph:"556124292",mgr:"حصة اليوسف"},
{id:107,n:"شركة الدروس التعليمية الممتعة",rep:"بندر رأفت",em:"bandar.bogary@hotmail.com",ph:"562140817",mgr:"حصة اليوسف"},
{id:108,n:"رواء التميز للتدريب",rep:"علي",em:"admin@penguin.com.sa",ph:"537766474",mgr:"حصة اليوسف"},
{id:109,n:"منصة نبراس للتدريب",rep:"",em:"OMARMOHAMMED0500@GMAIL.COM",ph:"569293947",mgr:"حصة اليوسف"},
{id:110,n:"جمعية المصدرين الصناعيين",rep:"طارق العقل",em:"tariq@exporters.sa",ph:"540478767",mgr:"حصة اليوسف"},
{id:111,n:"جامعة دار الحكمة الأهلية",rep:"عادل محمد صادق كاظم",em:"dahelearningcenter@dah.edu.sa",ph:"501200767",mgr:"حصة اليوسف"},
{id:112,n:"شركة النطاق الازرق",rep:"علي حسن علي الاسود",em:"ali.alaswad@gmail.com",ph:"97339606209",mgr:"أنس المالكي"},
{id:113,n:"سفراء النجاح (HUB IT)",rep:"عمر محمد السيد",em:"mohamed.M@hubitsa.com",ph:"533531367",mgr:""},
{id:114,n:"شركة اس ام اي اس تي",rep:"محمد النجاشي",em:"mohammed@fmistsolutions.com",ph:"558696269",mgr:"أنس المالكي"},
{id:115,n:"نبته",rep:"اسامه القرعاوي",em:"wadhfny.team@gmail.com",ph:"503615000",mgr:"أنس المالكي"},
{id:116,n:"شركة منبع الابداع لتقنية المعلومات",rep:"حسين الانصاري",em:"h.alansari@isit-sa.com",ph:"507175547",mgr:"أنس المالكي"},
{id:117,n:"شركة دربني المتحدة لتقنية المعلومات",rep:"رؤى عبد المتعالي",em:"roaa.asirri@gmail.com",ph:"593107505",mgr:"أنس المالكي"},
{id:118,n:"شركة كن الرقمية",rep:"هشام علا",em:"it@begroup.com.sa",ph:"553718127",mgr:"أنس المالكي"},
{id:119,n:"شركة الثروة لتقنية المعلومات",rep:"يزيد المحسن",em:"mohammed@lightspeedvtmena.com",ph:"966590096007",mgr:"أنس المالكي"},
{id:120,n:"الجمعيه التعاونية للتطوير وتعليم الأبحاث متعددة التخصصات",rep:"ا/خالد البارقي",em:"scape@scape-society.com",ph:"583884047",mgr:"أنس المالكي"},
{id:121,n:"شركة منبع الإبداع",rep:"حسين الأنصاري",em:"h.alansari@isit-sa.com",ph:"507175547",mgr:"أنس المالكي"},
{id:122,n:"شركة المستقبل الواعد",rep:"علي عمر",em:"mohamedkhirallah37@gmail.com",ph:"590311803",mgr:"حصة اليوسف"},
{id:123,n:"مركز الرواد التعليمي للتدريب",rep:"سامي الحربي",em:"zxt_2050@hotmail.com",ph:"554998443",mgr:"حصة اليوسف"},
{id:124,n:"منصور البراك",rep:"منصور البراك",em:"mansuralbarrak01@hotmail.com",ph:"567202000",mgr:"حصة اليوسف"},
{id:125,n:"مؤسسة علي فاضل الناصر",rep:"علي فاضل الناصر",em:"alnasserali618@gmail.com",ph:"540739231",mgr:"حصة اليوسف"},
{id:126,n:"faifa academy",rep:"حسين مشريف الفيفي",em:"abomalik2009@gmail.com",ph:"567717619",mgr:"حصة اليوسف"},
{id:127,n:"معهد اكاديمية المفخرة العالي للتدريب",rep:"ا/حفصه محمد الشريف",em:"h.tec2013@hotmail.com",ph:"506666936",mgr:"حصة اليوسف"},
{id:128,n:"خوارزميات",rep:"محمد ابراهيم الدماس",em:"alsuntaif@gmail.com",ph:"555939748",mgr:"حصة اليوسف"},
{id:129,n:"أحمد عسيري",rep:"احمد محمد عسيري",em:"a537653504@gmail.com",ph:"548605427",mgr:"حصة اليوسف"},
{id:130,n:"مساحة فكر للتدريب",rep:"فهد بن تركي الهذال",em:"i00f@hotmail.com",ph:"505741852",mgr:"حصة اليوسف"},
{id:131,n:"مؤسسة النور الامثل",rep:"منصور المروان",em:"smmarhoon@gmail.com",ph:"504800927",mgr:"حصة اليوسف"},
{id:132,n:"تقنيات الأنسجة الحيوية لتقنية المعلومات",rep:"عبدالمحسن القحطاني",em:"abdulmehsen@histo-app.com",ph:"563368274",mgr:"حصة اليوسف"},
{id:133,n:"مؤسسة بوابة المعرفة المتقدمة لتقنية نظم المعلومات",rep:"عبدالعزيز ال مساعد",em:"abdulaziz@akg.sa",ph:"560600285",mgr:"حصة اليوسف"},
{id:134,n:"تكوين هب",rep:"نديم الزهراني",em:"nadim.alzahrani@gmail.com",ph:"503071682",mgr:"حصة اليوسف"},
{id:135,n:"الغرفة التجارية الصناعية بأبها",rep:"عمر أسامة الدروبي",em:"ceo@darrebni.net",ph:"558301018",mgr:"حصة اليوسف"},
{id:136,n:"فواز الشمري",rep:"فواز الشمري",em:"alsalmani@live.com",ph:"530003579",mgr:"حصة اليوسف"},
{id:137,n:"احمد خالد المطرفي",rep:"احمد خالد المطرفي",em:"aalmtrfy003@gmail.com",ph:"591971522",mgr:"حصة اليوسف"},
{id:138,n:"مؤسسة مركز الطموح العملي للتعليم",rep:"ثامر بن معمر",em:"Thamerbintm@gmail.com",ph:"556668658",mgr:"حصة اليوسف"},
{id:139,n:"شركة سدة التفوق",rep:"ماجد العتيبي",em:"Majed.selmi@gmail.com",ph:"541111978",mgr:"حصة اليوسف"},
{id:140,n:"مؤسسة طبشور",rep:"محمد الشحات حسن",em:"mrmohamedsultan77@gmail.com",ph:"573625328",mgr:"أنس المالكي"},
{id:141,n:"مركز مشروح للتدريب",rep:"عبدالعزيز السبيعي",em:"mashroo7.live@gmail.com",ph:"547122067",mgr:"أنس المالكي"},
{id:142,n:"شركة فتيل تك لتقنية المعلومات",rep:"ضحى دعجم",em:"ddajam@fateel.tech",ph:"565834575",mgr:"أنس المالكي"},
{id:143,n:"صالح العلياني",rep:"صالح العلياني",em:"saleh99gethan@gmail.com",ph:"535080855",mgr:"حصة اليوسف"},
{id:144,n:"شركة Infosec",rep:"احمد الجهني",em:"ahmed@infosec.sa",ph:"966533188222",mgr:"أنس المالكي"},
{id:145,n:"شركة نسيج للتقنية",rep:"محمد فواز العنزي",em:"Mohammed.Alanazi@naseej.com",ph:"544333222",mgr:"نوال الحسين"},
{id:146,n:"Inknoe Pte Lte",rep:"Hebah Alsarhan",em:"hebah@inknoe.com",ph:"962799437127",mgr:"أنس المالكي"},
{id:147,n:"منصة مناهل",rep:"ايه امي ابوشال",em:"ayaabushal@gmail.com",ph:"0541528210/0565208200",mgr:"حصة اليوسف"},
{id:148,n:"فرست كونسبت",rep:"عبدالمجيد البقمي",em:"1st.concept.sa@gmail.com",ph:"551000911",mgr:"حصة اليوسف"},
{id:149,n:"شركة الطائر السابع",rep:"محمود العبيد",em:"m.obaid8669@gmail.com",ph:"545572749",mgr:"حصة اليوسف"},
{id:150,n:"مؤسسة مروان عبدالعزيز خاشقجي للتدريب",rep:"مروان خاشقجي",em:"MARWAN.654321@HOTMAIL.COM",ph:"504365571",mgr:"حصة اليوسف"},
{id:151,n:"انجاز للموارد البشرية",rep:"رغد بن يوسف",em:"r.yousef@ingaz.com.sa",ph:"593438085",mgr:"حصة اليوسف"},
{id:152,n:"xnote",rep:"محمد الثاري",em:"m.althari@gmail.com",ph:"504261781",mgr:"حصة اليوسف"},
{id:153,n:"شركة موجة النمو للتدريب",rep:"عبدالله صالح الفقيه",em:"asalfakih@growthwave-sa.com",ph:"583600700",mgr:"أنس المالكي"},
{id:154,n:"مؤسسة الانظمة الفنية المترابطة للاتصالات و تقنية المعلومات",rep:"منتصر عبدالرزاق البشير",em:"m10@hns.edu.sa",ph:"531600766",mgr:"أنس المالكي"},
{id:155,n:"lingotech",rep:"اسرار السفياني",em:"asrar418@outlook.com",ph:"533122418",mgr:"حصة اليوسف"},
{id:156,n:"بردج اد",rep:"خالد الملحم",em:"info@bridged-ai.com",ph:"553247720",mgr:"حصة اليوسف"},
{id:157,n:"metastars",rep:"آية محمد",em:"ayahmoh92@gmail.com",ph:"501702980",mgr:"حصة اليوسف"},
{id:158,n:"منصة أجيال",rep:"مشعل المالكي",em:"zahrahalmalkii@gmail.com",ph:"535085568",mgr:"حصة اليوسف"},
{id:159,n:"مكتبة المفكر الذكي",rep:"محمد بن زين بن يحي فقيه",em:"iiberlin@hotmail.com",ph:"541880400",mgr:"حصة اليوسف"},
{id:160,n:"مؤسسة الأنهار الرقمية لتقنية المعلومات",rep:"عبدالعزيز العنزي",em:"dstream.sa@gmail.com",ph:"550987711",mgr:"حصة اليوسف"},
{id:161,n:"tiaracct",rep:"ندى عبدالله المحيميد",em:"nadaalmohaimeed@gmail.com",ph:"506005605",mgr:"حصة اليوسف"},
{id:162,n:"شركة راية التطبيقات لتقنية المعلومات",rep:"عبدالله وليد الحميد",em:"awasrh@gmail.com",ph:"551151112",mgr:"حصة اليوسف"},
{id:163,n:"مكتب منصور للإستشارت التعليمية والتربوية",rep:"منصور سعيد الاحمري",em:"al2011ms@gmail.com",ph:"554228504",mgr:"حصة اليوسف"},
{id:164,n:"مؤسسة عروض المدن للتسويق الالكتروني",rep:"مشهور",em:"mashhor.sa.2030@gmail.com",ph:"530240069",mgr:"حصة اليوسف"},
{id:165,n:"المجتهد",rep:"عبدالله الموسى",em:"amam776@gmail.com",ph:"567184422",mgr:"حصة اليوسف"},
{id:166,n:"مؤسسة عوالم تي",rep:"خوله محمد الدوسري",em:"k5.3.14133@gmail.com",ph:"545929749",mgr:"حصة اليوسف"},
{id:167,n:"مؤسسة ام او فلونسي",rep:"رفعة فهادي",em:"MOHAMMED.S.ALFAHADI@GMAIL.COM",ph:"552981879",mgr:"حصة اليوسف"},
{id:168,n:"شركة نون التعليمية",rep:"محمد الضلعان",em:"s.bamasq@noonacademy.com",ph:"507620050",mgr:"حصة اليوسف"},
{id:169,n:"مركز هدف العالمية للتدريب",rep:"أريج العوفي",em:"HADF.MS@GMAIL.COM",ph:"583695535",mgr:"حصة اليوسف"},
{id:170,n:"luminary mind",rep:"صالح حسين صالح السفياني",em:"saleh09906@gmail.com",ph:"531337796",mgr:"حصة اليوسف"},
{id:171,n:"Gulf Forums",rep:"Mohamad Alenezi",em:"dr@gulf-forums.com",ph:"558466618",mgr:"أنس المالكي"},
{id:172,n:"منصة مينا",rep:"عائض الاحمري",em:"ayedalahmary1@gmail.com",ph:"598188005",mgr:"أنس المالكي"},
{id:173,n:"Piotr Mrozinski",rep:"-",em:"piotr-mrozinski@pluralsight.com",ph:"35386024",mgr:"أنس المالكي"},
{id:174,n:"ملقن للتقنيات التعليمية",rep:"سلطان حمدان",em:"ssass_200@hotmail.com",ph:"565885284",mgr:"حصة اليوسف"},
{id:175,n:"محمد الفهادي",rep:"محمد الفهادي",em:"mohammed.s.alfahadi@gmail.com",ph:"552981879",mgr:"حصة اليوسف"},
{id:176,n:"مؤسسة لقمان الأبداع",rep:"أحمد البقمي",em:"mktblqman@gmail.com",ph:"569063264",mgr:"حصة اليوسف"},
{id:177,n:"سعد مازن حماد",rep:"سعد مازن حماد",em:"saadhammad@gmail.com",ph:"553275654",mgr:"حصة اليوسف"},
{id:178,n:"منصة إيوان العباقرة",rep:"نهى فايز الدوسري",em:"nfnfww2@gmail.com",ph:"508571495",mgr:"حصة اليوسف"},
{id:179,n:"توبي",rep:"يوسف بدرالدين عوض الله طه",em:"social@mahed.net",ph:"548108994",mgr:"أنس المالكي"},
{id:180,n:"dr.mirza",rep:"احمد عبدالرحمن",em:"dr.mirza-m@hotmail.com",ph:"535820156",mgr:"أنس المالكي"},
{id:181,n:"EBS Dx",rep:"رهف الحرازي",em:"r.alharazi@ebs.edu.sa",ph:"⁦+966599928836⁩",mgr:"نوال الحسين"},
{id:182,n:"LXERA",rep:"نوره القرشي",em:"noura.n@anascogroup.com",ph:"500431274",mgr:"أنس المالكي"},
{id:183,n:"معهد مستقبل الأعمال والتكنولوجيا",rep:"حورية العتيبي",em:"admin@fbt.edu.sa",ph:"56119383",mgr:"حصة اليوسف"},
{id:184,n:"لوموفاي",rep:"Mahmoud Elrweny Fatima Almasoud",em:"melrweny@lumofy.com falmasoud@lumofy.com",ph:"97338705548M:+97332089589",mgr:"نوال الحسين"},
{id:185,n:"ITWORX Education",rep:"هيثم السعيد",em:"hytham.elsaiid@itworxedu.com",ph:"57077117",mgr:"أنس المالكي"},
{id:186,n:"منصة تفوق",rep:"محسن أبو حية",em:"abdulhafeth@tafawaq.sa",ph:"569975345",mgr:"أنس المالكي"},
{id:187,n:"أكاديمية نظرة الصقر",rep:"محسن فيصل الاحمدي",em:"Faisal.Alahmadi@falconviz.com",ph:"539670093",mgr:"أنس المالكي"},
{id:188,n:"مؤسسة درس لتقنية نظم المعلومات",rep:"HUSSAIN ALI HUSSAIN MOJAN",em:"info@dars360.com",ph:"9660533215888",mgr:"أنس المالكي"},
{id:189,n:"شركة لينك دور سمارت",rep:"WEIXUAN WU",em:"wuweixuan13@gmail.com",ph:"9660544818841",mgr:"أنس المالكي"},
{id:190,n:"مركز البراعة للتدريب",rep:"OBEDALLAH FALEH A ALHARBI",em:"obedallah@gmail.com",ph:"9660550968877",mgr:"حصة اليوسف"},
{id:191,n:"أكاديمية أثر",rep:"-",em:"info@atharhubs.com",ph:"447520643194",mgr:"أنس المالكي"},
{id:192,n:"Datalexing",rep:"هديل العجلان",em:"h.alajllan@datalexing.com",ph:"550237143",mgr:"أنس المالكي"},
{id:193,n:"مركز إثراء التميز للتدريب",rep:"ABDULLAH ABDULRAHMAN I ALHUBAITER",em:"istraha@gmail.com",ph:"9660555148887",mgr:"حصة اليوسف"},
{id:194,n:"شركة فن صناعة الإبداع",rep:"HWAIDA ALI ELBASHIR ELFADL",em:"malsulami61@gmail.com",ph:"9660504487698",mgr:"حصة اليوسف"},
{id:195,n:"atomcamp Arabia",rep:"Fizza amjad",em:"fizza@atomcamp.com",ph:"923345082283+",mgr:"أنس المالكي"},
{id:196,n:"شركة رواد البرمجيات لتقنية المعلومات",rep:"IBTIHAJ ABDULLAH M ALZAHRANI",em:"halzhrani1408@gmail.com",ph:"9660556850353",mgr:"أنس المالكي"},
{id:197,n:"ولاء",rep:"WALAA AHMED HASSAN MUWLLED",em:"w.muwlled.c@elc.edu.sa",ph:"9660503204232",mgr:"أنس المالكي"},
{id:198,n:"مؤسسة مركز الرواد التعليمي للتدريب",rep:"FATIMAH ABDULLAH HAMED ALSAFARI",em:"Zxc14061@gamil.com",ph:"9660500812032",mgr:"أنس المالكي"},
{id:199,n:"ريادة الفكر للاستشارات التعليمية والتربوية",rep:"عبدالله مقنع محمد الفيفي",em:"Riyadahalfeker@gmail.com",ph:"9660505793102",mgr:"أنس المالكي"},
{id:200,n:"شركة اطار المعرفة - منصة ذهين",rep:"عبدالله سليمان الراجحي",em:"oppp7286@gmail.com البريد المسجل في النظام thaheensa@gmail.com ويرغبون بتحديثه الى",ph:"561886755",mgr:"أنس المالكي"},
{id:201,n:"شركة SkillUp",rep:"محمد الحاج",em:"mohammad.haj@skillupmena.com",ph:"⁦+966557119050⁩",mgr:"نوال الحسين"},
{id:202,n:"شركة حلول الريادة لخدمات الأعمال",rep:"RAMI MOHAMED KAMAL IBRAHIM",em:"rkamal.c@gmail.com",ph:"9660542237336",mgr:"أنس المالكي"},
{id:203,n:"إم فلوينسي",rep:"رفعة عبدالرحمن الفهادي",em:"Mohammed.s.alfahadi@gmail.com",ph:"552981879",mgr:"أنس المالكي"},
{id:204,n:"شركة تقنيات ذكي التجارية",rep:"DALAL SAUD ABDULLAH ALSHREEF",em:"nourafahad9n@gmail.com",ph:"9660559666005",mgr:"أنس المالكي"},
{id:205,n:"شركة زدني",rep:"هاني سعد",em:"hani@zednyai.com",ph:"577930789",mgr:""},
{id:206,n:"مجموعة زاد للاستثمار",rep:"هاني عبدالله السريحي",em:"hani.sa@hotmail.com",ph:"556658780",mgr:"أنس المالكي"},
{id:207,n:"شركة تاجة للتعليم",rep:"Ahmed Harb",em:"compliance@tajahdev.com fdarwazeh@tajahdev.com r.alhaj@tajahdev.com GM@eduarabia.com",ph:"Tel:+962799312320",mgr:""},
{id:208,n:"الشركة الألمانية الرقمية",rep:"عبدالرحمن قدري",em:"info@germany.sa",ph:"567518848",mgr:"أنس المالكي"},
{id:209,n:"شركة فاميلي سيرفيسز",rep:"منال حسين العنزي",em:"maannalll23@gmail.com",ph:"550665415",mgr:"أنس المالكي"},
{id:210,n:"اصرار القابضة",rep:"ابراهيم",em:"ibrahim.kiswani@israrholding.com",ph:"503914129",mgr:"أنس المالكي"},
{id:211,n:"معهد الاستشارات وحلول الاعمال -جامعة الامير سطام",rep:"بسمة الشهري",em:"b.alshahri@seize.sa",ph:"⁦+966540006497⁩",mgr:"نوال الحسين"},
{id:212,n:"شركة كليات عنيزه الاهلية",rep:"ABDULLAH SALEH O AL SHETAIWI",em:"oc@oc.edu.sa",ph:"9660556370003",mgr:"أنس المالكي"},
{id:213,n:"مركز تالنت آب للتدريب",rep:"محمد ابراهيم بن محمد العجلان",em:"9.66054E+12",ph:"satalentup@gmail.com",mgr:"حصة اليوسف"},
{id:214,n:"مؤسسة غيم الأعمال للتسويق",rep:"حاتم الجهني",em:"ghymbusiness1@gmail.com",ph:"546912828",mgr:"حصة اليوسف"},
{id:215,n:"إم أو فلوينسي",rep:"رفعة عبدالرحمن الفهادي",em:"Mohammed.s.alfahadi@gmail.com",ph:"552981879",mgr:"حصة اليوسف"},
{id:216,n:"مؤسسة أحمد مهدي هزازي",rep:"غالب عبدالله كلابي",em:"Gkelabi@gmail.com",ph:"561030021",mgr:"حصة اليوسف"},
{id:217,n:"او",rep:"السماني محمد احمد",em:"ASSMMANI24081988@GMAIL.COM",ph:"530637646",mgr:"حصة اليوسف"},
{id:218,n:"مؤسسة حمد عبدالله السريع للنشر الالكتروني",rep:"HAMAD ABDULLAH H ALSORAYAI",em:"hamad.alsorayi@gmail.com",ph:"9660504602825",mgr:"حصة اليوسف"},
{id:219,n:"شركة كرير فيرست",rep:"خالد سليمان الغنيم",em:"khalid@careerfirst.sa",ph:"555220326",mgr:"حسين الزاهر"},
{id:220,n:"شركة المقصد للتدريب",rep:"NASSER ABDULHAMID ABDULFATTAH ALI",em:"ahmed.alshadid@dtc-sa.com",ph:"9660504692081",mgr:"حصة اليوسف"},
{id:221,n:"شركة زدني آي",rep:"MAHER MOHSEN HADID ALMASRAHI",em:"info@zednyai.com",ph:"9660500061983",mgr:"حسين الزاهر"},
{id:222,n:"كليات الخليج الأهلية",rep:"MOHAMMED DHAFER MUJIB AL DUHAYYIM",em:"",ph:"9660535515457",mgr:"حسين الزاهر"},
{id:223,n:"معهد اكاديميةالتدريب النوعي العالي للتدريب فرع شركة التعليم النوعي",rep:"KHALED ABDULLAH AHMED ALHARBI",em:"magdysalem2015@gmail.com",ph:"9660578775945",mgr:"حسين الزاهر"},
{id:224,n:"شركة كاشيدا لتقنية المعلومات",rep:"HASSAN SALAHEDDINE MOURAD",em:"hmourad@kashida-learning.com",ph:"9660503899039",mgr:"حسين الزاهر"},
{id:225,n:"عصارة",rep:"ساره الدحيم",em:"sarah@osarh.com",ph:"541799960",mgr:"نوال الحسين"},
{id:226,n:"شركة التطوير الكلي لخدمات الأعمال",rep:"SAUD ABDULLAH BADAWI AYIDH",em:"Saud.ayidh@mdit.edu.sa",ph:"9660540000000",mgr:"حسين الزاهر"},
{id:227,n:"المركز المبتكر للتدريب",rep:"MENATALLA MOHAMED RAGHEB ALIAN",em:"rmenna@almabtaker.com",ph:"9660551206508",mgr:"أنس المالكي"},
{id:228,n:"شركة همتك للتجارة",rep:"BANDAR ABDULAZIZ ABDULLAH ALZAMEL",em:"bzamel@gmail.com",ph:"9660540000000",mgr:"أنس المالكي"},
{id:229,n:"معهد اكاديمية الفيصل العالمية العالي للتدريب",rep:"ABDULAZIZ ABDULKARIM SAAD ALWARTHAN",em:"gm@alfac.edu.sa",ph:"9660560000000",mgr:"حسين الزاهر"},
{id:230,n:"شركة معهد مدينة المعرفة للقيادة والريادة للتدريب شركة شخص واحد",rep:"MARWAN MOHAMMADNOORADE H FAHMIE",em:"inquiries@mile.org",ph:"",mgr:"حسين الزاهر"},
{id:231,n:"معهد العلم المتقدم للتدريب",rep:"FAISAL ABDULRHMAN S ALRASHID",em:"randa.bassam@advanced-learning.sa",ph:"9660560000000",mgr:"أنس المالكي"},
{id:232,n:"مؤسسة لينغو تيك",rep:"ASRAR HAMEED HUSSAIN ALSUFYANI",em:"asrar418@outlook.com",ph:"9660530000000",mgr:"أنس المالكي"},
{id:233,n:"شركة تطوير للخدمات التعليميةالمحدودة شركة شخص واحد",rep:"فهد بن زيد بن عبدالله البواردي",em:"falbawardi@talemia.sa",ph:"9660500000000",mgr:"حسين الزاهر"},
{id:234,n:"مركز كن للتدريب",rep:"BASSAM SALAH SALEM ATIA",em:"bassam@begroup.com.sa",ph:"9660560000000",mgr:"حسين الزاهر"},
{id:235,n:"شركة هدل للاتصالات و تقنية المعلومات",rep:"محمد فتح الرحمن عابدين",em:"mhd.abdeen@digitalplusteq.com",ph:"9660570000000",mgr:"أنس المالكي"},
{id:236,n:"شركة زون نت التقنية",rep:"HASIN SALIM M ALAHMADI",em:"Parrotabc.sa@gmail.com",ph:"9660560000000",mgr:"أنس المالكي"},
{id:237,n:"شركة دارب المتطورة لتقنية نظم المعلومات",rep:"SAUD MOHAMMED ABDULLAH BIN MOHANNA",em:"Saudmna11@gmail.com",ph:"9660540000000",mgr:"أنس المالكي"},
{id:238,n:"شركة التميز للحلول الرقمية شركة ذات المسؤولية المحدودة من شخص واحد",rep:"SUHAIR IBRAHIM EISI",em:"soheerissa1@gmail.com",ph:"9660530000000",mgr:"حسين الزاهر"},
{id:239,n:"شركة أبجد هوز للتدريب",rep:"SAMIA MOHAMMED A AL FADHLI",em:"samia@abcoms.net",ph:"samia@abcoms.net",mgr:"حسين الزاهر"},
{id:240,n:"شركة الببغاء الناطق",rep:"أ/حاسن سالم محمد",em:"parrotabc.sa@gmail.com",ph:"555506928",mgr:"حسين الزاهر"},
{id:241,n:"شركة قدراتك التعليمي",rep:"أحلام محمد",em:"info@quduratech.com",ph:"535034116",mgr:"حسين الزاهر"},
{id:242,n:"شركة أبد الإبداعية",rep:"FAISAL MOHAMMED SALEH BIN HILAL",em:"faisal@abad.life",ph:"9660510000000",mgr:"حسين الزاهر"},
{id:243,n:"شركة لين بيزنس سوليشنز",rep:"SAYED HOSNY ABDELHALEM ELSHEMY",em:"s.hosny@leansolutions.com.sa",ph:"9660550000000",mgr:"أنس المالكي"},
{id:244,n:"شركة مجالات الإبداع الدولية",rep:"ABDUSALAM SALEH MOHAMMED ALGHAMDI",em:"a.salam@sph.tv",ph:"",mgr:"أنس المالكي"},
{id:245,n:"شركة سكولير إل إم إس",rep:"ESLAM MOHAMED AYMAN BADAWY",em:"chairman@scolaire.sa",ph:"9660500000000",mgr:"أنس المالكي"},
{id:246,n:"شركة جبل عمان للنشر",rep:"SINAN FARAH QUSTANDI SWEIS",em:"sinan@japublishers.com",ph:"9660550000000",mgr:"حسين الزاهر"},
{id:247,n:"شركة ربط الأبحاث",rep:"MOHAMMED OMAR ABDULLAH ALAMODI",em:"resparlink@gmail.com",ph:"9660510000000",mgr:"أنس المالكي"},
{id:248,n:"شركة اصول التقنيات للتعليم شخص واحد",rep:"AHMED MOHAMED MOHAMED HASSAN",em:"Ahmed.hassan@osool-solutions.com",ph:"9660530000000",mgr:"حسين الزاهر"},
{id:249,n:"تدرب",rep:"عبدالرحمن الشهري",em:"abdulrahman@tadarab.com",ph:"594977704",mgr:"نوال الحسين"},
{id:250,n:"شركة سكوير كود التقنية",rep:"SALEH IBRAHEEM A ALTUWAIJRI",em:"info@scode.sa",ph:"9660560000000",mgr:"أنس المالكي"},
{id:251,n:"معهد الدراسات والخدمات الاستشاريه في جامعه الملك خالد",rep:"الدكتوره منى الشهري",em:"malshehri@kku.edu.sa",ph:"599955438",mgr:"أنس المالكي"},
{id:252,n:"شركة تي إل ليرن",rep:"BADEAH HALAL H ALKHALDI",em:"tlearn.sa@gmail.com",ph:"9660510000000",mgr:"أنس المالكي"},
{id:253,n:"مجموعة المصفوفة الذكية لخدمات الأعمال",rep:"SHARIFAH DAGHASH JABER ALHUSHAYBARI",em:"almatrix14@gmail.com",ph:"9660580000000",mgr:"أنس المالكي"},
{id:254,n:"جامعة القصيم",rep:"ABDULATIF ABDULRAHMAN F ALABDULATIF",em:"ab.alabdulatif@qu.edu.sa",ph:"9660550000000",mgr:"حسين الزاهر"},
{id:255,n:"شركة تقنيه الاتصالات المتكامله للمقاولات",rep:"ALI HUSSAIN ADI ALDAYHANI",em:"gov.dept@alibinaadi.com",ph:"9660560000000",mgr:"أنس المالكي"},
{id:256,n:"أي سكول أربيا",rep:"إبراهيم يوسف إبراهيم عبد الله",em:"ibrahim@ischooltech.com",ph:"971509000000",mgr:"حسين الزاهر"},
{id:257,n:"شركة Innosoft",rep:"أحمد آل سيف",em:"ahmad.alsaif@42.solutions",ph:"550592414",mgr:"أنس المالكي"},
{id:258,n:"مؤسسة مرتبة الشرف",rep:"فايز صالح بن سعيد الغامدي",em:"faez-s@hotmail.com",ph:"9660510000000",mgr:"أنس المالكي"},
{id:259,n:"شركة افق جديده للاستشارات الادارية",rep:"SHOAIB ABDULLAH ALI ALGARNI",em:"shgarni@hotmail.com",ph:"9660500000000",mgr:"أنس المالكي"},
{id:260,n:"شركة فايف ديجيتال سولوشنز",rep:"RAKAN MOHAMMED YAHYA MUBARAKI",em:"rakan@five.sa",ph:"9660500000000",mgr:"أنس المالكي"},
{id:261,n:"مؤسسة فينترالينك التقنية",rep:"ABDULAZEZ MAZEN A ALZAMIL",em:"aalzamil@cyberspace.com.sa",ph:"9660530000000",mgr:"أنس المالكي"},
{id:262,n:"شركة اربعة وعشرون إطار",rep:"OMAR HAMED MOHAMMED ALMUTAIRI",em:"info@24etar.com",ph:"",mgr:"حسين الزاهر"},
{id:263,n:"شركة سكيل هاوس",rep:"IBRAHIM MOHAMED SALAHELDIN ELSHARKAWY",em:"ibrahim.elsharkaawy@gmail.com",ph:"9660510000000",mgr:"حسين الزاهر"},
{id:264,n:"شركة مركز كلمن للتدريب",rep:"HASSAN HAITHAM FARHAT",em:"info@kalmon.online",ph:"9660560000000",mgr:"أنس المالكي"},
{id:265,n:"شركة ألف بي لتقنية المعلومات",rep:"RAZAN ZEYAD O ALHEKAIL",em:"razan@kcc.sa",ph:"9660510000000",mgr:"حسين الزاهر"},
{id:266,n:"مكتب التنين الأحمر للخدمات العامة",rep:"HAITHEM SAAD MOHAMMED ALSAAB",em:"info@yimnak.sa",ph:"9660500000000",mgr:"حسين الزاهر"},
{id:267,n:"شركة عصر الإمتياز للاستثمار شركة شخص واحد",rep:"ABDULLAH MOAYAD A ALTHEEB",em:"altheeb.altheeb@gmail.com",ph:"9660550000000",mgr:"أنس المالكي"},
{id:268,n:"شركة مركز أسس المعرفة للتدريب",rep:"AMNAH AHMED ALI BAKHEET",em:"hr@thechapter.sa",ph:"9660560000000",mgr:"حسين الزاهر"},
{id:269,n:"شركة المستقبل الواعد للتدريب شخص واحد",rep:"MOHAMED REDA MOHAMED KHIRALLAH",em:"mawadah1212@outlook.sa",ph:"9660540000000",mgr:"حسين الزاهر"},
{id:270,n:"مؤسسة مكتب خوارزميات للاستشارات التعليمية والتربوية",rep:"MOHAMMED IBRAHIM SALEH ALDAMMAS",em:"alsuntaif@gmail.com",ph:"9660510000000",mgr:"حسين الزاهر"},
{id:271,n:"شركة وايتلنس",rep:"AIYED MAREI A ALAMRI",em:"aiyed.alamri@wa.edu.sa",ph:"9660550000000",mgr:"حسين الزاهر"},
{id:272,n:"شركة مينا لرفع المهارات للتدريب",rep:"ALI ABDULLAH S AL GHAMDI",em:"aaghamdi@skillupmena.com",ph:"9660510000000",mgr:"حسين الزاهر"},
{id:273,n:"مركز ارتياد للتدريب",rep:"ABDULLAH ABDULAZIZ A ALHADYAN",em:"ertyad@ertyad.com",ph:"9660560000000",mgr:"حسين الزاهر"},
{id:274,n:"شركة رام الأولى للاتصالات و تقنية المعلومات",rep:"MUSAAD MOHAMMED A ALTURAIF",em:"turaifm@gmail.com",ph:"9660560000000",mgr:"أنس المالكي"},
{id:275,n:"معهد يثري العالي للتدريب",rep:"MAREM YOSAF H ALBWAQ",em:"alraed20301@gmail.com",ph:"9660500000000",mgr:"أنس المالكي"},
{id:276,n:"لكسيرا",rep:"ANAS ABDULRAHMAN S ALHAQBANI",em:"alhaqbani@msn.com",ph:"9660570000000",mgr:"أنس المالكي"},
{id:277,n:"منصة علمي",rep:"وليد العنزي",em:"wenazi683@gmail.com",ph:"597094240",mgr:"أنس المالكي"},
{id:278,n:"معهد التنمية و الخدمات الاستشارية في جامعة الأميرة نورة",rep:"الدكتورة فاطمة الحيان",em:"dcsi-vdo@pnu.edu.sa",ph:"966554000000",mgr:"نوف الخطيب"},
{id:279,n:"معهد الدراسات والخدمات الاستشارية جامعة الملك خالد",rep:"FAISAL MOHSEN AHMED ALAMRI",em:"fmoalamri@kku.edu.sa",ph:"9660570000000",mgr:"حسين الزاهر"},
{id:280,n:"مؤسسة نواف غازي المطيري",rep:"NAWAF GHAZI NAZIL ALMUTAIRI",em:"Adnan@fekirtech.com",ph:"9660532717967",mgr:"أنس المالكي"},
{id:281,n:"شركة رياديات المحدودة شركة شخص واحد",rep:"MEZNAH AWADH MUIDH ALNEFAIE",em:"Malnefaie@riadiat.sa",ph:"9660505456384",mgr:"أنس المالكي"},
{id:282,n:"مؤسسة معهد المستقبل الواعد العالي للتدريب",rep:"AESHAH MASAD SALEEM ALJOHANI",em:"washahf1411@gmail.com",ph:"9660500000000",mgr:"أنس المالكي"},
{id:283,n:"مؤسسة وتد الريادة",rep:"MALAK ABDULLAH ATIAH ALTHAGAFI",em:"malak.unv@hotmail.com",ph:"9660550000000",mgr:"أنس المالكي"},
{id:284,n:"شركة مسار فيوتشر هولدينج",rep:"EYAB ABDULAZIZ MIJWAL ALSHEHAB",em:"mijwale@hotmail.com",ph:"9660530000000",mgr:"أنس المالكي"},
{id:285,n:"شركة منصة شغوف لتقنية المعلومات",rep:"IBRAHIM ABDULLAH IBRAHIM ALKATHIRI",em:"ibrahim@studybites.ai",ph:"9660540000000",mgr:"أنس المالكي"}];

const MGRS=[...new Set(CO.map(c=>c.mgr).filter(Boolean))];
const GUIDES=[
  {title:"دليل المُنتج",desc:"دليل تفاعلي لدور المُنتج",url:"https://app.arcade.software/share/L48mzRYoKc2ZIyc4UaWX",color:C.primary,icon:"🎬"},
  {title:"دليل المصمم",desc:"دليل تفاعلي لدور المصمم",url:"https://app.arcade.software/share/1HNsxe9NB8QYwUkadi6I",color:C.pL,icon:"🎨"},
  {title:"دليل مسؤول الجهة",desc:"دليل تفاعلي لمسؤول الجهة المنفذة",url:"https://app.arcade.software/share/mmU1GjL9T3nOOC3wYKU9",color:C.mint,icon:"📋"},
];
const DNA_C=[{id:1,name:"دورة التصميم والإنتاج على منهجية DNA",hrs:"40 ساعة",mods:12},{id:2,name:"دورة تأليف المحتوى DNA",hrs:"30 ساعة",mods:8}];
const SPECS=[
  {g:"الفيديو والتصوير",items:["تصوير فيديو احترافي","بث مباشر","استوديوهات تصوير","تصوير وثائقي","تصوير المقابلات","Green Screen"]},
  {g:"الرسوم المتحركة",items:["موشن جرافيك","أنيميشن 2D","أنيميشن 3D","Whiteboard Animation"]},
  {g:"المحتوى التفاعلي",items:["محتوى SCORM","ألعاب تعليمية","محاكاة تفاعلية","تصميم تعليمي","H5P"]},
  {g:"الواقع الافتراضي",items:["واقع افتراضي VR","واقع معزز AR","جولات افتراضية 360°","3D Modeling"]},
  {g:"محتوى صوتي وبصري",items:["بودكاست","تعليق صوتي","إنفوجرافيك","تصميم جرافيك","تصميم العروض"]},
];
const SW=["Adobe Premiere","Adobe After Effects","Adobe Illustrator","Adobe Photoshop","Articulate Storyline","Adobe Captivate","Final Cut Pro","Blender","Cinema 4D","Unity","Vyond","Camtasia","DaVinci Resolve"];
const CITIES=["الرياض","جدة","الدمام","مكة المكرمة","المدينة المنورة","الخبر","الطائف","أبها","تبوك","حائل","نجران","جازان","الباحة","الجبيل","ينبع","الأحساء","القطيف","بريدة","عنيزة"];
const TYPES=["شركة ذات مسؤولية محدودة","مؤسسة فردية","شركة مساهمة","شركة شخص واحد","معهد تدريب","مركز تدريب","شركة أجنبية"];
const PRICE_LIST=[
  {srv:"فيديو تعريفي احترافي (60 ث)",pr:"5,000",unit:"للفيديو"},
  {srv:"موشن جرافيك تفاعلي (90 ث)",pr:"4,500",unit:"للفيديو"},
  {srv:"بث مباشر بكاميرات متعددة (4 ساعات)",pr:"12,000",unit:"للحدث"},
  {srv:"دورة SCORM تفاعلية (5 وحدات)",pr:"18,000",unit:"للدورة"},
  {srv:"محتوى VR/AR تجريبي",pr:"25,000",unit:"للمشروع"},
  {srv:"مونتاج وتحرير فيديو",pr:"800",unit:"لكل دقيقة"},
  {srv:"تصميم إنفوجرافيك متحرك",pr:"2,500",unit:"للقطعة"},
  {srv:"تعليق صوتي احترافي",pr:"450",unit:"للدقيقة"},
];
const PORTFOLIO_FILES=[
  {name:"كتالوج الشركة 2026",type:"PDF",size:"4.2 MB",icon:"📕"},
  {name:"أعمال مختارة - مرئي",type:"PDF",size:"12.8 MB",icon:"🎬"},
  {name:"عرض تعريفي للشركة",type:"PPTX",size:"6.5 MB",icon:"📊"},
  {name:"شهادات الجودة والاعتمادات",type:"PDF",size:"2.1 MB",icon:"🏆"},
];

const Card=({children,style,...p})=><div style={{background:C.w,border:`1px solid ${C.bd}`,borderRadius:C.r.x,boxShadow:C.sh.s,...style}} {...p}>{children}</div>;

/* ═══════ PROFESSIONAL AVATAR ═══════ */
function Av({n,id,sz=44,r}){
  const idn=id==="demo"?0:id;
  const clr=gc(idn);
  const br=r||sz*0.27;
  return <div style={{width:sz,height:sz,borderRadius:br,background:`linear-gradient(135deg,${clr}18,${clr}08)`,border:`1.5px solid ${clr}22`,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",overflow:"hidden",flexShrink:0,boxShadow:`inset 0 -2px 3px ${clr}10`}}>
    <div style={{position:"absolute",top:-sz*0.1,right:-sz*0.1,width:sz*0.5,height:sz*0.5,background:`radial-gradient(circle,${clr}28,transparent 70%)`,borderRadius:"50%"}}/>
    <div style={{position:"absolute",bottom:-sz*0.1,left:-sz*0.1,width:sz*0.35,height:sz*0.35,background:`radial-gradient(circle,${clr}15,transparent 70%)`,borderRadius:"50%"}}/>
    <div style={{fontSize:sz*0.36,fontWeight:800,color:clr,letterSpacing:-0.3,lineHeight:1,position:"relative",zIndex:1,textShadow:`0 1px 2px ${clr}10`}}>{gi(n)}</div>
  </div>;
}

export default function App(){
  const[tab,setTab]=useState("dash");
  const[sel,setSel]=useState(null);
  const[modal,setModal]=useState(null);
  const[trainees,setTrainees]=useState([""]);
  const[search,setSearch]=useState("");
  const[mgrF,setMgrF]=useState("");
  const[stF,setStF]=useState("");
  const[pg,setPg]=useState(1);
  const[view,setView]=useState("admin");
  const PP=20;

  // When switching to company view, auto-select demo profile
  const switchView=(v)=>{
    setView(v);
    if(v==="company"){setSel(CO[0]);setTab("comp");}
    else{setSel(null);setTab("dash");}
  };

  const filt=useMemo(()=>{let d=CO;if(search)d=d.filter(c=>c.n.includes(search)||(c.rep&&c.rep.includes(search))||(c.em&&c.em.includes(search)));if(mgrF)d=d.filter(c=>c.mgr===mgrF);if(stF)d=d.filter(c=>getSt(c.id)===stF);return d;},[search,mgrF,stF]);
  const paged=filt.slice((pg-1)*PP,pg*PP);
  const tp=Math.ceil(filt.length/PP);

  const navAdmin=[
    {id:"dash",ic:Ic.grid(),l:"لوحة التحكم"},
    {id:"comp",ic:Ic.bld(),l:"الشركات"},
    {id:"reg",ic:Ic.reg(),l:"تسجيل شركة"},
    {id:"cert",ic:Ic.medal(),l:"الشهادات"},
    {id:"course",ic:Ic.book(),l:"الدورات"},
    {id:"guides",ic:Ic.doc(),l:"الأدلة"},
    {id:"nom",ic:Ic.rec(),l:"الترشيحات"},
  ];
  const navCo=[
    {id:"comp",ic:Ic.bld(),l:"ملف شركتي"},
    {id:"course",ic:Ic.book(),l:"الدورات"},
    {id:"cert",ic:Ic.medal(),l:"الشهادة"},
    {id:"guides",ic:Ic.doc(),l:"الأدلة"},
  ];
  const nav=view==="admin"?navAdmin:navCo;

  return(
    <div dir="rtl" style={{fontFamily:C.f,background:C.bg,color:C.tx,minHeight:"100vh",display:"flex"}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap');*{box-sizing:border-box;margin:0}::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:${C.bd};border-radius:3px}@keyframes fi{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}@keyframes spin{to{transform:rotate(360deg)}}@keyframes pop{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}button,input,textarea,select{font-family:${C.f}}input:focus,textarea:focus,select:focus{border-color:${C.primary}!important;box-shadow:0 0 0 3px ${C.primary}15}`}</style>

      <nav style={{width:195,minHeight:"100vh",background:C.w,borderLeft:`1px solid ${C.bd}`,display:"flex",flexDirection:"column",flexShrink:0}}>
        <div style={{padding:"14px",borderBottom:`1px solid ${C.bdS}`}}>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <div style={{width:32,height:32,borderRadius:C.r.m,background:`linear-gradient(135deg,${C.primary},${C.pL})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,color:"#fff"}}>DNA</div>
            <div><div style={{fontSize:12.5,fontWeight:700}}>تأهيل الشركات</div><div style={{fontSize:9,color:C.txM}}>{view==="admin"?"منصة مركز DNA":"منظور الشركة"}</div></div>
          </div>
        </div>
        <div style={{flex:1,padding:"6px",overflow:"auto"}}>
          {nav.map(n=>{const a=tab===n.id&&(!sel||view==="company");return <button key={n.id} onClick={()=>{setTab(n.id);if(view==="admin")setSel(null);setPg(1);setSearch("")}} style={{width:"100%",display:"flex",alignItems:"center",gap:7,padding:"7px 10px",borderRadius:C.r.m,border:"none",cursor:"pointer",marginBottom:1,fontSize:11,fontWeight:a?700:500,background:a?C.pBg:"transparent",color:a?C.primary:C.txS}}>{n.ic}{n.l}</button>})}
        </div>

        {/* VIEW MODE TOGGLE */}
        <div style={{padding:"10px 8px",borderTop:`1px solid ${C.bdS}`}}>
          <div style={{fontSize:9,color:C.txM,marginBottom:4,fontWeight:600}}>المنظور:</div>
          <div style={{display:"flex",gap:3,padding:2,background:C.bg,borderRadius:C.r.m,border:`1px solid ${C.bd}`}}>
            <button onClick={()=>switchView("admin")} style={{flex:1,padding:"5px 8px",borderRadius:C.r.s,border:"none",background:view==="admin"?C.w:"transparent",color:view==="admin"?C.primary:C.txS,fontSize:10,fontWeight:700,cursor:"pointer",boxShadow:view==="admin"?C.sh.s:"none"}}>👑 أدمن</button>
            <button onClick={()=>switchView("company")} style={{flex:1,padding:"5px 8px",borderRadius:C.r.s,border:"none",background:view==="company"?C.w:"transparent",color:view==="company"?C.mint:C.txS,fontSize:10,fontWeight:700,cursor:"pointer",boxShadow:view==="company"?C.sh.s:"none"}}>🏢 شركة</button>
          </div>
        </div>
      </nav>

      <main style={{flex:1,overflow:"auto",maxHeight:"100vh"}}>
        <header style={{padding:"10px 18px",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:`1px solid ${C.bd}`,background:"rgba(255,255,255,.92)",backdropFilter:"blur(10px)",position:"sticky",top:0,zIndex:20}}>
          <div><h1 style={{fontSize:14,fontWeight:700}}>{sel?sel.n:nav.find(n=>n.id===tab)?.l}</h1><p style={{fontSize:9.5,color:C.txM,marginTop:1}}>{view==="admin"?`${CO.length} شركة · ${new Date().toLocaleDateString("ar-SA",{month:"long",day:"numeric",year:"numeric"})}`:`أهلاً، ${CO[0].rep}`}</p></div>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            {view==="company"&&<span style={{fontSize:10,padding:"4px 12px",borderRadius:C.r.f,background:C.mBg,color:C.mint,fontWeight:600}}>🏢 منظور الشركة</span>}
            <div style={{width:32,height:32,borderRadius:"50%",background:`linear-gradient(135deg,${view==="admin"?C.primary:C.mint},${view==="admin"?C.pL:"#34D399"})`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:10,fontWeight:700}}>{view==="admin"?"أ":"ش"}</div>
          </div>
        </header>
        <div style={{padding:18,animation:"fi .3s"}}>
          {sel?<Prof c={sel} back={()=>{if(view==="admin")setSel(null)}} setM={setModal} view={view}/>:
           tab==="dash"?<Dash go={setSel} setTab={setTab}/>:
           tab==="comp"?<Comps co={paged} tot={filt.length} q={search} setQ={setSearch} mf={mgrF} setMf={setMgrF} sf={stF} setSf={setStF} pg={pg} setPg={setPg} tp={tp} go={setSel}/>:
           tab==="reg"?<Register goBack={()=>setTab("comp")}/>:
           tab==="cert"?<Certs/>:tab==="course"?<Courses setM={setModal}/>:tab==="guides"?<Guides/>:tab==="nom"?<Nom/>:null}
        </div>
      </main>

      {modal&&<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.3)",zIndex:100,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(5px)"}} onClick={()=>{setModal(null);setTrainees([""])}}>
        <div onClick={e=>e.stopPropagation()} style={{width:480,maxHeight:"85vh",overflow:"auto",background:C.w,borderRadius:C.r.x,padding:20,boxShadow:C.sh.x,animation:"fi .2s"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}><h3 style={{fontSize:13,fontWeight:700}}>{modal.title}</h3><button onClick={()=>{setModal(null);setTrainees([""])}} style={{background:"none",border:"none",cursor:"pointer",color:C.txM}}>{Ic.x()}</button></div>
          {modal.type==="reg"&&<div>
            <Fld l="اسم المدرب" ph="أدخل اسم المدرب"/>
            <Fld l="البريد الإلكتروني للمدرب" ph="email@example.com" t="email"/>
            <div style={{borderTop:`1px solid ${C.bdS}`,paddingTop:10,marginBottom:6}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}><span style={{fontSize:11,fontWeight:700}}>المتدربين</span><button onClick={()=>setTrainees([...trainees,""])} style={{padding:"3px 10px",borderRadius:C.r.m,border:`1px solid ${C.primary}20`,background:C.pBg,color:C.primary,fontSize:10,fontWeight:600,cursor:"pointer"}}>{Ic.plus(11)} إضافة</button></div>
              {trainees.map((_,i)=><div key={i} style={{display:"flex",gap:6,marginBottom:5}}>
                <input placeholder={`اسم المتدرب ${i+1}`} style={{flex:1,padding:"7px 9px",borderRadius:C.r.m,border:`1px solid ${C.bd}`,background:C.bg,fontSize:11,outline:"none"}}/>
                <input placeholder="البريد" style={{flex:1,padding:"7px 9px",borderRadius:C.r.m,border:`1px solid ${C.bd}`,background:C.bg,fontSize:11,outline:"none"}}/>
                {trainees.length>1&&<button onClick={()=>setTrainees(trainees.filter((_,j)=>j!==i))} style={{width:24,height:24,borderRadius:C.r.s,border:`1px solid ${C.dng}20`,background:C.dBg,color:C.dng,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{Ic.trash()}</button>}
              </div>)}
            </div>
            <button onClick={()=>{setModal(null);setTrainees([""])}} style={{width:"100%",padding:"9px",borderRadius:C.r.m,border:"none",background:`linear-gradient(135deg,${C.primary},${C.pL})`,color:"#fff",fontSize:11.5,fontWeight:700,cursor:"pointer",marginTop:6}}>إرسال التسجيل</button>
          </div>}
          {modal.type==="meet"&&<div>
            <Fld l="اسم الجهة / الشركة" ph="أدخل اسم الجهة"/>
            <div style={{marginBottom:8}}><label style={{fontSize:10.5,color:C.txS,display:"block",marginBottom:3,fontWeight:600}}>نوع الطلب</label><div style={{display:"flex",gap:5}}>{["طلب من جهة خارجية","طلب من المركز"].map((t,i)=><button key={i} style={{flex:1,padding:"7px",borderRadius:C.r.m,border:`1px solid ${i===0?C.primary:C.bd}`,background:i===0?C.pBg:C.w,color:i===0?C.primary:C.txS,fontSize:10.5,fontWeight:600,cursor:"pointer"}}>{t}</button>)}</div></div>
            <Fld l="هدف الاجتماع" ph="مراجعة، تقييم، تجديد..."/>
            <Fld l="التاريخ المقترح" t="date"/>
            <div style={{display:"flex",gap:6,marginTop:4}}><button onClick={()=>setModal(null)} style={{flex:1,padding:"8px",borderRadius:C.r.m,border:`1px solid ${C.bd}`,background:C.w,color:C.txS,fontSize:11,cursor:"pointer",fontWeight:600}}>إلغاء</button><button onClick={()=>setModal(null)} style={{flex:1,padding:"8px",borderRadius:C.r.m,border:"none",background:`linear-gradient(135deg,${C.primary},${C.pL})`,color:"#fff",fontSize:11,fontWeight:700,cursor:"pointer"}}>إرسال</button></div>
          </div>}
        </div>
      </div>}
    </div>
  );
}

function Fld({l,ph,t}){return <div style={{marginBottom:8}}>{l&&<label style={{fontSize:10.5,color:C.txS,display:"block",marginBottom:3,fontWeight:600}}>{l}</label>}<input type={t||"text"} placeholder={ph} style={{width:"100%",padding:"7px 9px",borderRadius:C.r.m,border:`1px solid ${C.bd}`,background:C.bg,fontSize:11,outline:"none",boxSizing:"border-box"}}/></div>}

function Donut({segs,sz=130,sw=14}){
  const total=segs.reduce((a,s)=>a+s.v,0);
  const r=(sz-sw)/2;
  const ci=2*Math.PI*r;
  let off=0;
  return <svg width={sz} height={sz} style={{transform:"rotate(-90deg)"}}>
    <circle cx={sz/2} cy={sz/2} r={r} fill="none" stroke={C.bdS} strokeWidth={sw}/>
    {segs.map((s,i)=>{const len=total>0?(s.v/total)*ci:0;const dash=`${len} ${ci-len}`;const dOff=-off;off+=len;return <circle key={i} cx={sz/2} cy={sz/2} r={r} fill="none" stroke={s.c} strokeWidth={sw} strokeDasharray={dash} strokeDashoffset={dOff} strokeLinecap="butt"/>;})}
    <text x={sz/2} y={sz/2-5} textAnchor="middle" dominantBaseline="central" fill={C.tx} fontSize={sz*0.22} fontWeight="800" style={{transform:"rotate(90deg)",transformOrigin:"center"}}>{total}</text>
    <text x={sz/2} y={sz/2+15} textAnchor="middle" dominantBaseline="central" fill={C.txM} fontSize={sz*0.085} style={{transform:"rotate(90deg)",transformOrigin:"center"}}>شركة</text>
  </svg>;
}

function Dash({go,setTab}){
  const stats={active:0,expiring:0,expired:0,pending:0};
  CO.forEach(c=>{stats[getSt(c.id)]++});
  const segs=[
    {v:stats.active,c:C.mint,l:"مؤهلة"},
    {v:stats.expiring,c:C.wrn,l:"قاربت الانتهاء"},
    {v:stats.expired,c:C.dng,l:"منتهية"},
    {v:stats.pending,c:C.txM,l:"قيد التأهيل"},
  ];
  const qualPct=Math.round((stats.active/CO.length)*100);
  return <div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:14}}>
      {[{l:"إجمالي الشركات",v:CO.length,c:C.primary,bg:C.pBg},{l:"مؤهلة",v:stats.active,c:C.mint,bg:C.mBg},{l:"قاربت الانتهاء",v:stats.expiring,c:C.wrn,bg:C.wBg},{l:"قيد التأهيل",v:stats.pending,c:C.txM,bg:C.bg}].map((s,i)=><Card key={i} style={{padding:14}}><div style={{fontSize:22,fontWeight:800,color:s.c}}>{s.v}</div><div style={{fontSize:10,color:C.txM,marginTop:2}}>{s.l}</div><div style={{height:3,borderRadius:2,background:s.bg,marginTop:8}}><div style={{height:"100%",borderRadius:2,background:s.c,width:"100%"}}/></div></Card>)}
    </div>

    <div style={{display:"grid",gridTemplateColumns:"1.5fr 1fr",gap:12,marginBottom:14}}>
      <Card style={{padding:16}}>
        <h4 style={{fontSize:12.5,fontWeight:700,marginBottom:12}}>توزيع حالات التأهيل</h4>
        <div style={{display:"flex",alignItems:"center",gap:18}}>
          <Donut segs={segs}/>
          <div style={{flex:1}}>
            {segs.map((s,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"7px 0",borderBottom:i<3?`1px solid ${C.bdS}`:"none"}}>
              <div style={{width:10,height:10,borderRadius:"50%",background:s.c,flexShrink:0}}/>
              <div style={{flex:1,fontSize:11,fontWeight:600,color:C.tx}}>{s.l}</div>
              <div style={{fontSize:11.5,fontWeight:800,color:s.c}}>{s.v}</div>
              <div style={{fontSize:9.5,color:C.txM,minWidth:36,textAlign:"left"}}>{Math.round((s.v/CO.length)*100)}%</div>
            </div>)}
          </div>
        </div>
        <div style={{marginTop:14,padding:"10px 12px",borderRadius:C.r.m,background:qualPct>=70?C.mBg:qualPct>=40?C.wBg:C.dBg,border:`1px solid ${(qualPct>=70?C.mint:qualPct>=40?C.wrn:C.dng)}15`,display:"flex",alignItems:"center",gap:8}}>
          <div style={{fontSize:18}}>{qualPct>=70?"✓":qualPct>=40?"⚠":"!"}</div>
          <div style={{flex:1,fontSize:10.5,color:C.txS}}>نسبة الشركات المؤهلة من الإجمالي: <strong style={{color:qualPct>=70?C.mint:qualPct>=40?C.wrn:C.dng}}>{qualPct}%</strong></div>
        </div>
      </Card>
      <Card style={{padding:14}}>
        <h4 style={{fontSize:12,fontWeight:700,marginBottom:8}}>إجراءات سريعة</h4>
        {[{l:"تسجيل شركة جديدة",c:C.primary,t:"reg"},{l:"عرض الشركات",c:C.pL,t:"comp"},{l:"ترشيح شركة",c:C.mint,t:"nom"},{l:"الأدلة",c:C.sky,t:"guides"}].map((b,i)=><button key={i} onClick={()=>setTab(b.t)} style={{width:"100%",padding:"8px 10px",borderRadius:C.r.m,border:`1px solid ${b.c}12`,background:b.c+"06",color:b.c,fontSize:10.5,fontWeight:600,cursor:"pointer",textAlign:"right",marginBottom:3,display:"flex",alignItems:"center",gap:5}}>{Ic.chev()}{b.l}</button>)}
      </Card>
    </div>

    <h4 style={{fontSize:12,fontWeight:700,marginBottom:6}}>شركات مميزة</h4>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
      {CO.filter(c=>getSt(c.id)==="active").slice(0,6).map(c=>{const st=ST_META[getSt(c.id)];return <Card key={c.id} onClick={()=>go(c)} style={{padding:11,cursor:"pointer"}} onMouseOver={e=>e.currentTarget.style.boxShadow=C.sh.l} onMouseOut={e=>e.currentTarget.style.boxShadow=C.sh.s}>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <Av n={c.n} id={c.id} sz={36}/>
          <div style={{minWidth:0,flex:1}}><div style={{fontSize:10.5,fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.n}</div><span style={{fontSize:8.5,padding:"2px 7px",borderRadius:C.r.f,background:st.bg,color:st.c,fontWeight:600,display:"inline-block",marginTop:2}}>{st.l}</span></div>
        </div>
      </Card>})}
    </div>
  </div>;
}

function Comps({co,tot,q,setQ,mf,setMf,sf,setSf,pg,setPg,tp,go}){
  return <div>
    <div style={{display:"flex",gap:6,marginBottom:12,alignItems:"center",flexWrap:"wrap"}}>
      <div style={{flex:1,minWidth:180,position:"relative"}}><span style={{position:"absolute",right:9,top:"50%",transform:"translateY(-50%)",color:C.txM}}>{Ic.srch()}</span><input value={q} onChange={e=>{setQ(e.target.value);setPg(1)}} placeholder="بحث..." style={{width:"100%",padding:"7px 30px 7px 9px",borderRadius:C.r.m,border:`1px solid ${C.bd}`,background:C.w,fontSize:11,outline:"none",boxSizing:"border-box"}}/></div>
      <select value={sf} onChange={e=>{setSf(e.target.value);setPg(1)}} style={{padding:"7px 8px",borderRadius:C.r.m,border:`1px solid ${C.bd}`,background:C.w,fontSize:10.5,outline:"none",color:C.tx}}><option value="">كل الحالات</option>{Object.entries(ST_META).map(([k,v])=><option key={k} value={k}>{v.l}</option>)}</select>
      <select value={mf} onChange={e=>{setMf(e.target.value);setPg(1)}} style={{padding:"7px 8px",borderRadius:C.r.m,border:`1px solid ${C.bd}`,background:C.w,fontSize:10.5,outline:"none",color:C.tx}}><option value="">كل المدراء</option>{MGRS.map(m=><option key={m} value={m}>{m}</option>)}</select>
      <span style={{fontSize:10.5,color:C.txM,fontWeight:600,whiteSpace:"nowrap"}}>{tot} شركة</span>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:8}}>
      {co.map(c=>{const idn=c.id==="demo"?0:c.id;const cl=gc(idn);const st=ST_META[getSt(c.id)];return <Card key={c.id} onClick={()=>go(c)} style={{cursor:"pointer",overflow:"hidden",transition:"all .15s"}} onMouseOver={e=>{e.currentTarget.style.boxShadow=C.sh.l;e.currentTarget.style.transform="translateY(-1px)"}} onMouseOut={e=>{e.currentTarget.style.boxShadow=C.sh.s;e.currentTarget.style.transform="none"}}>
        <div style={{height:3,background:`linear-gradient(90deg,${cl},${cl}60)`}}/>
        <div style={{padding:12}}>
          <div style={{display:"flex",alignItems:"flex-start",gap:8,marginBottom:6}}>
            <Av n={c.n} id={c.id} sz={40}/>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontSize:11.5,fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.n}</div>
              {c.rep&&<div style={{fontSize:9.5,color:C.txS,marginTop:1,display:"flex",alignItems:"center",gap:2}}>{Ic.usr()}{c.rep}</div>}
            </div>
            <span style={{fontSize:9,padding:"2px 8px",borderRadius:C.r.f,background:st.bg,color:st.c,fontWeight:600,whiteSpace:"nowrap"}}>{st.l}</span>
          </div>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",fontSize:9.5,color:C.txM}}>{c.em&&<span style={{display:"flex",alignItems:"center",gap:2,maxWidth:170,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{Ic.mail()}{c.em}</span>}{c.ph&&<span style={{display:"flex",alignItems:"center",gap:2}} dir="ltr">{Ic.ph()}{c.ph}</span>}</div>
        </div>
      </Card>})}
    </div>
    {tp>1&&<div style={{display:"flex",justifyContent:"center",alignItems:"center",gap:3,marginTop:14}}>
      <button disabled={pg<=1} onClick={()=>setPg(pg-1)} style={{padding:"5px 10px",borderRadius:C.r.m,border:`1px solid ${C.bd}`,background:C.w,fontSize:10.5,cursor:pg<=1?"default":"pointer",opacity:pg<=1?.4:1}}>السابق</button>
      <span style={{fontSize:10.5,color:C.txS,padding:"0 8px"}}>{pg} / {tp}</span>
      <button disabled={pg>=tp} onClick={()=>setPg(pg+1)} style={{padding:"5px 10px",borderRadius:C.r.m,border:`1px solid ${C.bd}`,background:C.w,fontSize:10.5,cursor:pg>=tp?"default":"pointer",opacity:pg>=tp?.4:1}}>التالي</button>
    </div>}
  </div>;
}

/* ═══════ DAYS COUNTER WIDGET ═══════ */
function DaysWidget({c}){
  const st=getSt(c.id);
  let days=0,label="",color=C.txM,sublabel="";
  if(st==="active"&&c.certExp){days=Math.ceil((new Date(c.certExp)-new Date())/86400000);label="يوم متبقي";sublabel="على انتهاء الشهادة";color=days>90?C.mint:days>30?C.wrn:C.dng;}
  else if(st==="expiring"&&c.certExp){days=Math.ceil((new Date(c.certExp)-new Date())/86400000);label="يوم متبقي";sublabel="قاربت الانتهاء";color=C.wrn;}
  else if(st==="expired"){days=Math.abs(Math.ceil((new Date(c.certExp||"2025-12-01")-new Date())/86400000));label="يوم منذ الانتهاء";sublabel="بحاجة للتجديد";color=C.dng;}
  else{days=45;label="يوم في المراجعة";sublabel="قيد التأهيل";color=C.txM;}
  return <Card style={{padding:14,textAlign:"center",background:`linear-gradient(135deg,${color}08,${color}03)`,border:`1px solid ${color}18`,minWidth:140}}>
    <div style={{fontSize:9.5,color:C.txM,fontWeight:600,marginBottom:4}}>{sublabel}</div>
    <div style={{fontSize:34,fontWeight:800,color:color,lineHeight:1,marginBottom:3}}>{days}</div>
    <div style={{fontSize:9.5,color:color,fontWeight:600}}>{label}</div>
    <div style={{height:3,borderRadius:2,background:color+"15",marginTop:8,overflow:"hidden"}}>
      <div style={{height:"100%",width:`${st==="active"?Math.min(100,(days/365)*100):st==="expiring"?Math.max(20,(days/90)*100):st==="expired"?100:50}%`,background:color,borderRadius:2,transition:"width .8s"}}/>
    </div>
  </Card>;
}

function Prof({c,back,setM,view}){
  const idn=c.id==="demo"?0:c.id;
  const cl=gc(idn);
  const st=ST_META[getSt(c.id)];
  const isDemo=c.id==="demo";
  const isCo=view==="company";
  return <div>
    {!isCo&&<button onClick={back} style={{display:"flex",alignItems:"center",gap:3,background:"none",border:"none",color:C.primary,fontSize:11,cursor:"pointer",marginBottom:10,fontWeight:600}}>{Ic.bk()} العودة</button>}

    {/* Header card with days counter on the LEFT side */}
    <div style={{display:"grid",gridTemplateColumns:"auto 1fr",gap:12,marginBottom:14}}>
      <DaysWidget c={c}/>
      <Card style={{overflow:"hidden"}}>
        <div style={{height:4,background:`linear-gradient(90deg,${cl},${C.sky})`}}/>
        <div style={{padding:16}}>
          <div style={{display:"flex",alignItems:"flex-start",gap:12}}>
            <Av n={c.n} id={c.id} sz={56}/>
            <div style={{flex:1}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6,flexWrap:"wrap"}}>
                <h2 style={{fontSize:15,fontWeight:800}}>{c.n}</h2>
                <span style={{fontSize:10,padding:"3px 12px",borderRadius:C.r.f,background:st.bg,color:st.c,fontWeight:600}}>{st.l}</span>
              </div>
              {isDemo&&c.nameEn&&<div style={{fontSize:10.5,color:C.txM,marginBottom:6,direction:"ltr",textAlign:"right"}}>{c.nameEn}</div>}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5}}>
                {c.rep&&<div style={{display:"flex",alignItems:"center",gap:4,fontSize:10.5,color:C.txS}}>{Ic.usr()}<span><b style={{color:C.tx}}>المنسق:</b> {c.rep}</span></div>}
                {c.em&&<div style={{display:"flex",alignItems:"center",gap:4,fontSize:10.5,color:C.txS}}>{Ic.mail()}<span>{c.em}</span></div>}
                {c.ph&&<div style={{display:"flex",alignItems:"center",gap:4,fontSize:10.5,color:C.txS}}>{Ic.ph()}<span dir="ltr">{c.ph}</span></div>}
                {!isCo&&c.mgr&&<div style={{display:"flex",alignItems:"center",gap:4,fontSize:10.5,color:C.txS}}>{Ic.rec(14)}<span><b style={{color:C.tx}}>مدير الحساب:</b> {c.mgr}</span></div>}
                {isDemo&&c.city&&<div style={{display:"flex",alignItems:"center",gap:4,fontSize:10.5,color:C.txS}}><span>📍</span><span>{c.city}{c.addr&&` — ${c.addr}`}</span></div>}
                {isDemo&&c.cr&&<div style={{display:"flex",alignItems:"center",gap:4,fontSize:10.5,color:C.txS}}><span>🏢</span><span>السجل: {c.cr}</span></div>}
              </div>
            </div>
          </div>
          <div style={{display:"flex",gap:6,marginTop:12}}>
            <button onClick={()=>setM({type:"meet",title:"طلب اجتماع — "+c.n})} style={{padding:"7px 14px",borderRadius:C.r.m,border:"none",background:`linear-gradient(135deg,${C.primary},${C.pL})`,color:"#fff",fontSize:10.5,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",gap:3}}>{Ic.cal(14)} طلب اجتماع</button>
            {c.em&&<a href={"mailto:"+c.em} style={{padding:"7px 14px",borderRadius:C.r.m,border:`1px solid ${C.bd}`,background:C.w,color:C.tx,fontSize:10.5,fontWeight:600,textDecoration:"none",display:"flex",alignItems:"center",gap:3}}>{Ic.mail(14)} إرسال بريد</a>}
            {isDemo&&c.website&&<a href={c.website} target="_blank" rel="noopener noreferrer" style={{padding:"7px 14px",borderRadius:C.r.m,border:`1px solid ${C.bd}`,background:C.w,color:C.tx,fontSize:10.5,fontWeight:600,textDecoration:"none",display:"flex",alignItems:"center",gap:3}}>{Ic.ext()} الموقع</a>}
          </div>
        </div>
      </Card>
    </div>

    {/* Extended demo profile */}
    {isDemo&&<div>
      <Card style={{padding:18,marginBottom:12}}>
        <h4 style={{fontSize:12.5,fontWeight:700,marginBottom:8,color:C.primary}}>نبذة عن الشركة</h4>
        <p style={{fontSize:11.5,color:C.txS,lineHeight:2,marginBottom:14}}>{c.bio}</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          <div style={{padding:12,borderRadius:C.r.l,background:C.pBg,borderRight:`3px solid ${C.primary}`}}><div style={{fontSize:10.5,fontWeight:700,color:C.primary,marginBottom:3}}>الرؤية</div><div style={{fontSize:10.5,color:C.txS,lineHeight:1.9}}>{c.vision}</div></div>
          <div style={{padding:12,borderRadius:C.r.l,background:C.mBg,borderRight:`3px solid ${C.mint}`}}><div style={{fontSize:10.5,fontWeight:700,color:C.mint,marginBottom:3}}>الرسالة</div><div style={{fontSize:10.5,color:C.txS,lineHeight:1.9}}>{c.mission}</div></div>
        </div>
      </Card>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
        <Card style={{padding:14}}>
          <h4 style={{fontSize:12,fontWeight:700,marginBottom:8}}>التخصصات</h4>
          <div style={{display:"flex",flexWrap:"wrap",gap:5}}>{c.specs.map((s,i)=><span key={i} style={{padding:"3px 10px",borderRadius:C.r.f,fontSize:10,fontWeight:600,background:cl+"0E",color:cl}}>{s}</span>)}</div>
          {c.softwares&&<div style={{marginTop:12,paddingTop:10,borderTop:`1px solid ${C.bdS}`}}>
            <div style={{fontSize:10.5,fontWeight:700,marginBottom:6,color:C.txS}}>البرامج المُستخدمة</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:4}}>{c.softwares.map((s,i)=><span key={i} style={{padding:"2px 8px",borderRadius:C.r.f,fontSize:9,fontWeight:500,background:C.bg,color:C.txS,border:`1px solid ${C.bd}`}}>{s}</span>)}</div>
          </div>}
        </Card>
        <Card style={{padding:14}}>
          <h4 style={{fontSize:12,fontWeight:700,marginBottom:8}}>معلومات أساسية</h4>
          {[{l:"نوع الكيان",v:c.type},{l:"تاريخ التأسيس",v:c.est},{l:"عدد الموظفين",v:c.emps},{l:"سنوات الخبرة",v:c.exp+" سنوات"},{l:"الطاقة الإنتاجية",v:c.capacity}].map((x,i)=><div key={i} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:i<4?`1px solid ${C.bdS}`:"none",fontSize:10.5}}><span style={{color:C.txM}}>{x.l}</span><span style={{color:C.tx,fontWeight:600}}>{x.v}</span></div>)}
        </Card>
      </div>

      <Card style={{padding:14,marginBottom:12}}>
        <h4 style={{fontSize:12,fontWeight:700,marginBottom:10}}>فريق العمل ({c.team.length})</h4>
        <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:6}}>
          {c.team.map((m,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"8px 10px",borderRadius:C.r.m,background:C.bg,border:`1px solid ${C.bdS}`}}>
            <Av n={m.name} id={i+1} sz={28}/>
            <div style={{flex:1,minWidth:0}}><div style={{fontSize:10.5,fontWeight:600}}>{m.name}</div><div style={{fontSize:9.5,color:C.txM}}>{m.role}</div></div>
          </div>)}
        </div>
      </Card>

      <Card style={{padding:14,marginBottom:12}}>
        <h4 style={{fontSize:12,fontWeight:700,marginBottom:10}}>أبرز الأعمال</h4>
        <div style={{display:"grid",gap:6}}>
          {c.works.map((w,i)=><div key={i} style={{padding:"10px 12px",borderRadius:C.r.m,background:C.bg,border:`1px solid ${C.bdS}`,display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:32,height:32,borderRadius:C.r.s,background:cl+"10",display:"flex",alignItems:"center",justifyContent:"center",color:cl,flexShrink:0,fontSize:16}}>🎬</div>
            <div style={{flex:1}}><div style={{fontSize:11,fontWeight:700}}>{w.title}</div><div style={{fontSize:9.5,color:C.txM,marginTop:1}}>العميل: {w.client}</div></div>
            {w.url&&<a href={w.url} target="_blank" rel="noopener noreferrer" style={{color:C.primary,fontSize:10,fontWeight:600,textDecoration:"none",display:"flex",alignItems:"center",gap:3}}>عرض {Ic.ext()}</a>}
          </div>)}
        </div>
      </Card>

      {/* PORTFOLIO FILES */}
      <Card style={{padding:14,marginBottom:12}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <h4 style={{fontSize:12,fontWeight:700}}>📁 ملف الأعمال والمستندات</h4>
          {!isCo&&<button style={{padding:"4px 10px",borderRadius:C.r.m,border:`1px solid ${C.primary}20`,background:C.pBg,color:C.primary,fontSize:9.5,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:3}}>{Ic.up(11)} رفع جديد</button>}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:6}}>
          {PORTFOLIO_FILES.map((f,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:9,padding:"9px 11px",borderRadius:C.r.m,background:C.bg,border:`1px solid ${C.bdS}`,cursor:"pointer",transition:"all .15s"}} onMouseOver={e=>e.currentTarget.style.borderColor=cl+"30"} onMouseOut={e=>e.currentTarget.style.borderColor=C.bdS}>
            <div style={{fontSize:24}}>{f.icon}</div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontSize:10.5,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{f.name}</div>
              <div style={{fontSize:9,color:C.txM,marginTop:1}}>{f.type} · {f.size}</div>
            </div>
            <button style={{padding:"4px 8px",borderRadius:C.r.s,border:"none",background:cl+"12",color:cl,fontSize:9.5,fontWeight:600,cursor:"pointer"}}>تحميل</button>
          </div>)}
        </div>
      </Card>

      {/* PRICE LIST */}
      <Card style={{padding:14,marginBottom:12}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <h4 style={{fontSize:12,fontWeight:700}}>💰 قائمة الأسعار</h4>
          {!isCo&&<button style={{padding:"4px 10px",borderRadius:C.r.m,border:`1px solid ${C.mint}20`,background:C.mBg,color:C.mint,fontSize:9.5,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:3}}>{Ic.up(11)} تحديث القائمة</button>}
        </div>
        <div style={{display:"grid",gap:5}}>
          {PRICE_LIST.map((p,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 12px",borderRadius:C.r.m,background:i%2===0?C.bg:C.w,border:`1px solid ${C.bdS}`}}>
            <div style={{flex:1,fontSize:11,fontWeight:600,color:C.tx}}>{p.srv}</div>
            <div style={{fontSize:9.5,color:C.txM}}>{p.unit}</div>
            <div style={{fontSize:13,fontWeight:800,color:C.primary,direction:"ltr",minWidth:80,textAlign:"left"}}>{p.pr} <span style={{fontSize:9,color:C.txM,fontWeight:500}}>ر.س</span></div>
          </div>)}
        </div>
        <div style={{marginTop:10,padding:"8px 12px",borderRadius:C.r.m,background:C.pBg,fontSize:10,color:C.primary,fontWeight:600,textAlign:"center"}}>الأسعار شاملة ضريبة القيمة المضافة 15% · صالحة لمدة 30 يوماً</div>
      </Card>

      {c.partners&&<Card style={{padding:14,marginBottom:12}}>
        <h4 style={{fontSize:12,fontWeight:700,marginBottom:8}}>الشركاء والعملاء</h4>
        <div style={{display:"flex",flexWrap:"wrap",gap:5}}>{c.partners.split("،").map((p,i)=><span key={i} style={{padding:"4px 10px",borderRadius:C.r.f,fontSize:10,fontWeight:500,background:C.bg,color:C.tx,border:`1px solid ${C.bd}`}}>{p.trim()}</span>)}</div>
      </Card>}

      {/* MEETINGS HISTORY - inside profile */}
      <Card style={{padding:14}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <h4 style={{fontSize:12,fontWeight:700}}>📅 سجل الاجتماعات</h4>
          <button onClick={()=>setM({type:"meet",title:"طلب اجتماع — "+c.n})} style={{padding:"4px 10px",borderRadius:C.r.m,border:"none",background:`linear-gradient(135deg,${C.primary},${C.pL})`,color:"#fff",fontSize:9.5,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:3}}>{Ic.plus(11)} اجتماع جديد</button>
        </div>
        {[{d:"2026-04-22",p:"اجتماع تعريفي ومراجعة ملف الأعمال",st:"مكتمل",from:"المركز"},{d:"2026-05-08",p:"تقييم المحتوى التجريبي المُقدم",st:"مكتمل",from:"المركز"},{d:"2026-05-25",p:"مراجعة متطلبات التجديد",st:"قادم",from:"المركز"}].map((m,i)=><div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:i<2?`1px solid ${C.bdS}`:"none"}}>
          <div style={{width:34,height:34,borderRadius:C.r.l,background:m.st==="مكتمل"?C.mBg:C.pBg,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <div style={{fontSize:12,fontWeight:800,color:m.st==="مكتمل"?C.mint:C.primary}}>{new Date(m.d).getDate()}</div>
            <div style={{fontSize:7,color:C.txM}}>{new Date(m.d).toLocaleDateString("ar-SA",{month:"short"})}</div>
          </div>
          <div style={{flex:1}}><div style={{fontSize:10.5,fontWeight:600}}>{m.p}</div><div style={{fontSize:9,color:C.txM,marginTop:1}}>{m.from}</div></div>
          <span style={{padding:"2px 9px",borderRadius:C.r.f,fontSize:9,fontWeight:600,background:m.st==="مكتمل"?C.mBg:C.pBg,color:m.st==="مكتمل"?C.mint:C.primary}}>{m.st}</span>
        </div>)}
      </Card>
    </div>}
  </div>;
}

function Certs(){
  const stats=Object.entries(ST_META).map(([k,v])=>({...v,k,v:CO.filter(c=>getSt(c.id)===k).length}));
  return <div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:16}}>
      {stats.map((s,i)=><Card key={i} style={{padding:14,borderRight:`3px solid ${s.c}`,textAlign:"center"}}><div style={{fontSize:22,fontWeight:800,color:s.c}}>{s.v}</div><div style={{fontSize:10,color:C.txM,marginTop:2}}>{s.l}</div></Card>)}
    </div>
    <Card style={{padding:16}}>
      <div style={{background:`linear-gradient(135deg,${C.pBg},${C.sBg})`,borderRadius:C.r.l,padding:20,textAlign:"center"}}>
        <div style={{fontSize:36,marginBottom:6}}>🏆</div>
        <h3 style={{fontSize:14,fontWeight:800,color:C.primary}}>نظام الشهادات</h3>
        <p style={{fontSize:11,color:C.txS,marginTop:4,lineHeight:1.9}}>تُصدر شهادة التأهيل بعد: إكمال 50% من الفريق للدورات + اعتماد المحتوى التجريبي + مراجعة ملف الأعمال</p>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginTop:12}}>
          {[{e:"📚",t:"إكمال الدورات"},{e:"🎬",t:"المحتوى التجريبي"},{e:"📋",t:"مراجعة الملف"}].map((s,i)=><div key={i} style={{padding:10,borderRadius:C.r.m,background:C.w,border:`1px solid ${C.bd}`}}><div style={{fontSize:18,marginBottom:3}}>{s.e}</div><div style={{fontSize:10,fontWeight:600}}>{s.t}</div></div>)}
        </div>
      </div>
    </Card>
  </div>;
}

function Courses({setM}){
  return <div><div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12}}>
    {DNA_C.map(cr=><Card key={cr.id} style={{padding:16,overflow:"hidden",position:"relative"}}>
      <div style={{position:"absolute",top:-10,left:-10,width:50,height:50,borderRadius:"50%",background:cr.id===1?C.pBg:C.mBg,opacity:.4}}/>
      <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:6,position:"relative"}}><div style={{width:32,height:32,borderRadius:C.r.m,background:cr.id===1?C.pBg:C.mBg,display:"flex",alignItems:"center",justifyContent:"center",color:cr.id===1?C.primary:C.mint}}>{Ic.book()}</div><div style={{fontSize:12,fontWeight:700,flex:1}}>{cr.name}</div></div>
      <div style={{display:"flex",gap:10,fontSize:9.5,color:C.txM,marginBottom:10}}><span>⏱ {cr.hrs}</span><span>📚 {cr.mods} وحدات</span></div>
      <button onClick={()=>setM({type:"reg",title:"التسجيل في "+cr.name})} style={{width:"100%",padding:"8px",borderRadius:C.r.m,border:"none",cursor:"pointer",background:`linear-gradient(135deg,${cr.id===1?C.primary:C.mint},${cr.id===1?C.pL:C.mint}dd)`,color:"#fff",fontSize:11,fontWeight:700}}>التسجيل</button>
    </Card>)}
  </div></div>;
}

function Guides(){
  return <div><p style={{fontSize:10.5,color:C.txS,marginBottom:14}}>أدلة تفاعلية لاستخدام المنصة لكل دور</p>
  <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
    {GUIDES.map((g,i)=><Card key={i} style={{overflow:"hidden",transition:"all .2s",cursor:"pointer"}} onMouseOver={e=>{e.currentTarget.style.boxShadow=C.sh.l;e.currentTarget.style.transform="translateY(-2px)"}} onMouseOut={e=>{e.currentTarget.style.boxShadow=C.sh.s;e.currentTarget.style.transform="none"}}>
      <div style={{height:3,background:`linear-gradient(90deg,${g.color},${g.color}80)`}}/>
      <div style={{padding:16,textAlign:"center"}}><div style={{fontSize:30,marginBottom:6}}>{g.icon}</div><h4 style={{fontSize:12,fontWeight:700,marginBottom:3}}>{g.title}</h4><p style={{fontSize:10,color:C.txS,lineHeight:1.8,marginBottom:10}}>{g.desc}</p><a href={g.url} target="_blank" rel="noopener noreferrer" style={{display:"inline-flex",alignItems:"center",gap:3,padding:"6px 14px",borderRadius:C.r.m,background:g.color+"0C",color:g.color,fontSize:10,fontWeight:600,textDecoration:"none",border:`1px solid ${g.color}15`}}>فتح الدليل {Ic.ext()}</a></div>
    </Card>)}
  </div></div>;
}

function Nom(){
  const[q,setQ]=useState("");
  const[res,setRes]=useState(null);
  const[ld,setLd]=useState(false);
  const go=()=>{if(!q.trim())return;setLd(true);setTimeout(()=>{setRes([...CO].sort(()=>Math.random()-.5).slice(0,3));setLd(false);},1500);};
  const swap=(i)=>{const used=new Set(res.map(r=>r.id));const rest=CO.filter(c=>!used.has(c.id));if(!rest.length)return;const n=[...res];n[i]=rest[Math.floor(Math.random()*rest.length)];setRes(n);};
  return <div>
    <p style={{fontSize:10.5,color:C.txS,marginBottom:12,lineHeight:1.8}}>ابحث عن نوع المحتوى وسيقوم النظام بتحليل ملفات الشركات وترشيح الأنسب</p>
    <Card style={{padding:14,marginBottom:14}}>
      <div style={{display:"flex",gap:6}}>
        <div style={{flex:1,position:"relative"}}><span style={{position:"absolute",right:9,top:"50%",transform:"translateY(-50%)",color:C.txM}}>{Ic.srch()}</span><input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>e.key==="Enter"&&go()} placeholder="مثال: محتوى تفاعلي SCORM، موشن جرافيك..." style={{width:"100%",padding:"9px 30px 9px 9px",borderRadius:C.r.m,border:`1px solid ${C.bd}`,background:C.bg,fontSize:11,outline:"none",boxSizing:"border-box"}}/></div>
        <button onClick={go} disabled={!q.trim()||ld} style={{padding:"9px 16px",borderRadius:C.r.m,border:"none",background:`linear-gradient(135deg,${C.primary},${C.pL})`,color:"#fff",fontSize:11,fontWeight:700,cursor:!q.trim()?"default":"pointer",opacity:!q.trim()?.5:1,display:"flex",alignItems:"center",gap:3}}>{Ic.ai(15)} تحليل</button>
      </div>
    </Card>
    {ld&&<div style={{textAlign:"center",padding:24}}><div style={{width:32,height:32,border:`3px solid ${C.pBg}`,borderTopColor:C.primary,borderRadius:"50%",margin:"0 auto 8px",animation:"spin 1s linear infinite"}}/><div style={{fontSize:11,color:C.txS}}>يتم تحليل الملفات...</div></div>}
    {res&&!ld&&<div>
      <h4 style={{fontSize:12,fontWeight:700,marginBottom:3}}>الشركات المُرشحة</h4>
      <p style={{fontSize:9.5,color:C.txM,marginBottom:10}}>بناءً على تحليل "{q}"</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
        {res.map((c,i)=>{const cl=gc(c.id==="demo"?0:c.id);return <Card key={c.id+"-"+i} style={{overflow:"hidden"}}>
          <div style={{height:3,background:`linear-gradient(90deg,${cl},${cl}60)`}}/>
          <div style={{padding:14}}>
            <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:8}}>
              <div style={{position:"relative"}}><Av n={c.n} id={c.id} sz={38}/><span style={{position:"absolute",top:-4,right:-4,width:18,height:18,borderRadius:"50%",background:C.primary,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:800,border:`2px solid ${C.w}`}}>{i+1}</span></div>
              <div style={{flex:1,minWidth:0}}><div style={{fontSize:11,fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.n}</div>{c.rep&&<div style={{fontSize:9,color:C.txS,marginTop:1}}>{c.rep}</div>}</div>
            </div>
            {c.em&&<div style={{fontSize:9.5,color:C.txM,display:"flex",alignItems:"center",gap:2,marginBottom:2}}>{Ic.mail()}{c.em}</div>}
            <div style={{display:"flex",gap:5,marginTop:10}}>
              <button style={{flex:1,padding:"6px",borderRadius:C.r.m,border:"none",background:C.mint,color:"#fff",fontSize:10,fontWeight:700,cursor:"pointer"}}>اعتماد</button>
              <button onClick={()=>swap(i)} style={{padding:"6px 8px",borderRadius:C.r.m,border:`1px solid ${C.bd}`,background:C.w,color:C.txS,fontSize:10,fontWeight:600,cursor:"pointer"}}>تبديل</button>
            </div>
          </div>
        </Card>})}
      </div>
    </div>}
  </div>;
}

/* ═══════ COMPANY REGISTRATION ═══════ */
function Register({goBack}){
  const[step,setStep]=useState(1);
  const[done,setDone]=useState(false);
  const[copied,setCopied]=useState(false);
  const[showShare,setShowShare]=useState(false);
  const[d,setD]=useState({
    name:"",nameEn:"",cr:"",vat:"",type:"",est:"",city:"",addr:"",emps:"",exp:"",
    email:"",phone:"",website:"",linkedin:"",
    repName:"",repPos:"",repEmail:"",repPhone:"",
    bio:"",vision:"",mission:"",
    specs:[],softwares:[],capacity:"",
    team:[{name:"",role:"",email:""}],
    works:[{title:"",url:"",client:""}],
    partners:"",
    docs:{cr:null,vat:null,profile:null,priceList:null},
    agree:false,
  });
  const u=(k,v)=>setD({...d,[k]:v});
  const tg=(k,it)=>u(k,d[k].includes(it)?d[k].filter(x=>x!==it):[...d[k],it]);
  const upTeam=(i,k,v)=>{const t=[...d.team];t[i][k]=v;u("team",t)};
  const upWork=(i,k,v)=>{const w=[...d.works];w[i][k]=v;u("works",w)};

  const shareLink="https://dna-platform.elc.edu.sa/register/new";
  const shareCopy=async()=>{try{await navigator.clipboard.writeText(shareLink);setCopied(true);setTimeout(()=>setCopied(false),2000);}catch(e){}};

  const steps=[
    {n:1,t:"بيانات الشركة",ic:Ic.bld()},
    {n:2,t:"التواصل والممثل",ic:Ic.usr()},
    {n:3,t:"التخصصات",ic:Ic.star()},
    {n:4,t:"الفريق والأعمال",ic:Ic.usr()},
    {n:5,t:"المستندات والمراجعة",ic:Ic.doc()},
  ];
  const canNext=()=>{
    if(step===1) return d.name&&d.cr&&d.type&&d.city;
    if(step===2) return d.email&&d.phone&&d.repName&&d.repPos&&d.repEmail;
    if(step===3) return d.specs.length>0&&d.bio;
    if(step===4) return d.team.some(t=>t.name)&&d.works.some(w=>w.title);
    if(step===5) return d.agree;
    return true;
  };

  const fld={width:"100%",padding:"8px 10px",borderRadius:C.r.m,border:`1px solid ${C.bd}`,background:C.w,fontSize:11.5,outline:"none",boxSizing:"border-box",fontFamily:C.f,color:C.tx};
  const lbl={fontSize:11,color:C.tx,display:"block",marginBottom:4,fontWeight:600};
  const req=<span style={{color:C.dng,marginRight:2}}>*</span>;

  if(done) return <div style={{display:"flex",alignItems:"center",justifyContent:"center",padding:30}}>
    <Card style={{maxWidth:480,width:"100%",padding:30,textAlign:"center",animation:"pop .4s",border:`1px solid ${C.bd}`}}>
      <div style={{width:72,height:72,borderRadius:"50%",background:`linear-gradient(135deg,${C.mint},#34D399)`,margin:"0 auto 16px",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",boxShadow:`0 8px 20px ${C.mint}40`}}>{Ic.chk(32)}</div>
      <h2 style={{fontSize:17,fontWeight:800,marginBottom:6}}>تم إرسال طلب التسجيل!</h2>
      <p style={{fontSize:11.5,color:C.txS,lineHeight:1.9,marginBottom:18}}>شكراً لتسجيل <strong style={{color:C.primary}}>{d.name}</strong>. سيقوم فريق المراجعة بدراسة الطلب والتواصل معك خلال 5-7 أيام عمل.</p>
      <div style={{fontSize:10,color:C.txM,padding:"7px 12px",background:C.bg,borderRadius:C.r.m,display:"inline-block",marginBottom:14}}>رقم الطلب: <strong style={{color:C.primary}}>#DNA-{Math.floor(Math.random()*90000+10000)}</strong></div>
      <button onClick={goBack} style={{display:"block",width:"100%",padding:"10px",borderRadius:C.r.m,border:"none",background:`linear-gradient(135deg,${C.primary},${C.pL})`,color:"#fff",fontSize:11.5,fontWeight:700,cursor:"pointer"}}>العودة لقائمة الشركات</button>
    </Card>
  </div>;

  return <div>
    {/* SHARE FORM CARD */}
    <Card style={{padding:14,marginBottom:14,background:`linear-gradient(135deg,${C.pBg},${C.sBg}40)`,border:`1px solid ${C.primary}15`}}>
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <div style={{width:42,height:42,borderRadius:C.r.l,background:`linear-gradient(135deg,${C.primary},${C.pL})`,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:20,flexShrink:0}}>🔗</div>
        <div style={{flex:1}}>
          <div style={{fontSize:12,fontWeight:700,color:C.primary}}>مشاركة نموذج التسجيل مع الشركات</div>
          <div style={{fontSize:10,color:C.txS,marginTop:2}}>أرسل رابط النموذج للشركات لتقوم بتعبئته بنفسها</div>
        </div>
        <button onClick={()=>setShowShare(!showShare)} style={{padding:"7px 14px",borderRadius:C.r.m,border:`1px solid ${C.primary}25`,background:C.w,color:C.primary,fontSize:10.5,fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",gap:4}}>{showShare?"إخفاء":"📤 مشاركة الرابط"}</button>
      </div>
      {showShare&&<div style={{marginTop:12,paddingTop:12,borderTop:`1px solid ${C.primary}15`}}>
        <div style={{display:"flex",gap:6,marginBottom:10}}>
          <div style={{flex:1,padding:"9px 12px",borderRadius:C.r.m,background:C.w,border:`1px solid ${C.bd}`,fontSize:11,color:C.txS,direction:"ltr",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{shareLink}</div>
          <button onClick={shareCopy} style={{padding:"9px 14px",borderRadius:C.r.m,border:"none",background:copied?C.mint:`linear-gradient(135deg,${C.primary},${C.pL})`,color:"#fff",fontSize:10.5,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap",display:"flex",alignItems:"center",gap:4,transition:"all .2s"}}>{copied?<>{Ic.chk(12)} تم النسخ</>:"📋 نسخ الرابط"}</button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:6}}>
          {[{i:"✉️",l:"عبر البريد",c:C.sky},{i:"💬",l:"عبر واتساب",c:C.mint},{i:"🔗",l:"عبر LinkedIn",c:C.primary}].map((b,i)=><button key={i} style={{padding:"7px",borderRadius:C.r.m,border:`1px solid ${b.c}20`,background:b.c+"08",color:b.c,fontSize:10.5,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:4}}>{b.i} {b.l}</button>)}
        </div>
        <div style={{marginTop:10,padding:"8px 12px",borderRadius:C.r.m,background:C.w,border:`1px dashed ${C.bd}`,fontSize:9.5,color:C.txM,textAlign:"center"}}>💡 ينتهي صلاحية الرابط بعد 7 أيام من المشاركة</div>
      </div>}
    </Card>

    <button onClick={goBack} style={{display:"flex",alignItems:"center",gap:3,background:"none",border:"none",color:C.primary,fontSize:11,cursor:"pointer",marginBottom:10,fontWeight:600}}>{Ic.bk()} العودة</button>

    <Card style={{padding:"14px 12px",marginBottom:14}}>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",position:"relative"}}>
        <div style={{position:"absolute",top:16,right:16,left:16,height:2,background:C.bdS,zIndex:0}}/>
        <div style={{position:"absolute",top:16,right:16,height:2,background:`linear-gradient(90deg,${C.primary},${C.pL})`,zIndex:1,width:`calc(${((step-1)/(steps.length-1))*100}% - ${((step-1)/(steps.length-1))*32}px)`,transition:"width .4s"}}/>
        {steps.map(s=>{const dn=s.n<step,cr=s.n===step;return <div key={s.n} style={{display:"flex",flexDirection:"column",alignItems:"center",zIndex:2,flex:1}}>
          <div style={{width:32,height:32,borderRadius:"50%",background:dn||cr?`linear-gradient(135deg,${C.primary},${C.pL})`:C.w,color:dn||cr?"#fff":C.txM,border:`2px solid ${dn||cr?C.primary:C.bd}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,boxShadow:cr?`0 4px 10px ${C.primary}30`:"none"}}>{dn?Ic.chk(15):s.n}</div>
          <div style={{fontSize:9.5,fontWeight:cr?700:500,color:cr?C.primary:dn?C.tx:C.txM,marginTop:5,textAlign:"center"}}>{s.t}</div>
        </div>})}
      </div>
    </Card>

    <Card style={{padding:18,animation:"fi .3s"}} key={step}>
      {step===1&&<div>
        <h3 style={{fontSize:13,fontWeight:800,marginBottom:3}}>بيانات الشركة الأساسية</h3>
        <p style={{fontSize:10,color:C.txM,marginBottom:14}}>معلومات السجل التجاري والكيان القانوني</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          <div><label style={lbl}>اسم الشركة (عربي) {req}</label><input value={d.name} onChange={e=>u("name",e.target.value)} placeholder="مثال: شركة رؤية للإنتاج المرئي" style={fld}/></div>
          <div><label style={lbl}>اسم الشركة (إنجليزي)</label><input value={d.nameEn} onChange={e=>u("nameEn",e.target.value)} placeholder="Vision Visual Production Co." style={fld} dir="ltr"/></div>
          <div><label style={lbl}>رقم السجل التجاري {req}</label><input value={d.cr} onChange={e=>u("cr",e.target.value)} placeholder="1010xxxxxx" style={fld} maxLength={10}/></div>
          <div><label style={lbl}>الرقم الضريبي</label><input value={d.vat} onChange={e=>u("vat",e.target.value)} placeholder="300xxxxxxxxxxxxx" style={fld}/></div>
          <div><label style={lbl}>نوع الكيان {req}</label><select value={d.type} onChange={e=>u("type",e.target.value)} style={fld}><option value="">اختر</option>{TYPES.map(t=><option key={t}>{t}</option>)}</select></div>
          <div><label style={lbl}>تاريخ التأسيس</label><input type="date" value={d.est} onChange={e=>u("est",e.target.value)} style={fld}/></div>
          <div><label style={lbl}>المدينة {req}</label><select value={d.city} onChange={e=>u("city",e.target.value)} style={fld}><option value="">اختر المدينة</option>{CITIES.map(c=><option key={c}>{c}</option>)}</select></div>
          <div><label style={lbl}>عدد الموظفين</label><select value={d.emps} onChange={e=>u("emps",e.target.value)} style={fld}><option value="">اختر</option><option>1-5</option><option>6-10</option><option>11-25</option><option>26-50</option><option>51-100</option><option>أكثر من 100</option></select></div>
          <div style={{gridColumn:"1 / -1"}}><label style={lbl}>العنوان التفصيلي</label><input value={d.addr} onChange={e=>u("addr",e.target.value)} placeholder="الحي - الشارع - المبنى" style={fld}/></div>
          <div><label style={lbl}>سنوات الخبرة</label><input value={d.exp} onChange={e=>u("exp",e.target.value)} type="number" placeholder="مثال: 8" style={fld}/></div>
        </div>
      </div>}

      {step===2&&<div>
        <h3 style={{fontSize:13,fontWeight:800,marginBottom:3}}>بيانات التواصل والممثل</h3>
        <p style={{fontSize:10,color:C.txM,marginBottom:14}}>معلومات الاتصال بالشركة والشخص المسؤول</p>
        <div style={{padding:"8px 12px",borderRadius:C.r.m,background:C.pBg,marginBottom:12,fontSize:10.5,color:C.primary,fontWeight:600}}>📞 معلومات الشركة الرسمية</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
          <div><label style={lbl}>البريد الإلكتروني الرسمي {req}</label><input type="email" value={d.email} onChange={e=>u("email",e.target.value)} placeholder="info@company.com" style={fld} dir="ltr"/></div>
          <div><label style={lbl}>رقم الجوال {req}</label><input value={d.phone} onChange={e=>u("phone",e.target.value)} placeholder="05xxxxxxxx" style={fld} dir="ltr"/></div>
          <div><label style={lbl}>الموقع الإلكتروني</label><input value={d.website} onChange={e=>u("website",e.target.value)} placeholder="https://www.company.com" style={fld} dir="ltr"/></div>
          <div><label style={lbl}>رابط LinkedIn</label><input value={d.linkedin} onChange={e=>u("linkedin",e.target.value)} placeholder="https://linkedin.com/..." style={fld} dir="ltr"/></div>
        </div>
        <div style={{padding:"8px 12px",borderRadius:C.r.m,background:C.mBg,marginBottom:12,fontSize:10.5,color:C.mint,fontWeight:600}}>👤 ممثل الشركة المسؤول</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          <div><label style={lbl}>اسم الممثل {req}</label><input value={d.repName} onChange={e=>u("repName",e.target.value)} placeholder="الاسم الكامل" style={fld}/></div>
          <div><label style={lbl}>المسمى الوظيفي {req}</label><input value={d.repPos} onChange={e=>u("repPos",e.target.value)} placeholder="مدير عام / مدير تنفيذي" style={fld}/></div>
          <div><label style={lbl}>البريد المباشر {req}</label><input type="email" value={d.repEmail} onChange={e=>u("repEmail",e.target.value)} placeholder="name@company.com" style={fld} dir="ltr"/></div>
          <div><label style={lbl}>الجوال المباشر</label><input value={d.repPhone} onChange={e=>u("repPhone",e.target.value)} placeholder="05xxxxxxxx" style={fld} dir="ltr"/></div>
        </div>
      </div>}

      {step===3&&<div>
        <h3 style={{fontSize:13,fontWeight:800,marginBottom:3}}>نبذة الشركة والتخصصات</h3>
        <p style={{fontSize:10,color:C.txM,marginBottom:14}}>ما يميز الشركة في مجال الإنتاج</p>
        <label style={lbl}>نبذة عن الشركة {req}</label>
        <textarea value={d.bio} onChange={e=>u("bio",e.target.value)} placeholder="نبذة مختصرة عن الشركة..." style={{...fld,minHeight:70,resize:"vertical",marginBottom:10}}/>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
          <div><label style={lbl}>الرؤية</label><textarea value={d.vision} onChange={e=>u("vision",e.target.value)} placeholder="رؤية الشركة..." style={{...fld,minHeight:55,resize:"vertical"}}/></div>
          <div><label style={lbl}>الرسالة</label><textarea value={d.mission} onChange={e=>u("mission",e.target.value)} placeholder="رسالة الشركة..." style={{...fld,minHeight:55,resize:"vertical"}}/></div>
        </div>
        <label style={lbl}>التخصصات والمزايا التنافسية {req}</label>
        <div style={{padding:12,borderRadius:C.r.l,background:C.bg,border:`1px solid ${C.bdS}`,marginBottom:12}}>
          {SPECS.map(g=><div key={g.g} style={{marginBottom:8}}>
            <div style={{fontSize:10.5,fontWeight:700,color:C.primary,marginBottom:5}}>{g.g}</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
              {g.items.map(it=>{const on=d.specs.includes(it);return <button key={it} type="button" onClick={()=>tg("specs",it)} style={{padding:"4px 10px",borderRadius:C.r.f,border:`1px solid ${on?C.primary:C.bd}`,background:on?C.primary:C.w,color:on?"#fff":C.tx,fontSize:10,fontWeight:on?600:500,cursor:"pointer",display:"flex",alignItems:"center",gap:3}}>{on&&Ic.chk(10)}{it}</button>})}
            </div>
          </div>)}
        </div>
        <label style={lbl}>البرامج المُستخدمة</label>
        <div style={{display:"flex",flexWrap:"wrap",gap:4,marginBottom:10}}>
          {SW.map(s=>{const on=d.softwares.includes(s);return <button key={s} type="button" onClick={()=>tg("softwares",s)} style={{padding:"3px 9px",borderRadius:C.r.f,border:`1px solid ${on?C.mint:C.bd}`,background:on?C.mBg:C.w,color:on?C.mint:C.txS,fontSize:9.5,fontWeight:on?600:500,cursor:"pointer",display:"flex",alignItems:"center",gap:2}}>{on&&Ic.chk(9)}{s}</button>})}
        </div>
        <label style={lbl}>الطاقة الإنتاجية الشهرية</label>
        <input value={d.capacity} onChange={e=>u("capacity",e.target.value)} placeholder="مثال: 20 فيديو + 5 دروس تفاعلية" style={fld}/>
      </div>}

      {step===4&&<div>
        <h3 style={{fontSize:13,fontWeight:800,marginBottom:3}}>الفريق وملف الأعمال</h3>
        <p style={{fontSize:10,color:C.txM,marginBottom:14}}>أعضاء الفريق وأبرز الأعمال السابقة</p>
        <div style={{marginBottom:14}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
            <label style={lbl}>أعضاء فريق الإنتاج {req}</label>
            <button onClick={()=>u("team",[...d.team,{name:"",role:"",email:""}])} type="button" style={{padding:"4px 10px",borderRadius:C.r.m,border:`1px solid ${C.primary}20`,background:C.pBg,color:C.primary,fontSize:10,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:3}}>{Ic.plus(11)} إضافة عضو</button>
          </div>
          {d.team.map((m,i)=><div key={i} style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr auto",gap:5,marginBottom:5,padding:8,borderRadius:C.r.m,background:C.bg,border:`1px solid ${C.bdS}`}}>
            <input value={m.name} onChange={e=>upTeam(i,"name",e.target.value)} placeholder={`عضو ${i+1}`} style={{...fld,padding:"6px 8px",fontSize:10.5}}/>
            <input value={m.role} onChange={e=>upTeam(i,"role",e.target.value)} placeholder="الدور" style={{...fld,padding:"6px 8px",fontSize:10.5}}/>
            <input value={m.email} onChange={e=>upTeam(i,"email",e.target.value)} placeholder="البريد" style={{...fld,padding:"6px 8px",fontSize:10.5}} dir="ltr"/>
            {d.team.length>1&&<button onClick={()=>u("team",d.team.filter((_,j)=>j!==i))} type="button" style={{width:28,height:28,borderRadius:C.r.s,border:`1px solid ${C.dng}20`,background:C.dBg,color:C.dng,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>{Ic.trash()}</button>}
          </div>)}
        </div>
        <div style={{marginBottom:12}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
            <label style={lbl}>عينات من ملف الأعمال {req}</label>
            <button onClick={()=>u("works",[...d.works,{title:"",url:"",client:""}])} type="button" style={{padding:"4px 10px",borderRadius:C.r.m,border:`1px solid ${C.mint}20`,background:C.mBg,color:C.mint,fontSize:10,fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:3}}>{Ic.plus(11)} إضافة عمل</button>
          </div>
          {d.works.map((w,i)=><div key={i} style={{padding:8,borderRadius:C.r.m,background:C.bg,border:`1px solid ${C.bdS}`,marginBottom:5}}>
            <div style={{display:"grid",gridTemplateColumns:"2fr 1fr auto",gap:5,marginBottom:4}}>
              <input value={w.title} onChange={e=>upWork(i,"title",e.target.value)} placeholder={`عنوان العمل ${i+1}`} style={{...fld,padding:"6px 8px",fontSize:10.5}}/>
              <input value={w.client} onChange={e=>upWork(i,"client",e.target.value)} placeholder="العميل" style={{...fld,padding:"6px 8px",fontSize:10.5}}/>
              {d.works.length>1&&<button onClick={()=>u("works",d.works.filter((_,j)=>j!==i))} type="button" style={{width:28,height:28,borderRadius:C.r.s,border:`1px solid ${C.dng}20`,background:C.dBg,color:C.dng,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>{Ic.trash()}</button>}
            </div>
            <input value={w.url} onChange={e=>upWork(i,"url",e.target.value)} placeholder="رابط العمل" style={{...fld,padding:"6px 8px",fontSize:10.5}} dir="ltr"/>
          </div>)}
        </div>
        <label style={lbl}>الشركاء والعملاء السابقون</label>
        <textarea value={d.partners} onChange={e=>u("partners",e.target.value)} placeholder="مفصولة بفاصلة..." style={{...fld,minHeight:55,resize:"vertical"}}/>
      </div>}

      {step===5&&<div>
        <h3 style={{fontSize:13,fontWeight:800,marginBottom:3}}>المستندات والمراجعة النهائية</h3>
        <p style={{fontSize:10,color:C.txM,marginBottom:14}}>رفع الوثائق الرسمية ومراجعة البيانات قبل الإرسال</p>
        <label style={lbl}>المستندات المطلوبة</label>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:14}}>
          {[{k:"cr",l:"السجل التجاري",r:true},{k:"vat",l:"الشهادة الضريبية",r:false},{k:"profile",l:"ملف تعريف الشركة (PDF)",r:true},{k:"priceList",l:"قائمة الأسعار",r:false}].map(x=>{const f=d.docs[x.k];return <label key={x.k} style={{padding:12,borderRadius:C.r.m,border:`1px dashed ${f?C.mint:C.bd}`,background:f?C.mBg:C.bg,cursor:"pointer",display:"flex",alignItems:"center",gap:8}}>
            <div style={{width:30,height:30,borderRadius:C.r.m,background:f?C.mint+"15":C.w,color:f?C.mint:C.txM,display:"flex",alignItems:"center",justifyContent:"center",border:`1px solid ${f?C.mint+"20":C.bd}`}}>{f?Ic.chk(14):Ic.up()}</div>
            <div style={{flex:1}}><div style={{fontSize:10.5,fontWeight:600}}>{x.l} {x.r&&req}</div><div style={{fontSize:9,color:C.txM}}>{f?f.name:"PDF, JPG — 5MB"}</div></div>
            <input type="file" hidden accept=".pdf,.jpg,.jpeg,.png" onChange={e=>{const f2=e.target.files[0];if(f2)u("docs",{...d.docs,[x.k]:f2})}}/>
          </label>})}
        </div>
        <div style={{padding:14,borderRadius:C.r.l,background:C.bg,border:`1px solid ${C.bdS}`,marginBottom:12}}>
          <h4 style={{fontSize:11.5,fontWeight:700,marginBottom:8,color:C.primary}}>📋 مراجعة البيانات</h4>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,fontSize:10.5}}>
            <Rev l="اسم الشركة" v={d.name}/>
            <Rev l="السجل التجاري" v={d.cr}/>
            <Rev l="المدينة" v={d.city}/>
            <Rev l="نوع الكيان" v={d.type}/>
            <Rev l="البريد" v={d.email}/>
            <Rev l="الجوال" v={d.phone}/>
            <Rev l="الممثل" v={d.repName?`${d.repName} — ${d.repPos}`:""}/>
            <Rev l="بريد الممثل" v={d.repEmail}/>
            <Rev l="عدد التخصصات" v={`${d.specs.length} تخصص`}/>
            <Rev l="أعضاء الفريق" v={`${d.team.filter(t=>t.name).length} عضو`}/>
            <Rev l="الأعمال" v={`${d.works.filter(w=>w.title).length} عمل`}/>
            <Rev l="المستندات" v={`${Object.values(d.docs).filter(Boolean).length} ملف`}/>
          </div>
        </div>
        <label style={{display:"flex",alignItems:"flex-start",gap:8,padding:"10px 12px",borderRadius:C.r.m,background:d.agree?C.mBg:C.bg,border:`1px solid ${d.agree?C.mint+"30":C.bd}`,cursor:"pointer"}}>
          <input type="checkbox" checked={d.agree} onChange={e=>u("agree",e.target.checked)} style={{marginTop:2,accentColor:C.primary,width:14,height:14}}/>
          <div style={{flex:1}}><div style={{fontSize:11,fontWeight:600,marginBottom:2}}>أُقرّ بصحة البيانات المُدخلة</div><div style={{fontSize:9.5,color:C.txS,lineHeight:1.7}}>أتعهد بصحة جميع المعلومات والمستندات. تتم المراجعة خلال 5-7 أيام عمل.</div></div>
        </label>
      </div>}

      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:18,paddingTop:14,borderTop:`1px solid ${C.bdS}`}}>
        <button onClick={()=>setStep(Math.max(1,step-1))} disabled={step===1} style={{padding:"8px 16px",borderRadius:C.r.m,border:`1px solid ${C.bd}`,background:C.w,color:step===1?C.txM:C.tx,fontSize:11,fontWeight:600,cursor:step===1?"default":"pointer",opacity:step===1?.4:1}}>السابق</button>
        <div style={{fontSize:10,color:C.txM}}>{step} / {steps.length}</div>
        {step<steps.length?<button onClick={()=>setStep(step+1)} disabled={!canNext()} style={{padding:"8px 20px",borderRadius:C.r.m,border:"none",background:canNext()?`linear-gradient(135deg,${C.primary},${C.pL})`:C.bdS,color:canNext()?"#fff":C.txM,fontSize:11,fontWeight:700,cursor:canNext()?"pointer":"default",boxShadow:canNext()?`0 4px 12px ${C.primary}28`:"none"}}>التالي</button>:<button onClick={()=>setDone(true)} disabled={!canNext()} style={{padding:"8px 20px",borderRadius:C.r.m,border:"none",background:canNext()?`linear-gradient(135deg,${C.mint},#34D399)`:C.bdS,color:canNext()?"#fff":C.txM,fontSize:11,fontWeight:700,cursor:canNext()?"pointer":"default",boxShadow:canNext()?`0 4px 12px ${C.mint}28`:"none"}}>إرسال الطلب</button>}
      </div>
    </Card>
  </div>;
}

function Rev({l,v}){return <div style={{padding:"5px 8px",borderRadius:C.r.s,background:C.w,border:`1px solid ${C.bdS}`}}><div style={{fontSize:9,color:C.txM}}>{l}</div><div style={{fontSize:10.5,fontWeight:600,color:v?C.tx:C.txM,marginTop:1}}>{v||"—"}</div></div>}
