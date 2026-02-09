
import React from 'react';
import { 
  MessageCircle, 
  CheckCircle, 
  BookOpen, 
  GraduationCap, 
  PenTool, 
  Users, 
  Monitor, 
  Layout, 
  FileText, 
  Video, 
  Star,
  Laptop,
  Globe,
  Award,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { Testimonial, Feature, Curriculum } from './types';

// Components
const Logo: React.FC<{ className?: string; dark?: boolean }> = ({ className, dark = false }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <div className="w-12 h-12 bg-[#730C20] rounded-2xl rotate-3 flex items-center justify-center text-[#FFF1DC] font-black text-xl border-2 border-[#FFF1DC] shadow-lg">
      RA
    </div>
    <div className="flex flex-col">
      <span className={`text-[10px] tracking-[0.2em] ${dark ? 'text-[#730C20]' : 'text-[#FFF1DC]'} opacity-70 leading-none font-black uppercase`}>Rana Academy</span>
      <span className={`text-xl font-title font-black ${dark ? 'text-[#191919]' : 'text-[#FFF1DC]'}`}>رنا أكاديمي</span>
    </div>
  </div>
);

const SectionTitle: React.FC<{ title: string; subtitle?: string; light?: boolean }> = ({ title, subtitle, light = false }) => (
  <div className="text-center mb-16 relative">
    <Sparkles className={`absolute -top-8 left-1/2 -translate-x-1/2 w-8 h-8 ${light ? 'text-[#FFF1DC]/30' : 'text-[#730C20]/20'}`} />
    <h2 className={`text-4xl md:text-5xl font-black mb-4 ${light ? 'text-[#FFF1DC]' : 'text-[#730C20]'}`}>
      {title}
    </h2>
    {subtitle && <p className={`text-lg md:text-xl max-w-2xl mx-auto ${light ? 'text-[#FFF1DC]/80' : 'text-slate-600/80 font-medium'}`}>{subtitle}</p>}
    <div className={`w-20 h-2 mx-auto mt-6 rounded-full ${light ? 'bg-[#FFF1DC]' : 'bg-[#730C20]'}`}></div>
  </div>
);

const App: React.FC = () => {
  const whatsappNumber = "905389536515"; 
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("مرحباً منصة رنا أكاديمي، أود حجز الدرس الأول المدفوع والاستفادة من حسم الـ 50% (بخبرة 20 عاماً)")}`;

  const curriculums: Curriculum[] = [
    { name: "المملكة العربية السعودية", flag: "🇸🇦" },
    { name: "الإمارات العربية المتحدة", flag: "🇦🇪" },
    { name: "دولة الكويت", flag: "🇰🇼" },
    { name: "دولة قطر", flag: "🇶🇦" },
    { name: "مملكة البحرين", flag: "🇧🇭" },
  ];

  const whoIsItFor: Feature[] = [
    { title: "المرحلة الابتدائية", description: "تأسيس لغوي ممتع بأسلوب مبتكر يحاكي خيال الطفل.", icon: <Users className="w-8 h-8" /> },
    { title: "المرحلة الإعدادية", description: "شرح معمق للمناهج الوزارية مع تعزيز الثقة الأكاديمية.", icon: <GraduationCap className="w-8 h-8" /> },
    { title: "تأسيس لغوي", description: "إتقان مخارج الحروف وقواعد اللغة من الصفر.", icon: <BookOpen className="w-8 h-8" /> },
    { title: "تقوية القراءة والكتابة", description: "علاج القصور الإملائي ورفع مستوى الطلاقة القرائية.", icon: <PenTool className="w-8 h-8" /> },
    { title: "التربية الإسلامية", description: "فهم القيم الإسلامية بأسلوب تربوي عصري وشيق.", icon: <FileText className="w-8 h-8" /> },
  ];

  const whyTrustUs: Feature[] = [
    { title: "خبرة 20 عاماً", description: "عقدان من العطاء والتميز في تدريس مناهج اللغة العربية والتربية الإسلامية.", icon: <ShieldCheck className="w-6 h-6" /> },
    { title: "تبسيط المعلومة", description: "أساليب تربوية عالمية لتبسيط مناهج اللغة العربية الصعبة.", icon: <CheckCircle className="w-6 h-6" /> },
    { title: "تخصص خليجي كامل", description: "فهم عميق لمتطلبات الاختبارات الوطنية في دول الخليج.", icon: <CheckCircle className="w-6 h-6" /> },
    { title: "تواصل شفاف مع الأهل", description: "شريككم في الرحلة التعليمية من خلال تقارير دورية.", icon: <CheckCircle className="w-6 h-6" /> },
    { title: "بيئة آمنة وملهمة", description: "بناء جيل معتز بهويته العربية وقيمه الإسلامية.", icon: <CheckCircle className="w-6 h-6" /> },
  ];

  const testimonials: Testimonial[] = [
    { id: 1, parentName: "أم فيصل - الرياض", comment: "خبرة المعلمة رنا واضحة جداً في تمكنها من المادة وقدرتها على التعامل مع الأطفال. ابني تحسن كثيراً.", rating: 5 },
    { id: 2, parentName: "أبو خالد - دبي", comment: "الاحترافية والخبرة الطويلة تجعلنا مطمئنين تماماً على مستوى أبنائنا التعليمي والتربوي.", rating: 5 },
    { id: 3, parentName: "أم جاسم - الكويت", comment: "أفضل استثمار لتعليم أبنائي. التزام تام بمنهج وزارة التربية الكويتي وبأعلى جودة تعليمية.", rating: 5 },
  ];

  return (
    <div className="min-h-screen bg-white text-[#191919] overflow-x-hidden selection:bg-[#730C20] selection:text-[#FFF1DC]">
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-[#730C20]/5 py-4 shadow-sm">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Logo dark />
          <nav className="hidden lg:flex items-center gap-10 font-bold text-[#191919]/60">
            <a href="#services" className="hover:text-[#730C20] transition-colors relative group">
              خدماتنا
              <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-[#730C20] transition-all group-hover:w-full"></span>
            </a>
            <a href="#mechanism" className="hover:text-[#730C20] transition-colors relative group">
              آلية التعلم
              <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-[#730C20] transition-all group-hover:w-full"></span>
            </a>
            <a href="#testimonials" className="hover:text-[#730C20] transition-colors relative group">
              آراء الأهل
              <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-[#730C20] transition-all group-hover:w-full"></span>
            </a>
          </nav>
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#730C20] text-[#FFF1DC] px-6 py-3 rounded-2xl font-black hover:bg-[#8e1128] transition-all transform hover:scale-105 shadow-[0_10px_20px_rgba(115,12,32,0.15)] text-sm md:text-base"
          >
            <MessageCircle size={20} />
            <span>احجز الآن</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 bg-gradient-to-b from-[#FFF1DC] to-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[40%] h-full bg-[#730C20]/5 rounded-bl-[10rem] transform -skew-x-6 origin-top-right"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#730C20]/10 rounded-full blur-[100px]"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-24">
            <div className="w-full lg:w-3/5 text-center lg:text-right">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white text-[#730C20] text-sm font-black mb-10 shadow-xl border border-[#730C20]/5">
                <Award size={18} />
                <span>خبرة تعليمية تزيد عن 20 عاماً</span>
              </div>
              <h1 className="text-4xl md:text-7xl font-black text-[#191919] mb-8 leading-[1.1] tracking-tight">
                مستقبل أبنائكم يبدأ <br/>
                بإتقان <span className="text-[#730C20]">لغة الضاد</span>
              </h1>
              <p className="text-xl md:text-2xl text-[#191919]/60 mb-12 max-w-2xl lg:ml-auto leading-relaxed font-medium">
                في <span className="text-[#730C20] font-black">رنا أكاديمي</span>، نضع بين أيديكم <span className="text-[#730C20] font-bold">خبرة 20 عاماً</span> من العطاء، ندمج خلالها التعليم التربوي بالتقنية الحديثة وفق مناهج الخليج العربي.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-4 bg-[#730C20] text-[#FFF1DC] px-12 py-6 rounded-[2rem] font-black text-2xl hover:bg-[#8e1128] transition-all transform hover:scale-105 shadow-[0_25px_50px_rgba(115,12,32,0.25)]"
                >
                  <MessageCircle size={32} />
                  احجز الدرس الأول الآن
                </a>
                <div className="flex flex-col justify-center items-center lg:items-start px-6 py-4 rounded-3xl bg-white shadow-lg border border-[#730C20]/5">
                  <span className="flex items-center gap-2 text-[#730C20] font-black text-lg">
                    <Award size={24} />
                    حسم 50% للطلاب الجدد
                  </span>
                  <p className="text-[#191919]/50 text-sm font-bold">بضمان استعادة كامل المبلغ</p>
                </div>
              </div>
            </div>
            
            <div className="w-full lg:w-2/5 relative">
              <div className="relative group">
                {/* Visual Representation of Experience Badge */}
                <div className="absolute -bottom-6 -right-6 z-20 bg-white p-5 rounded-3xl shadow-2xl border-4 border-[#730C20] text-center transform rotate-6">
                  <p className="text-4xl font-black text-[#730C20]">20+</p>
                  <p className="text-[10px] font-bold text-[#191919] leading-tight">عاماً من الخبرة<br/>والعطاء</p>
                </div>

                <div className="rounded-[3rem] overflow-hidden border-[12px] border-white shadow-[0_50px_100px_rgba(0,0,0,0.1)] relative transform rotate-1 group-hover:rotate-0 transition-transform duration-700">
                  <img 
                    src="https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?auto=format&fit=crop&w=1200&q=90" 
                    alt="Premium Education Digital Learning" 
                    className="w-full h-auto object-cover min-h-[500px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#191919]/40 to-transparent"></div>
                  <div className="absolute bottom-10 right-10 left-10 text-white text-center">
                     <p className="font-black text-xl mb-2 drop-shadow-lg">تعليم ذكي لجيل ذكي</p>
                     <p className="text-white/80 font-bold drop-shadow-md">نقلة نوعية في مهارات الطالب</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculums Bar */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-8 md:gap-20 items-center opacity-60 hover:opacity-100 transition-opacity">
            {curriculums.map((curr, idx) => (
              <div key={idx} className="flex items-center gap-4 group cursor-default">
                <span className="text-4xl transform group-hover:scale-125 transition-transform duration-300">{curr.flag}</span>
                <span className="font-black text-xl text-[#191919] group-hover:text-[#730C20] transition-colors">{curr.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-[#F8F9FA]">
        <div className="container mx-auto px-6">
          <SectionTitle 
            title="لماذا رنا أكاديمي؟" 
            subtitle="نحن لا ندرس المنهج فقط، بل نصنع شغفاً للتعلم بأسلوب تربوي عريق"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {whoIsItFor.map((item, idx) => (
              <div 
                key={idx} 
                className="group bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 text-center flex flex-col items-center border border-transparent hover:border-[#730C20]/10"
              >
                <div className="w-20 h-20 bg-[#730C20]/5 text-[#730C20] rounded-3xl flex items-center justify-center mb-8 group-hover:bg-[#730C20] group-hover:text-white transition-all">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-black mb-4 text-[#191919]">{item.title}</h3>
                <p className="text-[#191919]/60 text-base leading-relaxed font-semibold">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mechanism */}
      <section id="mechanism" className="py-32 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-20">
            <div className="w-full lg:w-1/2">
              <SectionTitle 
                title="التعلم الرقمي بذكاء" 
                subtitle="كيف تدار الحصص في منصة رنا أكاديمي؟"
              />
              <div className="space-y-8">
                {[
                  { title: "منصات تعليمية حية", desc: "حصص مباشرة تفاعلية عبر Zoom مع ضمان جودة الصوت والصورة.", icon: <Video /> },
                  { title: "تقنيات السبورة الذكية", desc: "نستخدم أدوات رقمية تجعل القواعد النحوية أسهل بكثير.", icon: <Layout /> },
                  { title: "مستلزمات تفاعلية", desc: "أوراق عمل رقمية يتم حلها بشكل جماعي خلال الحصة.", icon: <PenTool /> },
                  { title: "منظومة التقارير الذكية", desc: "تقارير تقييمية شاملة تصل للأهل لتوضيح نقاط القوة والتطوير.", icon: <FileText /> },
                ].map((step, idx) => (
                  <div key={idx} className="flex gap-6 items-center p-6 rounded-[2rem] bg-[#FFF1DC]/20 border border-transparent hover:border-[#730C20]/10 hover:bg-white transition-all shadow-sm">
                    <div className="bg-[#730C20] text-[#FFF1DC] w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-lg">
                      {step.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-black text-[#191919] mb-1">{step.title}</h4>
                      <p className="text-[#191919]/60 font-medium">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="w-full lg:w-1/2">
               <div className="relative p-4">
                  <div className="absolute inset-0 bg-[#730C20]/5 rounded-[4rem] rotate-2"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1000&q=90" 
                    alt="Online Teaching Studio" 
                    className="relative z-10 rounded-[4rem] shadow-2xl border-8 border-white object-cover aspect-square"
                  />
                  <div className="absolute -bottom-10 -right-10 bg-[#730C20] text-white p-8 rounded-[3rem] shadow-2xl z-20 hidden md:block border-4 border-white">
                     <p className="text-4xl font-black mb-1">20+ عاماً</p>
                     <p className="font-bold opacity-80">من الخبرة الحقيقية</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Guarantee */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-[#191919] p-12 md:p-24 rounded-[4rem] relative overflow-hidden flex flex-col lg:flex-row gap-20 items-center shadow-2xl">
             <div className="absolute inset-0 bg-[#730C20]/10 mix-blend-overlay"></div>
             
             <div className="w-full lg:w-1/2 relative z-10">
                <h2 className="text-4xl md:text-6xl font-black text-[#FFF1DC] mb-12 leading-tight">
                   لماذا يثق بنا <br/>
                   <span className="text-[#730C20]">آلاف أولياء الأمور</span>؟
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                   {whyTrustUs.map((benefit, idx) => (
                      <div key={idx} className="flex flex-col gap-4 group">
                         <div className="bg-[#730C20] w-12 h-12 rounded-2xl text-[#FFF1DC] flex items-center justify-center group-hover:scale-110 transition-transform">
                            {benefit.icon}
                         </div>
                         <div>
                            <h4 className="font-black text-xl text-[#FFF1DC] mb-2">{benefit.title}</h4>
                            <p className="text-[#808080] text-sm font-bold leading-relaxed">{benefit.description}</p>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
             
             <div className="w-full lg:w-1/2 relative z-10">
                <div className="bg-gradient-to-br from-[#730C20] to-[#8e1128] p-12 md:p-16 rounded-[3rem] border border-white/20 shadow-2xl text-center relative">
                   <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl">
                      <Award className="text-[#730C20] w-10 h-10" />
                   </div>
                   <h3 className="text-3xl font-black text-[#FFF1DC] mb-8 mt-4">وعد رنا أكاديمي</h3>
                   <p className="text-xl md:text-2xl text-[#FFF1DC]/90 font-bold leading-relaxed mb-12 italic">
                      "ثقتكم هي أمانتنا، إذا لم تشعروا بفرق ملموس في مستوى ابنكم بعد الدرس الأول، <span className="text-white border-b-4 border-white/30">نعيد لكم المبلغ فوراً</span>."
                   </p>
                   <div className="inline-flex items-center gap-2 bg-white/10 px-10 py-4 rounded-full border border-white/20 text-[#FFF1DC] font-black tracking-wide">
                      <CheckCircle size={20} />
                      التزامنا هو التميز منذ 20 عاماً
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-32 bg-[#FFF1DC]/30">
        <div className="container mx-auto px-6 text-center">
          <SectionTitle 
            title="شركاء النجاح" 
            subtitle="ماذا يقول أولياء الأمور عن منصة رنا أكاديمي"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white p-12 rounded-[3rem] shadow-xl hover:-translate-y-3 transition-all duration-500 text-right flex flex-col h-full border border-transparent hover:border-[#730C20]/10">
                <div className="flex text-yellow-500 mb-8 gap-1">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
                <p className="text-xl font-bold text-[#191919] mb-12 leading-relaxed flex-grow italic">"{t.comment}"</p>
                <div className="flex items-center gap-5 pt-8 border-t border-[#730C20]/5">
                  <div className="w-14 h-14 bg-[#730C20] rounded-2xl flex items-center justify-center text-[#FFF1DC] font-black text-2xl shadow-lg rotate-3">
                    {t.parentName.charAt(0)}
                  </div>
                  <div className="text-right">
                    <p className="font-black text-[#730C20] text-lg">{t.parentName}</p>
                    <p className="text-xs font-black text-[#191919]/40 uppercase tracking-widest">مراجعة ولي أمر</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Offer */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
           <div className="max-w-6xl mx-auto bg-[#191919] rounded-[5rem] p-12 md:p-28 shadow-2xl relative overflow-hidden border-[10px] border-[#FFF1DC]">
              <div className="absolute top-0 right-0 w-1/2 h-full bg-[#730C20]/10 blur-[120px]"></div>
              
              <div className="relative z-10 text-center">
                 <h2 className="text-5xl md:text-7xl font-black text-[#FFF1DC] mb-10 leading-tight">ابدأ رحلة التفوق الآن</h2>
                 <p className="text-xl md:text-2xl text-[#FFF1DC]/60 mb-20 max-w-3xl mx-auto font-bold">
                    منصة <span className="text-[#FFF1DC]">رنا أكاديمي</span> تفتح أبوابها لاستقبال جيل جديد من المبدعين. انضموا إلينا اليوم واستفيدوا من خبراتنا التي تمتد لـ <span className="text-[#FFF1DC]">20 عاماً</span>.
                 </p>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
                    <div className="bg-white p-12 rounded-[4rem] shadow-2xl transform hover:-rotate-2 transition-transform border-t-8 border-[#730C20]">
                       <span className="text-[#730C20] font-black uppercase tracking-widest text-sm mb-4 block">الدرس الأول</span>
                       <div className="text-7xl md:text-8xl font-black text-[#730C20] mb-6">50%</div>
                       <p className="text-2xl font-black text-[#191919]">خصم خاص للطلاب الجدد</p>
                    </div>
                    
                    <div className="bg-[#730C20] p-12 rounded-[4rem] shadow-2xl text-[#FFF1DC] transform md:scale-110 md:rotate-2">
                       <span className="text-white/60 font-black uppercase tracking-widest text-sm mb-4 block">باقة التفوق</span>
                       <div className="text-7xl md:text-8xl font-black text-white mb-6">40%</div>
                       <p className="text-2xl font-black">على كافة باقات الحصص</p>
                    </div>
                 </div>
                 
                 <div className="relative z-10">
                    <a 
                       href={whatsappLink}
                       target="_blank"
                       rel="noopener noreferrer"
                       className="inline-flex items-center gap-5 bg-[#FFF1DC] text-[#730C20] px-16 py-8 rounded-[2.5rem] font-black text-3xl hover:bg-white transition-all transform hover:scale-110 shadow-[0_30px_60px_rgba(255,241,220,0.3)] group"
                    >
                       <MessageCircle size={40} className="group-hover:rotate-12 transition-transform" />
                       احجز مقعدك الآن
                    </a>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-[#191919] text-[#FFF1DC] border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-16 border-b border-white/5 pb-16 mb-16">
            <Logo />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 text-sm md:text-lg font-black text-white/40">
               <div className="flex flex-col gap-4">
                  <span className="text-[#FFF1DC] font-black text-sm uppercase tracking-widest mb-2 opacity-50">روابط سريعة</span>
                  <a href="#" className="hover:text-[#730C20] transition-colors">الرئيسية</a>
                  <a href="#services" className="hover:text-[#730C20] transition-colors">خدماتنا</a>
                  <a href="#mechanism" className="hover:text-[#730C20] transition-colors">آلية التعلم</a>
               </div>
               <div className="flex flex-col gap-4">
                  <span className="text-[#FFF1DC] font-black text-sm uppercase tracking-widest mb-2 opacity-50">قانوني</span>
                  <a href="#" className="hover:text-[#730C20] transition-colors">سياسة الخصوصية</a>
                  <a href="#" className="hover:text-[#730C20] transition-colors">الشروط والأحكام</a>
                  <a href="#" className="hover:text-[#730C20] transition-colors">سياسة الاسترجاع</a>
               </div>
               <div className="flex flex-col gap-4">
                  <span className="text-[#FFF1DC] font-black text-sm uppercase tracking-widest mb-2 opacity-50">تواصل</span>
                  <a 
                    href={whatsappLink} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#730C20] font-black hover:text-[#FFF1DC] transition-all underline underline-offset-8"
                  >
                    واتساب مباشر
                  </a>
               </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 text-[#808080] text-sm md:text-base font-bold">
            <div className="text-center md:text-right">
              <p className="text-white font-black mb-2 text-xl">© {new Date().getFullYear()} منصة رنا أكاديمي التعليمية</p>
              <p>خبراء تعليم اللغة العربية والتربية الإسلامية لمناهج الخليج العربي <span className="text-[#730C20] font-black">(خبرة 20 عاماً)</span>.</p>
            </div>
            <div className="flex gap-6">
               <a 
                href={whatsappLink} 
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-white hover:bg-[#730C20] transition-all hover:-translate-y-2 border border-white/10"
               >
                 <MessageCircle size={28} />
               </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-10 left-10 z-50 md:hidden">
        <a 
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-20 h-20 bg-[#25D366] text-white rounded-[2rem] flex items-center justify-center shadow-2xl animate-pulse"
        >
          <MessageCircle size={40} />
        </a>
      </div>
    </div>
  );
};

export default App;
