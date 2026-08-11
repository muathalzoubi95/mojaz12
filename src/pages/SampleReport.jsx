import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  FileText, Gauge, ShieldAlert, Wrench, ShieldCheck, Cog, Car,
  Download, ChevronLeft, ChevronRight, Info, AlertTriangle,
  TrendingUp, Users, MapPin, Calendar, CheckCircle2, XCircle
} from "lucide-react";

const sidebarItems = [
  { id: "vehicle-info", label: "معلومات المركبه", icon: FileText },
  { id: "report-summary", label: "ملخص التقرير", icon: FileText },
  { id: "tech-specs", label: "المواصفات الفنية للمركبة", icon: Cog },
  { id: "vehicle-record", label: "سجل المركبة", icon: FileText },
  { id: "odometer", label: "تاريخ قراءات عداد السرعة", icon: Gauge },
  { id: "distance", label: "تحليل المسافة المقطوعة", icon: TrendingUp },
  { id: "accidents", label: "سجلات الحوادث", icon: ShieldAlert },
  { id: "accident-photos", label: "تقديرات وصور الحوادث", icon: ShieldAlert },
  { id: "warranty", label: "معلومات ضمان المركبة", icon: ShieldCheck },
  { id: "maintenance", label: "سجلات الصيانة", icon: Wrench },
  { id: "repairs", label: "سجلات الإصلاح", icon: Wrench },
  { id: "repair-photos", label: "صور الإصلاح", icon: FileText },
  { id: "recalls", label: "الاستدعاءات", icon: AlertTriangle },
  { id: "inspection", label: "الفحص الفني", icon: CheckCircle2 },
  { id: "related-photos", label: "الصور ذات الصلة", icon: FileText },
  { id: "owner-data", label: "بيانات إضافية من مالك المركبة", icon: Users },
  { id: "spare-parts", label: "قطع الغيار", icon: Cog },
  { id: "reputation", label: "سمعة المركبة", icon: Car },
];

const timelineEvents = [
  { type: "حادث", date: "2005-02-10", color: "red" },
  { type: "حادث دولي", date: "2005-10-01", color: "red" },
  { type: "حادث دولي", date: "2006-10-26", color: "red" },
  { type: "حادث", date: "2011-11-26", color: "red" },
  { type: "صيانة", date: "2016-12-29", color: "blue" },
  { type: "صيانة", date: "2016-12-29", color: "blue" },
  { type: "صيانة", date: "2016-12-29", color: "blue" },
  { type: "حادث", date: "2019-04-11", color: "red" },
  { type: "زيارة فحص", date: "2020-01-30", color: "green" },
  { type: "حادث دولي", date: "2020-07-19", color: "red" },
  { type: "فحص دوري", date: "2021-08-09", color: "green" },
  { type: "فحص دوري", date: "2021-08-09", color: "green" },
  { type: "فحص دوري", date: "2021-08-09", color: "green" },
  { type: "فحص دوري", date: "2021-08-09", color: "green" },
  { type: "زيارة فحص", date: "2022-01-30", color: "green" },
  { type: "صيانة دولية", date: "2022-03-05", color: "blue" },
  { type: "صيانة دولية", date: "2022-07-15", color: "blue" },
  { type: "دخول ورشة", date: "2022-08-02", color: "blue" },
  { type: "خروج ورشة", date: "2022-10-31", color: "blue" },
];

const colorMap = {
  red: "bg-red-500",
  blue: "bg-blue-500",
  green: "bg-green-500",
};

function ReportHeader() {
  return (
    <div className="rounded-2xl bg-[#1c212e] text-white p-5 md:p-8" dir="rtl">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center text-2xl font-bold">T</div>
          <div>
            <div className="text-2xl font-bold">2013</div>
            <div className="text-sm text-white/70">تويوتا كورولا</div>
          </div>
        </div>
        {/* Plate */}
        <div className="bg-white text-foreground rounded-lg px-4 py-2 flex items-center gap-3">
          <div className="text-center">
            <div className="text-lg font-bold tracking-wider">6123</div>
            <div className="text-xs text-muted-foreground">ح ص ي</div>
          </div>
          <div className="w-px h-8 bg-border" />
          <div className="text-center">
            <div className="text-lg font-bold tracking-wider">6123</div>
            <div className="text-xs text-muted-foreground">V X J</div>
          </div>
          <div className="text-2xl">🇸🇦</div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white/5 rounded-lg p-3">
          <div className="text-xs text-white/50">رقم التقرير</div>
          <div className="text-sm font-medium mt-1">غير متوفر</div>
        </div>
        <div className="bg-white/5 rounded-lg p-3">
          <div className="text-xs text-white/50">الرقم التسلسلي</div>
          <div className="text-sm font-medium mt-1" dir="ltr">546465656</div>
        </div>
        <div className="bg-white/5 rounded-lg p-3">
          <div className="text-xs text-white/50">رقم الهيكل</div>
          <div className="text-sm font-medium mt-1" dir="ltr">JTEBU11F7FK222131</div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-medium gap-2">
          <Download className="w-4 h-4" /> تحميل التقرير
        </Button>
        <div className="flex items-center gap-3">
          <span className="text-sm text-white/70">ميلادي</span>
          <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-1.5">
            <Calendar className="w-4 h-4 text-white/50" />
            <span className="text-sm font-medium" dir="ltr">2023-03-09</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function NoticeBanner() {
  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3" dir="rtl">
      <div className="flex items-center gap-2">
        <AlertTriangle className="w-5 h-5 text-yellow-600 shrink-0" />
        <p className="text-sm text-yellow-800 font-medium">
          تم تقدير المركبة كتالف من قِبَل المراكز المعتمدة لتقدير حوادث المركبات
        </p>
      </div>
      <Button variant="link" className="text-primary font-bold text-sm shrink-0 p-0 h-auto">
        اقرأ المزيد <ChevronLeft className="w-4 h-4" />
      </Button>
    </div>
  );
}

function Timeline() {
  return (
    <div className="bg-card border border-border rounded-2xl p-4 md:p-6" dir="rtl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-foreground">الجدول الزمني</h3>
      </div>
      <div className="relative overflow-hidden">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
          <button className="shrink-0 w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
          {timelineEvents.map((e, i) => (
            <div key={i} className="shrink-0 flex flex-col items-center gap-1 w-20">
              <div className={`w-3 h-3 rounded-full ${colorMap[e.color]}`} />
              <div className="text-[10px] font-medium text-foreground text-center leading-tight">{e.type}</div>
              <div className="text-[10px] text-muted-foreground text-center" dir="ltr">{e.date}</div>
            </div>
          ))}
          <button className="shrink-0 w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Sidebar({ activeSection, setActiveSection }) {
  return (
    <div className="lg:sticky lg:top-20" dir="rtl">
      <div className="bg-card border border-border rounded-2xl p-2 max-h-[calc(100vh-6rem)] overflow-y-auto">
        <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id);
                document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={`shrink-0 lg:shrink flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-start ${
                activeSection === item.id
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span className="whitespace-nowrap lg:whitespace-normal">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

function InfoRow({ label, value, ltr }) {
  return (
    <div className="py-3 px-4">
      <div className="text-xs text-muted-foreground mb-1">{label}</div>
      <div className="text-sm font-medium text-foreground" dir={ltr ? "ltr" : "rtl"}>{value}</div>
    </div>
  );
}

function SectionCard({ id, icon: Icon, title, children }) {
  return (
    <section id={id} className="bg-card border border-border rounded-2xl overflow-hidden scroll-mt-20">
      <div className="flex items-center gap-2 px-5 py-4 border-b border-border bg-muted/30">
        <Icon className="w-5 h-5 text-primary" />
        <h3 className="font-bold text-foreground">{title}</h3>
      </div>
      {children}
    </section>
  );
}

function VehicleInfo() {
  const data = [
    { label: "الشركة المصنعة", value: "تويوتا" },
    { label: "موديل المركبة", value: "كورولا" },
    { label: "سنة الصنع", value: "2013" },
    { label: "رقم الهيكل", value: "JTEBU11F7FK222131", ltr: true },
    { label: "الرقم التسلسلي", value: "546465656", ltr: true },
    { label: "رقم اللوحة", value: "ح ص ي 6123" },
    { label: "اللون الأصلي للمركبة", value: "أسود" },
    { label: "وزن المركبة", value: "1270" },
    { label: "عدد الركاب", value: "6" },
    { label: "نوع الهيكل", value: "سيارة صغيرة 4 باب" },
  ];
  return (
    <SectionCard id="vehicle-info" icon={FileText} title="معلومات المركبه">
      <div className="grid grid-cols-1 sm:grid-cols-2">
        {data.map((d, i) => (
          <div key={i} className={i % 2 === 0 ? "border-s border-border sm:last:border-s" : ""}>
            <InfoRow label={d.label} value={d.value} ltr={d.ltr} />
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function ReportSummary() {
  const items = [
    { icon: Gauge, label: "أعلى قراءة للعداد", value: "13,000", unit: "كيلومتر" },
    { icon: Users, label: "عدد المالكين", value: "11", sub: "بما في ذلك المالك الحالي" },
    { icon: ShieldAlert, label: "صور الحوادث", value: "متوفرة" },
    { icon: Car, label: "عدد الحوادث", value: "6", sub: "3 محليا / 3 دوليا" },
    { icon: Wrench, label: "سجلات الصيانة", value: "3" },
    { icon: AlertTriangle, label: "تم تقدير المركبة كتالف؟", value: "نعم", sub: "مركز تقدير الأضرار" },
    { icon: CheckCircle2, label: "حالة الفحص الدوري", value: "غير ساري" },
    { icon: Users, label: "عدد التفويضات", value: "0" },
  ];
  return (
    <SectionCard id="report-summary" icon={FileText} title="ملخص التقرير">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5">
        {items.map((item, i) => (
          <div key={i} className="bg-muted/40 rounded-xl p-4 text-center">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-2">
              <item.icon className="w-5 h-5 text-primary" />
            </div>
            <div className="text-lg font-bold text-foreground">{item.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{item.label}</div>
            {item.unit && <div className="text-xs text-muted-foreground">{item.unit}</div>}
            {item.sub && <div className="text-[10px] text-muted-foreground mt-0.5">{item.sub}</div>}
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function TechSpecs() {
  const data = [
    { label: "بلد التصنيع", value: "Japan" },
    { label: "اسم المصنع", value: "Toyota Motor Corporation" },
    { label: "سنة الصنع", value: "2013" },
    { label: "الصانع", value: "Toyota" },
    { label: "نوع المركبة", value: "Corolla" },
    { label: "فئة المركبة", value: "LE" },
    { label: "حجم المحرك", value: "1.6L" },
    { label: "نوع الوقود", value: "Gasoline" },
    { label: "نوع الهيكل", value: "Sedan" },
    { label: "عدد السلندرات", value: "4" },
    { label: "ناقل الحركة", value: "Auto" },
    { label: "القدرة الحصانية", value: "126-132 hp" },
    { label: "نوع الدفع", value: "All-wheel Drive" },
    { label: "عدد تروس القير", value: "6" },
    { label: "استهلاك الوقود في المدينة", value: "17-23" },
    { label: "استهلاك الوقود على الطريق السريع", value: "17-23" },
    { label: "اللون الداخلي", value: "Charcoal Black" },
  ];
  return (
    <SectionCard id="tech-specs" icon={Cog} title="المواصفات الفنية للمركبة">
      <div className="grid grid-cols-1 sm:grid-cols-2">
        {data.map((d, i) => (
          <div key={i} className={i % 2 === 0 ? "border-s border-border" : ""}>
            <InfoRow label={d.label} value={d.value} />
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function VehicleRecord() {
  const data = [
    { label: "عدد التفويضات المنفذة على المركبة", value: "0" },
    { label: "عدد ملاك المركبة (بما في ذلك المالك الحالي)", value: "11" },
    { label: "الفحص الدوري (عدد المرات)", value: "5" },
    { label: "نتيجة آخر فحص دوري", value: "ناجحة" },
    { label: "تاريخ انتهاء الفحص الدوري", value: "2021-08-09", ltr: true },
    { label: "نوع تسجيل المركبة", value: "خصوصي" },
    { label: "تاريخ تسجيل المركبه", value: "2012-07-01", ltr: true },
    { label: "تاريخ انتهاء الاستمارة", value: "2018-04-11", ltr: true },
  ];
  return (
    <SectionCard id="vehicle-record" icon={FileText} title="سجل المركبة">
      <div className="grid grid-cols-1 sm:grid-cols-2">
        {data.map((d, i) => (
          <div key={i} className={i % 2 === 0 ? "border-s border-border" : ""}>
            <InfoRow label={d.label} value={d.value} ltr={d.ltr} />
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function OdometerHistory() {
  const readings = [
    { num: 6, date: "2022-08-23", value: "13,000", source: "الفحص الدوري", hasOwner: true },
    { num: 5, date: "2021-08-08", value: "9,000", source: "الفحص الدوري" },
    { num: 4, date: "2020-08-03", value: "7,666", source: "الفحص الدوري" },
    { num: 3, date: "2018-07-30", value: "5,010", source: "الفحص الدوري" },
    { num: 2, date: "2015-06-21", value: "2,000", source: "الفحص الدوري" },
    { num: 1, date: "2014-11-30", value: "500", source: "" },
  ];
  return (
    <SectionCard id="odometer" icon={Gauge} title="تاريخ قراءات عداد السرعة">
      <div className="p-5">
        <div className="flex gap-4 mb-5">
          <div className="bg-primary/10 rounded-xl px-4 py-3 text-center">
            <Gauge className="w-5 h-5 text-primary mx-auto mb-1" />
            <div className="text-2xl font-bold text-foreground">6</div>
            <div className="text-xs text-muted-foreground">قراءات</div>
          </div>
          <div className="bg-primary/10 rounded-xl px-4 py-3 text-center">
            <TrendingUp className="w-5 h-5 text-primary mx-auto mb-1" />
            <div className="text-2xl font-bold text-foreground">13,000</div>
            <div className="text-xs text-muted-foreground">الأعلى (كيلومتر)</div>
          </div>
        </div>
        <div className="space-y-3">
          {readings.map((r) => (
            <div key={r.num} className="flex items-center gap-3 bg-muted/30 rounded-xl p-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Gauge className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-foreground">القراءة #{r.num}</span>
                  <span className="text-sm text-muted-foreground" dir="ltr">{r.date}</span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-sm font-medium text-foreground">{r.value} كيلومتر</span>
                  {r.source && <span className="text-xs text-muted-foreground">{r.source}</span>}
                </div>
                {r.hasOwner && (
                  <div className="flex items-center gap-1 mt-1.5 text-xs text-primary">
                    <Info className="w-3.5 h-3.5" /> يوجد تفاصيل من مالك المركبة
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}

function AccidentRecords() {
  const accidents = [
    { num: 1, date: "2019-04-11", desc: "صدم مركبة متحركة", org: "نجم - الرياض", city: "أبها", severity: "حادث جسيم", damage: "وجها لوجه" },
    { num: 2, date: "2011-11-26", desc: "حادث مروري", org: "نجم", city: "الرياض", severity: "حادث متوسط", damage: "خلفي" },
    { num: 3, date: "2005-02-10", desc: "صدم ثابت", org: "المرور", city: "جدة", severity: "حادث بسيط", damage: "جانبي" },
  ];
  return (
    <SectionCard id="accidents" icon={ShieldAlert} title="سجلات الحوادث">
      <div className="p-5">
        <div className="flex gap-4 mb-5">
          <div className="bg-red-500/10 rounded-xl px-4 py-3 text-center">
            <ShieldAlert className="w-5 h-5 text-red-500 mx-auto mb-1" />
            <div className="text-2xl font-bold text-foreground">3</div>
            <div className="text-xs text-muted-foreground">حوادث</div>
          </div>
        </div>
        <div className="space-y-4">
          {accidents.map((a) => (
            <div key={a.num} className="border border-border rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-sm text-foreground">حادث #{a.num}</span>
                <span className="text-sm text-muted-foreground" dir="ltr">{a.date}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                <InfoRow label="وصف الحادث" value={a.desc} />
                <InfoRow label="الجهة المباشرة للحادث" value={a.org} />
                <InfoRow label="مدينة الحادث" value={a.city} />
                <InfoRow label="خطورة الحادث" value={a.severity} />
                <InfoRow label="مكان الضرر" value={a.damage} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}

function MaintenanceRecords() {
  const records = [
    { date: "2022-07-15", type: "صيانة دولية", desc: "صيانة دورية شاملة" },
    { date: "2022-03-05", type: "صيانة دولية", desc: "تغيير زيت وفلاتر" },
    { date: "2016-12-29", type: "صيانة", desc: "صيانة دورية" },
  ];
  return (
    <SectionCard id="maintenance" icon={Wrench} title="سجلات الصيانة">
      <div className="p-5 space-y-3">
        {records.map((r, i) => (
          <div key={i} className="flex items-center gap-3 bg-muted/30 rounded-xl p-3">
            <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
              <Wrench className="w-5 h-5 text-blue-500" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-foreground">{r.type}</span>
                <span className="text-sm text-muted-foreground" dir="ltr">{r.date}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">{r.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function WarrantyInfo() {
  const data = [
    { label: "حالة الضمان", value: "منتهي" },
    { label: "تاريخ بدء الضمان", value: "2013-01-01", ltr: true },
    { label: "تاريخ انتهاء الضمان", value: "2018-01-01", ltr: true },
    { label: "الوكيل", value: "عبداللطيف جميل" },
  ];
  return (
    <SectionCard id="warranty" icon={ShieldCheck} title="معلومات ضمان المركبة">
      <div className="grid grid-cols-1 sm:grid-cols-2">
        {data.map((d, i) => (
          <div key={i} className={i % 2 === 0 ? "border-s border-border" : ""}>
            <InfoRow label={d.label} value={d.value} ltr={d.ltr} />
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function InspectionSection() {
  const data = [
    { label: "عدد مرات الفحص", value: "5" },
    { label: "نتيجة آخر فحص", value: "ناجحة" },
    { label: "تاريخ آخر فحص", value: "2021-08-09", ltr: true },
    { label: "حالة الفحص الحالية", value: "غير ساري" },
  ];
  return (
    <SectionCard id="inspection" icon={CheckCircle2} title="الفحص الفني">
      <div className="grid grid-cols-1 sm:grid-cols-2">
        {data.map((d, i) => (
          <div key={i} className={i % 2 === 0 ? "border-s border-border" : ""}>
            <InfoRow label={d.label} value={d.value} ltr={d.ltr} />
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function RecallsSection() {
  return (
    <SectionCard id="recalls" icon={AlertTriangle} title="الاستدعاءات">
      <div className="p-8 text-center">
        <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3" />
        <p className="text-sm text-muted-foreground">لا توجد استدعاءات لهذه المركبة</p>
      </div>
    </SectionCard>
  );
}

export default function SampleReport() {
  const [activeSection, setActiveSection] = useState("vehicle-info");

  return (
    <div className="bg-muted/30 min-h-screen" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-8">
        <ReportHeader />
        <div className="mt-4">
          <NoticeBanner />
        </div>
        <div className="mt-4">
          <Timeline />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 mt-6">
          <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
          <div className="space-y-6">
            <VehicleInfo />
            <ReportSummary />
            <TechSpecs />
            <VehicleRecord />
            <OdometerHistory />
            <AccidentRecords />
            <MaintenanceRecords />
            <WarrantyInfo />
            <InspectionSection />
            <RecallsSection />
          </div>
        </div>
      </div>
    </div>
  );
}