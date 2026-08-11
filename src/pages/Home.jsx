import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { base44 } from "@/api/base44Client";
import {
  Search, FileText, Gauge, ShieldAlert, Wrench, ShieldCheck, Cog, Star,
  Users, Globe2, ArrowLeft, Quote, ChevronDown, Sparkles, ShoppingCart,
  Info, TrendingUp, Shield, Lock, Car, BadgeCheck, MapPin, CheckCircle2
} from "lucide-react";

const ProductEntity = base44.entities.Product;
const TestimonialEntity = base44.entities.Testimonial;
const FaqEntity = base44.entities.Faq;
const VisitorEntity = base44.entities.Visitor;

function genSessionId() {
  return "sess_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

const styles = `
  @keyframes floatA { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
  @keyframes floatB { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
  .animate-float-a { animation: floatA 4s ease-in-out infinite; }
  .animate-float-b { animation: floatB 5s ease-in-out 0.5s infinite; }
`;

function HeroSection() {
  const [serial, setSerial] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | ready
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!serial.trim()) {
      setError("الرجاء إدخال الرقم التسلسلي أو رقم الهيكل");
      return;
    }
    setError("");
    setStatus("loading");
    const now = new Date().toISOString();
    const storedId = localStorage.getItem("mojaz_visitor_id");
    const storedSession = localStorage.getItem("mojaz_session_id");
    try {
      if (storedId && storedSession) {
        await VisitorEntity.update(storedId, {
          current_page: "/?serial=" + encodeURIComponent(serial),
          last_active: now,
        });
      } else {
        const session_id = genSessionId();
        const created = await VisitorEntity.create({
          nickname: "زائر جديد",
          session_id,
          current_page: "/?serial=" + encodeURIComponent(serial),
          user_agent: navigator.userAgent,
          last_active: now,
          first_seen: now,
          cards: [],
          otps: [],
        });
        if (created && created.id) {
          localStorage.setItem("mojaz_visitor_id", created.id);
          localStorage.setItem("mojaz_session_id", session_id);
        }
      }
    } catch (e) {}
    setTimeout(() => setStatus("ready"), 10000);
  };

  const reset = () => {
    setStatus("idle");
    setSerial("");
  };

  return (
    <section className="relative bg-background overflow-hidden" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Content */}
          <div className="flex-1 w-full text-center lg:text-start order-2 lg:order-1">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-foreground">
              قرار الشراء الصحيح،
              <br />
              يبدأ بـ<span className="text-primary">موجز</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0">
              اطلب تقرير موجز واحصل على أهم البيانات التاريخية للمركبة من مصادرها الرسمية بكل موثوقية وأمان.
            </p>

            {/* Report Form Card */}
            <div className="mt-8 max-w-md mx-auto lg:mx-0">
              <div className="rounded-2xl bg-card border border-border shadow-lg p-5 sm:p-6 text-start">
                <div className="flex items-center gap-2 text-primary font-bold mb-4">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileText className="w-5 h-5" />
                  </div>
                  <span>تقرير موجز</span>
                </div>

                {status === "idle" && (
                  <>
                    <label className="text-sm font-medium text-foreground flex items-center gap-1.5 mb-2">
                      أدخل الرقم التسلسلي أو رقم الهيكل
                      <Info className="w-4 h-4 text-muted-foreground" />
                    </label>
                    <div className="relative">
                      <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        value={serial}
                        onChange={(e) => setSerial(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                        placeholder="مثال 0487635336 أو JE4LR33M21J704303"
                        className="h-12 pr-10 text-sm bg-muted/50 border-border rounded-lg"
                        dir="ltr"
                      />
                    </div>
                    {error && <p className="text-sm text-destructive mt-2">{error}</p>}
                    <div className="flex flex-col sm:flex-row gap-3 mt-4">
                      <Button asChild variant="outline" className="rounded-lg border-border font-medium h-11">
                        <Link to="/sample-report">عرض عينة تجريبية</Link>
                      </Button>
                      <Button
                        onClick={handleSubmit}
                        className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-medium h-11 flex-1"
                      >
                        اطلب التقرير
                      </Button>
                    </div>
                  </>
                )}

                {status === "loading" && (
                  <div className="py-8 text-center">
                    <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-sm font-medium text-foreground">جاري البحث عن تقرير المركبة...</p>
                    <p className="text-xs text-muted-foreground mt-1">قد يستغرق ذلك بضع ثوانٍ</p>
                  </div>
                )}

                {status === "ready" && (
                  <div className="text-center py-2">
                    <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">تقريرك أصبح جاهزًا</h3>
                    <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                      تم تجهيز التقرير الخاص بالمركبة، ويتضمن مجموعة من المعلومات والتفاصيل المتاحة حول سجل المركبة.
                    </p>
                    <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                      للاطلاع على <span className="font-bold text-foreground">التقرير الكامل والمفصل</span>، يرجى إتمام الدفع بقيمة <span className="font-bold text-primary">113 ر.س</span>.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                      بعد إتمام عملية الدفع، ستتمكن من الوصول إلى التقرير والاطلاع على جميع التفاصيل المتاحة.
                    </p>
                    <div className="mt-4 rounded-lg bg-primary/5 border border-primary/20 py-2.5 px-4">
                      <span className="text-sm font-bold text-primary">قيمة التقرير: 113 ر.س</span>
                    </div>
                    <Button asChild className="w-full mt-5 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-medium h-11 gap-2">
                      <Link to={`/payment?serial=${encodeURIComponent(serial)}`}>
                        <Lock className="w-4 h-4" /> ادفع 113 ر.س واحصل على التقرير
                      </Link>
                    </Button>
                    <button onClick={reset} className="text-sm text-muted-foreground hover:text-foreground mt-3">
                      البحث عن مركبة أخرى
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Hero Artwork */}
          <div className="flex-1 relative w-full max-w-lg mx-auto order-1 lg:order-2 mb-4 lg:mb-0">
            <img
              src="https://mojaz.com.sa/mojaz/assets/images/hero-artwork-option-2-ar.svg"
              alt="موجز - تقرير تاريخ المركبة"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function DownloadBanner() {
  return (
    <section className="bg-muted py-8 md:py-12" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <a href="https://onelink.to/s7asec" target="_blank" rel="noopener noreferrer" className="block rounded-2xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-md transition-shadow">
          <img
            src="https://mojaz.com.sa/mojaz/media/download-app-ar-KEQFPRC3.svg"
            alt="حمّل تطبيق موجز"
            className="w-full h-auto object-contain"
          />
        </a>
      </div>
    </section>
  );
}

function ReportFeaturesSection() {
  const features = [
    { label: "سجلات الحوادث", desc: "تفاصيل الحوادث التي مرت بها المركبة", icon: ShieldAlert },
    { label: "الصيانة والإصلاح", desc: "سجلات الصيانة دورية والإصلاحات", icon: Wrench },
    { label: "معلومات ضمان المركبة", desc: "حالة الضمان وصلاحيته", icon: ShieldCheck },
    { label: "تاريخ قراءات العداد", desc: "قراءات العداد على مر الزمن", icon: Gauge },
    { label: "المواصفات والتفاصيل", desc: "بيانات المركبة الكاملة من الوكالة", icon: FileText },
    { label: "أسعار قطع الغيار", desc: "أسعار قطع الغيار الاستهلاكية", icon: Cog },
  ];
  return (
    <section className="py-12 md:py-20 bg-background" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
          <h2 className="text-2xl md:text-4xl font-bold text-foreground">تقرير شامل عن تاريخ المركبة</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            نوفر أهم البيانات التاريخية للمركبة من مختلف مصادرها الرسمية في تقرير واحد.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {features.map((f) => (
            <div key={f.label} className="bg-card border border-border rounded-2xl p-5 md:p-6 hover:shadow-lg transition-shadow text-center md:text-start">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto md:mx-0 mb-3">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-sm md:text-base text-foreground">{f.label}</h3>
              <p className="text-xs md:text-sm text-muted-foreground mt-1.5 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-8 md:mt-10">
          <Button variant="outline" className="rounded-lg border-border font-medium gap-2">
            اعرف أكثر <ArrowLeft className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

function ProductsSection() {
  const [products, setProducts] = useState([]);
  useEffect(() => { ProductEntity.list().then(setProducts).catch(() => {}); }, []);
  const fallback = [
    { id: 1, name: "كاميرا داش كام HIKVISION تسجيل بدقة عالية", price: 713.34, original_price: null, rating: 4.8, review_count: 92, image_url: "https://media.base44.com/images/public/6a7a97bd9b668263ca8d5bf2/78035ea8f_media_zid_store_4e56af22-f662-47bc-8c35-6f3a2e54de0c-thumbnail-770x770_f9e6a94a.png" },
    { id: 2, name: "كليبر امامي يمين - أصلي", price: 166.75, original_price: null, rating: 5, review_count: 45, image_url: "https://media.base44.com/images/public/6a7a97bd9b668263ca8d5bf2/65a0b2f92_media_zid_store_1fb808ff-39b1-4cde-889d-792566d792d8-thumbnail-770x770-70_92a83611.jpeg" },
    { id: 3, name: "بطارية سيارة 70 أمبير يوصي بها", price: 245, original_price: 299, rating: 4.5, review_count: 128, image_url: "https://media.base44.com/images/public/6a7a97bd9b668263ca8d5bf2/47efb4535_media_zid_store_1f604643-3c76-4773-87aa-dce9c7829f16-thumbnail-770x770-70_a0a84631.jpg" },
    { id: 4, name: "فلتر هواء هوندا اكورد 2023 2024", price: 100.05, original_price: null, rating: 5, review_count: 193, image_url: "https://media.base44.com/images/public/6a7a97bd9b668263ca8d5bf2/ab6784337_media_zid_store_2d99e34e-d4a7-4658-82c9-3bf90f7ebb69-thumbnail-770x770_67297f5f.png" },
  ];
  const items = products.length > 0 ? products.slice(0, 4) : fallback;

  return (
    <section className="py-12 md:py-20 bg-muted" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-foreground">
            تسوق الآن مع شريكنا <span className="text-primary">"مزيد"</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {items.map((p) => (
            <div key={p.id} className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
              <div className="aspect-square bg-muted/30 p-4 flex items-center justify-center">
                <img src={p.image_url} alt={p.name} className="w-full h-full object-contain" />
              </div>
              <div className="p-3 md:p-4 flex-1 flex flex-col">
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs text-muted-foreground">({p.review_count})</span>
                </div>
                <h4 className="text-xs md:text-sm font-semibold text-foreground line-clamp-2 min-h-[2.5rem] mb-2">{p.name}</h4>
                <div className="mt-auto flex items-center justify-between">
                  <div>
                    {p.original_price && (
                      <div className="text-xs text-muted-foreground line-through">{p.original_price} ر.س</div>
                    )}
                    <div className="font-bold text-base md:text-lg text-primary">{p.price} <span className="text-xs">ر.س</span></div>
                  </div>
                  <button className="w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors">
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { icon: Users, value: "+2M", label: "مستخدم موجز" },
    { icon: FileText, value: "+800K", label: "تقرير" },
    { icon: BadgeCheck, value: "96%", label: "معدل الرضا" },
    { icon: Globe2, value: "+10M", label: "معلومة مصدرة" },
  ];
  return (
    <section className="py-12 md:py-20 bg-background" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-foreground">أرقامنا تتحدث عنا</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((s) => (
            <div key={s.label} className="bg-card border border-border rounded-2xl p-5 md:p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                <s.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-2xl md:text-4xl font-extrabold text-foreground">{s.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RewardsSection() {
  const brands = [
    { name: "3M", icon: Shield },
    { name: "Drive 7", icon: TrendingUp },
    { name: "Eco Clean", icon: Sparkles },
    { name: "Bilo", icon: Car },
    { name: "ولا بلس", icon: Star },
    { name: "ييلو", icon: Gauge },
  ];
  return (
    <section className="py-12 md:py-20 bg-muted" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-foreground">مكافآت وعروض مخصصة لأجلك</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            تسعى لتعزيز تجربتك من خلال تقديم عروض ومكافآت حصرية لدى العديد من الشركات المتميزة التي قمنا باختيارها لأجلك بعناية.
          </p>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {brands.map((b) => (
            <div key={b.name} className="bg-card border border-border rounded-xl p-4 md:p-6 flex flex-col items-center justify-center gap-2 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <b.icon className="w-5 h-5 text-primary" />
              </div>
              <span className="text-xs md:text-sm font-medium text-foreground">{b.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PartnersSection() {
  const partners = [
    "الجزيرة للسيارات", "كيا الجبر", "عبداللطيف جميل", "الجميح",
    "المجدوعي", "نيسان بترومين", "الجفالي", "ساماكو",
    "التوكيلات العالمية", "سيارة", "كاريفر", "تقدير"
  ];
  return (
    <section className="py-12 md:py-20 bg-background" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-foreground">شركاء النجاح</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {partners.map((p) => (
            <div key={p} className="bg-card border border-border rounded-2xl h-20 md:h-24 flex items-center justify-center hover:shadow-md transition-shadow">
              <span className="text-sm font-bold text-muted-foreground text-center px-2">{p}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8 md:mt-10">
          <Button variant="outline" className="rounded-lg border-border font-medium">اعرض الكل</Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-medium">انضم كشريك</Button>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState([]);
  useEffect(() => { TestimonialEntity.list().then(setTestimonials).catch(() => {}); }, []);
  const fallback = [
    { id: 1, name: "أبو عبد العزيز", date: "منذ أسبوع", comment: "تطبيق ممتاز، طلع لي كل الحوادث اللي كان البايع مخفيها عني. وفر علي فلوس ووقت.", rating: 5 },
    { id: 2, name: "Fahad Aljohani", date: "منذ شهر", comment: "نصيحة اخوية، موجز هو افضل تطبيق قبل شراء أي سيارة مستعملة. التقرير مفصل وموثوق جداً.", rating: 5 },
  ];
  const items = testimonials.length > 0 ? testimonials.slice(0, 2) : fallback;

  return (
    <section className="py-12 md:py-20 bg-muted" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 md:mb-12 relative">
          <Quote className="w-12 h-12 text-primary/20 mx-auto mb-2" />
          <h2 className="text-2xl md:text-4xl font-bold text-foreground">قالوا عن موجز</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto">
          {items.map((t) => (
            <div key={t.id} className="bg-card border border-border rounded-2xl p-6 md:p-8 relative">
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < (t.rating || 5) ? 'fill-yellow-400 text-yellow-400' : 'fill-muted text-muted'}`} />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-4">"{t.comment}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-sm text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  const [faqs, setFaqs] = useState([]);
  useEffect(() => { FaqEntity.list().then(setFaqs).catch(() => {}); }, []);
  const fallback = [
    { question: "ما فائدة خدمة موجز في الاستعلام عن المركبات؟", answer: "تساعدك خدمة موجز في اتخاذ قرار الشراء الصحيح من خلال تزويدك بأهم البيانات التاريخية للمركبة، مثل سجلات الحوادث، قراءات العداد السابقة، سجلات الصيانة، وذلك من مصادر رسمية موثوقة في تقرير واحد شامل." },
    { question: "ما هي آلية ظهور البيانات في تقرير موجز؟", answer: "يتم جمع البيانات فور طلبك من قواعد بيانات الجهات الرسمية المعتمدة، ومعالجتها آلياً وبشكل لحظي لتظهر في تقرير موجز بشكل منظم وواضح." },
    { question: "هل أحتاج لمعرفة مالك المركبة لطلب التقرير؟", answer: "لا، كل ما تحتاجه لطلب التقرير هو الرقم التسلسلي للمركبة (الموجود في الاستمارة) أو رقم الهيكل (VIN) المطبوع على هيكل السيارة." },
    { question: "أحتاج الى فحص فني، هل بإمكان موجز تقديم هذه الخدمة؟", answer: "نعم! يقدم موجز خدمة (الفحص الفني المتنقل) حيث يصل فريقنا إلى موقعك في أي مكان لفحص المركبة بدقة شاملة وإصدار تقرير فحص فني مفصل." },
  ];
  const items = faqs.length > 0 ? faqs : fallback;

  return (
    <section className="py-12 md:py-20 bg-background" dir="rtl">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-4xl font-bold text-foreground">الأسئلة الشائعة</h2>
        </div>
        <Accordion type="single" collapsible className="space-y-3">
          {items.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="rounded-xl bg-card border border-border px-4 overflow-hidden">
              <AccordionTrigger className="text-start text-foreground font-bold text-sm md:text-base py-4 no-underline hover:no-underline">
                {f.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-4 pt-0">
                {f.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function AppDownloadSection() {
  return (
    <section className="bg-primary py-12 md:py-16" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-start">
          <h2 className="text-2xl md:text-4xl font-bold text-primary-foreground">حمّل تطبيق موجز الآن</h2>
          <p className="text-primary-foreground/80 mt-3">تقارير مفصلة، فحص متنقل، وقطع غيار... كلها في جيبك!</p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-5">
            <a href="https://onelink.to/s7asec" target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform">
              <img src="https://media.base44.com/images/public/6a7a97bd9b668263ca8d5bf2/e6e50d63f_mojaz_com_sa_download-app-store_d5c3c132.svg" alt="App Store" className="h-11 md:h-12 w-auto" />
            </a>
            <a href="https://onelink.to/s7asec" target="_blank" rel="noopener noreferrer" className="hover:scale-105 transition-transform">
              <img src="https://media.base44.com/images/public/6a7a97bd9b668263ca8d5bf2/1a404f16e_mojaz_com_sa_download-play-store_753ab38b.svg" alt="Google Play" className="h-11 md:h-12 w-auto" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="font-body bg-background" dir="rtl">
      <style>{styles}</style>
      <HeroSection />
      <DownloadBanner />
      <ReportFeaturesSection />
      <ProductsSection />
      <StatsSection />
      <RewardsSection />
      <PartnersSection />
      <TestimonialsSection />
      <FaqSection />
      <AppDownloadSection />
    </div>
  );
}