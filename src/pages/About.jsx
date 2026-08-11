import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Users, Target, Award, Download, ClipboardList, FileText, Sparkles, ArrowLeft, CheckCircle2 } from "lucide-react";

const AnimatedElement = ({ children, className, delay = 0 }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) { setIsVisible(true); return; }
    const fallback = setTimeout(() => setIsVisible(true), 800 + delay);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { clearTimeout(fallback); setTimeout(() => setIsVisible(true), delay); observer.unobserve(el); }
    }, { threshold: 0.05, rootMargin: '0px 0px 200px 0px' });
    observer.observe(el);
    return () => { observer.disconnect(); clearTimeout(fallback); };
  }, [delay]);
  return (
    <div ref={ref} className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className || ''}`}>
      {children}
    </div>
  );
};

function AboutHero() {
  return (
    <section className="relative bg-gradient-to-b from-secondary to-background">
      <div className="absolute -top-24 -right-24 w-[380px] h-[380px] bg-primary/25 rounded-full blur-[110px] pointer-events-none" style={{ animation: 'floatA 9s ease-in-out infinite' }} />
      <div className="absolute bottom-0 left-0 w-[280px] h-[280px] bg-accent/20 rounded-full blur-[100px] pointer-events-none" style={{ animation: 'floatB 7s ease-in-out 1s infinite' }} />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }}>
          <span className="inline-block text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full text-sm">عن موجز</span>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mt-4 text-background">
            من نحن؟ نحن <span className="bg-gradient-to-r from-primary via-primary/80 to-accent bg-clip-text text-transparent animate-gradient-x">موجز</span>
          </h1>
          <p className="mt-5 text-background/80 max-w-2xl mx-auto leading-relaxed">
            موجز هو المنصة السعودية الرائدة للاستعلام عن تاريخ المركبات، نجمع لك أهم البيانات التاريخية من مصادرها
            الرسمية في تقرير واحد شامل، لنساعدك على اتخاذ قرار الشراء الصحيح بثقة وأمان.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <a href="https://onelink.to/s7asec" target="_blank" rel="noopener noreferrer">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/30 gap-2">
                <Download className="w-4 h-4" /> تحميل التطبيق
              </Button>
            </a>
            <a href="#survey">
              <Button variant="outline" className="border-background/30 text-background hover:bg-background/10 gap-2">
                <ClipboardList className="w-4 h-4" /> الاستبيان
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function AboutDescription() {
  return (
    <section className="bg-background" dir="rtl">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <AnimatedElement>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center">ما هي موجز؟</h2>
          <div className="mt-6 space-y-4 text-muted-foreground leading-loose text-sm md:text-base">
            <p>
              موجز هي منصة سعودية متخصصة في تقديم تقارير تاريخ المركبة المستعملة، تجمع البيانات من مصادر رسمية موثوقة وتعرضها في تقرير واحد شامل وسهل القراءة. يوضح التقرير سجلات الحوادث، قراءات العداد، سجلات الصيانة والإصلاح، معلومات الضمان، المواصفات والتفاصيل الكاملة للمركبة، وأسعار قطع الغيار الاستهلاكية. هدفنا أن نمكّن كل مشترٍ أو بائع من اتخاذ قرار مدروس ومبني على بيانات دقيقة بدل الاعتماد على التخمين أو معلومات ناقصة.
            </p>
            <p>
              موجهة موجز لكل من يخطط لشراء سيارة مستعملة في المملكة العربية السعودية، سواء كان فردًا يبحث عن سيارة عائلية آمنة، أو تاجرًا يرغب بالتأكد من حالة المركبة قبل إعادة بيعها، أو شركة تمويل تحتاج إلى تقييم موثوق قبل الموافقة على قرض سيارة. كما نخدم الوكالات ومعارض السيارات وشركات التأمين الباحثة عن بيانات موثوقة حول حالة المركبات.
            </p>
            <p>
              تُبنى موجز وتُدار بواسطة فريق سعودي شغوف بتعزيز الشفافية في سوق السيارات المستعملة، يعمل بالتعاون مع شركاء رسميين من وكالات وتوكيلات السيارات ومصادر بيانات معتمدة لنضمن أعلى مستوى من الدقة والموثوقية في كل تقرير نُصدره.
            </p>
          </div>
        </AnimatedElement>
      </div>
    </section>
  );
}

function MissionSection() {
  const values = [
    { icon: ShieldCheck, title: "الشفافية والثقة", desc: "نعتمد على مصادر رسمية موثوقة لضمان دقة كل معلومة في تقاريرنا." },
    { icon: Target, title: "رؤيتنا", desc: "أن نكون المرجع الأول لكل من يرغب في شراء أو بيع مركبة مستعملة في المملكة." },
    { icon: Users, title: "رسالتنا", desc: "تمكين المستخدمين من اتخاذ قرارات مدروسة عبر بيانات شاملة وسهلة الفهم." },
    { icon: Award, title: "التزامنا", desc: "تحسين تجربة المستخدم باستمرار وتوسيع مصادر بياناتنا لخدمة قطاع السيارات." },
  ];
  return (
    <section className="bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <AnimatedElement>
          <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground">قيمنا ورسالتنا</h2>
        </AnimatedElement>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {values.map((v, i) => (
            <AnimatedElement key={v.title} delay={i * 90}>
              <div className="rounded-2xl bg-card border border-border p-6 h-full text-center hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto">
                  <v.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold mt-4 text-foreground">{v.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{v.desc}</p>
              </div>
            </AnimatedElement>
          ))}
        </div>
      </div>
    </section>
  );
}

function StorySection() {
  const milestones = [
    "تأسست موجز لتكون المرجع الأول لتقارير تاريخ المركبات في السعودية",
    "تجاوزنا 800 ألف تقرير صادر وأكثر من 2 مليون مستخدم للتطبيق",
    "شراكات استراتيجية مع أكثر من 25 من كبرى شركات وتوكيلات السيارات",
    "معدل رضا يتجاوز 96% من عملائنا حول جودة ودقة التقارير",
  ];
  return (
    <section className="bg-muted">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 grid md:grid-cols-2 gap-10 items-center">
        <AnimatedElement>
          <div>
            <span className="text-primary font-semibold">قصتنا</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2 text-foreground">رحلة موجز نحو الشفافية</h2>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              انطلقت موجز من فكرة بسيطة: تسهيل الوصول إلى بيانات المركبات التاريخية بشكل شفاف وسريع. اليوم، نفتخر
              بثقة ملايين المستخدمين الذين يعتمدون على تقاريرنا قبل كل قرار شراء أو بيع مركبة.
            </p>
          </div>
        </AnimatedElement>
        <AnimatedElement delay={120}>
          <div className="space-y-4">
            {milestones.map((m, i) => (
              <div key={i} className="flex items-start gap-3 rounded-xl bg-card border border-border p-4 hover:shadow-md transition-all duration-300">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-foreground">{m}</span>
              </div>
            ))}
          </div>
        </AnimatedElement>
      </div>
    </section>
  );
}

function SurveySection() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="survey" className="bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <AnimatedElement>
          <div className="rounded-3xl bg-secondary text-secondary-foreground p-8 md:p-12 relative overflow-hidden">
            <div className="absolute -top-16 -left-16 w-64 h-64 bg-primary/25 rounded-full blur-[90px] pointer-events-none" />
            <div className="relative z-10 text-center">
              <Sparkles className="w-8 h-8 text-primary mx-auto" />
              <h2 className="text-2xl md:text-3xl font-bold mt-3">شاركنا رأيك في الاستبيان</h2>
              <p className="text-background/80 mt-3 max-w-lg mx-auto">
                رأيك يهمنا! ساعدنا في تحسين خدماتنا من خلال المشاركة في استبيان رضا العملاء.
              </p>
              <Button
                onClick={() => setSubmitted(true)}
                className="relative overflow-hidden mt-6 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/30 gap-2"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/20 to-transparent animate-[shimmer_3s_ease-in-out_infinite] bg-[length:200%_100%]" />
                <span className="relative flex items-center gap-2">
                  {submitted ? "تم استلام رأيك، شكرًا لك" : "ابدأ الاستبيان"}
                  <ArrowLeft className="w-4 h-4" />
                </span>
              </Button>
            </div>
          </div>
        </AnimatedElement>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <div>
      <AboutHero />
      <AboutDescription />
      <MissionSection />
      <StorySection />
      <SurveySection />
    </div>
  );
}