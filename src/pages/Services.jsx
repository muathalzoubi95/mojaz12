import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FileText, Wrench, BadgeCheck, Gift, ArrowLeft, Gauge, ShieldAlert, Cog, ShieldCheck, MapPin, CheckCircle2, Sparkles } from "lucide-react";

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

function ServicesHero() {
  return (
    <section className="relative bg-gradient-to-b from-secondary to-background">
      <div className="absolute -top-20 -left-20 w-[380px] h-[380px] bg-primary/25 rounded-full blur-[110px] pointer-events-none" style={{ animation: 'floatA 9s ease-in-out infinite' }} />
      <div className="absolute bottom-0 right-0 w-[280px] h-[280px] bg-accent/20 rounded-full blur-[100px] pointer-events-none" style={{ animation: 'floatB 7s ease-in-out 1s infinite' }} />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }}>
          <span className="inline-block text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full text-sm">خدماتنا</span>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mt-4 text-background">
            كل ما تحتاجه لمركبتك في
            <span className="bg-gradient-to-r from-primary via-primary/80 to-accent bg-clip-text text-transparent animate-gradient-x"> مكان واحد</span>
          </h1>
          <p className="mt-5 text-background/80 max-w-2xl mx-auto leading-relaxed">
            من تقرير تاريخ المركبة إلى الفحص الفني المتنقل والتحقق من أهلية التمويل، موجز يوفر لك تجربة متكاملة وموثوقة.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ServicesGrid() {
  const services = [
    { icon: FileText, title: "تقرير موجز", desc: "احصل على تقرير شامل يضم البيانات التاريخية للمركبة من مصادر رسمية موثوقة." },
    { icon: Wrench, title: "الفحص الفني المتنقل", desc: "فريق فحص متخصص يصل إلى موقعك لفحص المركبة بدقة قبل الشراء أو البيع." },
    { icon: BadgeCheck, title: "التحقق من أهلية التمويل", desc: "تحقق فورًا من مدى أهليتك للحصول على تمويل السيارة قبل اتخاذ قرار الشراء." },
    { icon: Gift, title: "المكافآت والعروض", desc: "استفد من عروض ومكافآت حصرية لدى أفضل الشركاء بعد شراء تقرير أو باقة." },
  ];
  return (
    <section className="bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid sm:grid-cols-2 gap-6">
          {services.map((s, i) => (
            <AnimatedElement key={s.title} delay={i * 100}>
              <div className="rounded-2xl bg-card border border-border p-7 h-full hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <s.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-bold text-lg mt-4 text-foreground">{s.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{s.desc}</p>
                <Button variant="link" className="text-primary p-0 mt-3 gap-1 hover:no-underline">
                  اعرف أكثر <ArrowLeft className="w-4 h-4" />
                </Button>
              </div>
            </AnimatedElement>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReportDetailsSection() {
  const points = [
    { icon: Gauge, label: "تاريخ قراءات عداد السرعة" },
    { icon: ShieldAlert, label: "سجلات الحوادث" },
    { icon: Cog, label: "الصيانة وقطع الغيار" },
    { icon: ShieldCheck, label: "معلومات ضمان المركبة" },
  ];
  return (
    <section className="bg-muted">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 grid md:grid-cols-2 gap-10 items-center">
        <AnimatedElement>
          <div>
            <span className="text-primary font-semibold">تقرير موجز</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2 text-foreground">بيانات دقيقة، من مصادر رسمية</h2>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              يجمع تقرير موجز أهم المعلومات التاريخية للمركبة في تقرير واحد شامل، ليمنحك رؤية كاملة وواضحة قبل
              اتخاذ قرار الشراء أو البيع.
            </p>
            <div className="mt-6">
              <Input placeholder="ادخل الرقم التسلسلي أو رقم الهيكل" className="text-end" />
              <Button className="relative overflow-hidden w-full mt-3 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/30">
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/20 to-transparent animate-[shimmer_3s_ease-in-out_infinite] bg-[length:200%_100%]" />
                <span className="relative">اطلب التقرير</span>
              </Button>
            </div>
          </div>
        </AnimatedElement>
        <AnimatedElement delay={120}>
          <div className="grid grid-cols-2 gap-4">
            {points.map((p, i) => (
              <div key={p.label} className="flex flex-col items-center gap-3 text-center rounded-2xl bg-card border border-border p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                <p.icon className="w-7 h-7 text-primary" />
                <span className="text-sm font-medium text-foreground">{p.label}</span>
              </div>
            ))}
          </div>
        </AnimatedElement>
      </div>
    </section>
  );
}

function InspectionSection() {
  return (
    <section className="bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <AnimatedElement>
          <div className="rounded-3xl bg-primary text-primary-foreground p-8 md:p-12 relative overflow-hidden">
            <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-secondary/30 rounded-full blur-[90px] pointer-events-none" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-start">
                <div className="flex items-center gap-2 justify-center md:justify-start">
                  <MapPin className="w-5 h-5" />
                  <span className="font-semibold">الفحص الفني المتنقل</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold mt-3">موجز يجيك مكانك</h2>
                <p className="mt-3 text-primary-foreground/85 max-w-lg">
                  فريقنا المتخصص يأتي إليك بمعدات فحص حديثة لإصدار تقرير فحص فني دقيق وشامل، دون الحاجة لمغادرة موقعك.
                </p>
              </div>
              <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90 shrink-0">اطلب الفحص الآن</Button>
            </div>
          </div>
        </AnimatedElement>
      </div>
    </section>
  );
}

function FinancingSection() {
  const steps = [
    "أدخل بياناتك الأساسية للتحقق من الأهلية",
    "نتحقق من أهليتك للتمويل فورًا عبر شركائنا المعتمدين",
    "استلم نتيجة التحقق واطلب تقرير المركبة لاستكمال الشراء",
  ];
  return (
    <section className="bg-muted">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 grid md:grid-cols-2 gap-10 items-center">
        <AnimatedElement>
          <div className="space-y-4">
            {steps.map((s, i) => (
              <div key={i} className="flex items-start gap-3 rounded-xl bg-card border border-border p-4 hover:shadow-md transition-all duration-300">
                <span className="w-7 h-7 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                <span className="text-sm text-foreground">{s}</span>
              </div>
            ))}
          </div>
        </AnimatedElement>
        <AnimatedElement delay={120}>
          <div>
            <span className="text-primary font-semibold">التحقق من أهلية التمويل</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2 text-foreground">اعرف موقفك التمويلي قبل الشراء</h2>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              وفر وقتك وتجنب المفاجآت، تحقق من مدى أهليتك لتمويل السيارة بخطوات بسيطة وسريعة من خلال خدمة موجز
              بالتعاون مع شركائنا الماليين.
            </p>
            <Button className="mt-5 bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg shadow-accent/20 gap-2">
              <CheckCircle2 className="w-4 h-4" /> تحقق من أهليتي الآن
            </Button>
          </div>
        </AnimatedElement>
      </div>
    </section>
  );
}

function RewardsCta() {
  return (
    <AnimatedElement>
      <section className="bg-secondary text-secondary-foreground relative overflow-hidden">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/25 rounded-full blur-[100px] pointer-events-none" style={{ animation: 'floatC 8s ease-in-out infinite' }} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-14 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-3 text-center md:text-start">
            <Sparkles className="w-8 h-8 text-primary" />
            <div>
              <h2 className="text-xl md:text-2xl font-bold">المكافآت والعروض</h2>
              <p className="text-background/70 text-sm mt-1">عروض حصرية بانتظارك بعد كل تقرير أو باقة</p>
            </div>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/30">استعرض العروض</Button>
        </div>
      </section>
    </AnimatedElement>
  );
}

export default function Services() {
  return (
    <div>
      <ServicesHero />
      <ServicesGrid />
      <ReportDetailsSection />
      <InspectionSection />
      <FinancingSection />
      <RewardsCta />
    </div>
  );
}