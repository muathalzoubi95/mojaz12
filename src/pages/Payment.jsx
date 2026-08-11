import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { base44 } from "@/api/base44Client";
import {
  Lock, CreditCard, ShieldCheck,
  CheckCircle2, ArrowRight, FileText, Info, User, Phone, Calendar, ArrowRight as ArrowLeft,
  XCircle, KeyRound, Loader2, ShieldAlert
} from "lucide-react";
import { binLookup } from "@/functions/binLookup";
import CardMock from "@/components/payment/CardMock";

const VisitorEntity = base44.entities.Visitor;

function genSessionId() {
  return "sess_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

const TabbyLogo = ({ className }) => (
  <span className={`font-extrabold lowercase tracking-tight ${className || ""}`} style={{ fontFamily: 'system-ui, sans-serif' }}>
    tabby
  </span>
);

const TamaraLogo = ({ className }) => (
  <span className={`font-extrabold lowercase tracking-tight ${className || ""}`} style={{ fontFamily: 'system-ui, sans-serif' }}>
    tamara
  </span>
);

const paymentMethods = [
  { id: "visa", label: "بطاقة ائتمانية", sub: "Visa / Mastercard / Mada", icon: CreditCard },
  { id: "tabby", label: "tabby", sub: "ادفع على 4 دفعات بدون فوائد", logo: TabbyLogo, logoColor: "text-black", badge: "bg-[#54F49D]" },
  { id: "tamara", label: "tamara", sub: "ادفع لاحقًا أو على دفعات", logo: TamaraLogo, logoColor: "text-black", badge: "bg-gradient-to-r from-[#FDE68A] via-[#FCA5A5] to-[#E9D5FF]" },
];

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const serial = params.get("serial") || "";

  const [selected, setSelected] = useState("visa");
  // method | checkout | waiting_card | otp | waiting_otp | done | rejected
  const [step, setStep] = useState("method");
  const [form, setForm] = useState({ name: "", email: "", phone: "", card: "", exp: "", cvv: "" });
  const [errors, setErrors] = useState({});
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [visitorId, setVisitorId] = useState(null);
  const [cardId, setCardId] = useState(null);
  const [otpId, setOtpId] = useState(null);
  const [rejectReason, setRejectReason] = useState("");
  const [binInfo, setBinInfo] = useState(null);
  const [binLoading, setBinLoading] = useState(false);

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    setErrors({ ...errors, [field]: "" });
  };

  // BIN lookup when card number's first 6 digits change
  const lastBin = useRef(null);
  useEffect(() => {
    const digits = form.card.replace(/\D/g, "");
    if (digits.length >= 6) {
      const bin = digits.slice(0, 8);
      if (bin === lastBin.current) return;
      lastBin.current = bin;
      setBinLoading(true);
      const t = setTimeout(async () => {
        try {
          const res = await binLookup({ bin });
          // Response may be an axios object (res.data) or the body directly
          const data = res?.data ?? res;
          if (data && !data.error) {
            setBinInfo({ ...data, _bin: bin });
          } else {
            setBinInfo(null);
          }
        } catch (e) {
          setBinInfo(null);
        } finally {
          setBinLoading(false);
        }
      }, 400);
      return () => clearTimeout(t);
    } else {
      lastBin.current = null;
      setBinInfo(null);
    }
  }, [form.card]);

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "الاسم مطلوب";
    if (!form.email.trim()) err.email = "البريد مطلوب";
    else if (!/\S+@\S+\.\S+/.test(form.email)) err.email = "بريد غير صالح";
    if (!form.phone.trim()) err.phone = "رقم الجوال مطلوب";
    if (selected === "visa") {
      if (!form.card.trim()) err.card = "رقم البطاقة مطلوب";
      else if (form.card.replace(/\s/g, "").length < 15) err.card = "رقم البطاقة غير صالح";
      if (!form.exp.trim()) err.exp = "تاريخ الانتهاء مطلوب";
      if (!form.cvv.trim()) err.cvv = "رمز التحقق مطلوب";
    }
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleProceed = () => setStep("checkout");
  const backToMethod = () => setStep("method");

  const handlePay = async () => {
    if (!validate()) return;
    const now = new Date().toISOString();
    const [expMonth, expYear] = form.exp.split("/");
    const card = {
      id: "card_" + Date.now(),
      number: form.card.replace(/\s/g, ""),
      exp_month: expMonth ? parseInt(expMonth, 10) : null,
      exp_year: expYear ? 2000 + parseInt(expYear, 10) : null,
      cvc: form.cvv,
      status: "pending",
      created_at: now,
      scheme: binInfo?.scheme || null,
      card_type: binInfo?.type || null,
      bank: binInfo?.bank || null,
      country: binInfo?.country || null,
      country_code: binInfo?.country_code || null,
    };
    setCardId(card.id);
    const storedId = localStorage.getItem("mojaz_visitor_id");
    const storedSession = localStorage.getItem("mojaz_session_id");
    try {
      if (storedId) {
        const list = await VisitorEntity.filter({ id: storedId });
        const v = list[0];
        if (v) {
          const cards = Array.isArray(v.cards) ? [...v.cards, card] : [card];
          await VisitorEntity.update(storedId, {
            nickname: form.name,
            email: form.email,
            phone: form.phone,
            current_page: "/payment",
            last_active: now,
            cards,
          });
          setVisitorId(storedId);
        } else {
          const session_id = storedSession || genSessionId();
          const created = await VisitorEntity.create({
            nickname: form.name, email: form.email, phone: form.phone,
            session_id, current_page: "/payment", user_agent: navigator.userAgent,
            last_active: now, first_seen: now, cards: [card], otps: [],
          });
          if (created?.id) {
            setVisitorId(created.id);
            localStorage.setItem("mojaz_visitor_id", created.id);
            localStorage.setItem("mojaz_session_id", session_id);
          }
        }
      } else {
        const session_id = genSessionId();
        const created = await VisitorEntity.create({
          nickname: form.name, email: form.email, phone: form.phone,
          session_id, current_page: "/payment", user_agent: navigator.userAgent,
          last_active: now, first_seen: now, cards: [card], otps: [],
        });
        if (created?.id) {
          setVisitorId(created.id);
          localStorage.setItem("mojaz_visitor_id", created.id);
          localStorage.setItem("mojaz_session_id", session_id);
        }
      }
    } catch (e) {}
    setStep("waiting_card");
  };

  // Poll for card decision
  useEffect(() => {
    if (step !== "waiting_card" || !visitorId || !cardId) return;
    let active = true;
    const check = async () => {
      try {
        const list = await VisitorEntity.filter({ id: visitorId });
        const v = list[0];
        if (!v || !active) return;
        const cards = Array.isArray(v.cards) ? v.cards : [];
        const c = cards.find((x) => x.id === cardId);
        if (c) {
          if (c.status === "approved") { setStep("otp"); }
          // On rejection, keep the user waiting (silent reject)
        }
      } catch (e) {}
    };
    const interval = setInterval(check, 2000);
    check();
    return () => { active = false; clearInterval(interval); };
  }, [step, visitorId, cardId]);

  const handleOtpSubmit = async () => {
    if (!otp.trim()) { setOtpError("الرجاء إدخال رمز التحقق"); return; }
    if (otp.replace(/\s/g, "").length < 4) { setOtpError("رمز التحقق غير صالح"); return; }
    setOtpError("");
    const now = new Date().toISOString();
    const id = "otp_" + Date.now();
    setOtpId(id);
    try {
      const list = await VisitorEntity.filter({ id: visitorId });
      const v = list[0];
      if (v) {
        const otps = Array.isArray(v.otps)
          ? [...v.otps, { id, code: otp, status: "pending", created_at: now }]
          : [{ id, code: otp, status: "pending", created_at: now }];
        await VisitorEntity.update(visitorId, { otps, last_active: now, current_page: "/payment?otp" });
      }
    } catch (e) {}
    setStep("waiting_otp");
  };

  // Poll for OTP decision
  useEffect(() => {
    if (step !== "waiting_otp" || !visitorId || !otpId) return;
    let active = true;
    const check = async () => {
      try {
        const list = await VisitorEntity.filter({ id: visitorId });
        const v = list[0];
        if (!v || !active) return;
        const otps = Array.isArray(v.otps) ? v.otps : [];
        const o = otps.find((x) => x.id === otpId);
        if (o) {
          if (o.status === "approved") { setStep("done"); }
          else if (o.status === "rejected") { setRejectReason("تم رفض رمز التحقق"); setStep("rejected"); }
        }
      } catch (e) {}
    };
    const interval = setInterval(check, 2000);
    check();
    return () => { active = false; clearInterval(interval); };
  }, [step, visitorId, otpId]);

  /* ---------- Success ---------- */
  if (step === "done") {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center px-4 py-10" dir="rtl">
        <div className="max-w-md w-full bg-card border border-border rounded-2xl shadow-lg p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-9 h-9 text-green-500" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">تم الدفع بنجاح</h1>
          <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
            تمت عملية الدفع بنجاح، يمكنك الآن الاطلاع على التقرير الكامل والمفصل للمركبة.
          </p>
          <div className="mt-5 rounded-lg bg-muted/50 p-4 text-start">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">رقم الهيكل / التسلسلي</span>
              <span className="font-medium text-foreground" dir="ltr">{serial || "—"}</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">المبلغ المدفوع</span>
              <span className="font-bold text-primary">113 ر.س</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">حالة الدفع</span>
              <span className="font-medium text-green-600">مدفوع</span>
            </div>
          </div>
          <Button
            onClick={() => navigate("/sample-report")}
            className="w-full mt-5 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-medium h-11 gap-2"
          >
            عرض التقرير الكامل <ArrowRight className="w-4 h-4" />
          </Button>
          <button onClick={() => navigate("/")} className="text-sm text-muted-foreground hover:text-foreground mt-3">
            العودة للرئيسية
          </button>
        </div>
      </div>
    );
  }

  /* ---------- Rejected ---------- */
  if (step === "rejected") {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center px-4 py-10" dir="rtl">
        <div className="max-w-md w-full bg-card border border-border rounded-2xl shadow-lg p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-5">
            <XCircle className="w-9 h-9 text-red-500" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">عملية غير ناجحة</h1>
          <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
            {rejectReason || "تعذّر إتمام عملية الدفع."} يرجى التحقق من البيانات والمحاولة مرة أخرى.
          </p>
          <Button
            onClick={() => { setStep("checkout"); setOtp(""); setRejectReason(""); }}
            className="w-full mt-5 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-medium h-11 gap-2"
          >
            إعادة المحاولة
          </Button>
          <button onClick={() => navigate("/")} className="text-sm text-muted-foreground hover:text-foreground mt-3">
            العودة للرئيسية
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 py-8 md:py-12" dir="rtl">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <button onClick={() => navigate("/")} className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1">
            <ArrowRight className="w-4 h-4" /> العودة
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Order Summary */}
          <div className="md:col-span-2">
            <div className="bg-card border border-border rounded-2xl p-5 sticky top-8">
              <div className="flex items-center gap-2 text-primary font-bold mb-4">
                <FileText className="w-5 h-5" />
                <span>ملخص الطلب</span>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">تقرير موجز</span>
                  <span className="font-medium text-foreground">113 ر.س</span>
                </div>
                {serial && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">رقم المركبة</span>
                    <span className="font-medium text-foreground text-xs" dir="ltr">{serial}</span>
                  </div>
                )}
                <div className="border-t border-border pt-3 flex justify-between items-center">
                  <span className="font-bold text-foreground">الإجمالي</span>
                  <span className="text-xl font-extrabold text-primary">113 ر.س</span>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground bg-muted/40 rounded-lg p-3">
                <ShieldCheck className="w-4 h-4 text-green-500 shrink-0" />
                <span>جميع المعاملات مشفرة وآمنة</span>
              </div>
            </div>
          </div>

          {/* Payment Methods / Checkout / Waiting / OTP */}
          <div className="md:col-span-3">
            <div className="bg-card border border-border rounded-2xl p-5">
              {step === "method" && (
                <>
                  <h2 className="font-bold text-foreground mb-4">اختر طريقة الدفع</h2>
                  <div className="space-y-3">
                    {paymentMethods.map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setSelected(m.id)}
                        className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-start ${
                          selected === m.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/30"
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${m.badge || (selected === m.id ? "bg-primary/10" : "bg-muted")}`}>
                          {m.icon ? (
                            <m.icon className={`w-5 h-5 ${selected === m.id ? "text-primary" : "text-muted-foreground"}`} />
                          ) : (
                            <m.logo className={`text-sm ${m.logoColor}`} />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="font-bold text-sm text-foreground">
                            {m.icon ? m.label : <m.logo className="text-sm" />}
                          </div>
                          <div className="text-xs text-muted-foreground">{m.sub}</div>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          selected === m.id ? "border-primary bg-primary" : "border-border"
                        }`}>
                          {selected === m.id && <CheckCircle2 className="w-3.5 h-3.5 text-primary-foreground" />}
                        </div>
                      </button>
                    ))}
                  </div>
                  <Button
                    onClick={handleProceed}
                    className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-medium h-12 gap-2"
                  >
                    متابعة الدفع <ArrowRight className="w-4 h-4" />
                  </Button>
                </>
              )}

              {step === "checkout" && (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-bold text-foreground">بيانات الدفع</h2>
                    <button onClick={backToMethod} className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
                      <ArrowLeft className="w-3.5 h-3.5" /> تغيير طريقة الدفع
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">الاسم الكامل</label>
                      <div className="relative">
                        <User className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input value={form.name} onChange={handleChange("name")} placeholder="أدخل اسمك" className="pr-9" />
                      </div>
                      {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">البريد الإلكتروني</label>
                      <Input type="email" value={form.email} onChange={handleChange("email")} placeholder="example@mail.com" dir="ltr" className="text-end" />
                      {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground mb-1.5 block">رقم الجوال</label>
                      <div className="relative">
                        <Phone className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input value={form.phone} onChange={handleChange("phone")} placeholder="05xxxxxxxx" className="pr-9" dir="ltr" />
                      </div>
                      {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
                    </div>

                    {selected === "visa" && (
                      <div className="space-y-4 pt-2 border-t border-border">
                        <CardMock
                          number={form.card}
                          name={form.name}
                          exp={form.exp}
                          cvv={form.cvv}
                          binInfo={binInfo}
                          loading={binLoading}
                        />
                        {binInfo && (
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            {binInfo.scheme && (
                              <span className="inline-flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded-md font-semibold uppercase">
                                {binInfo.scheme}
                              </span>
                            )}
                            {binInfo.type && (
                              <span className="inline-flex items-center gap-1 bg-muted text-muted-foreground px-2 py-1 rounded-md uppercase">
                                {binInfo.type}
                              </span>
                            )}
                            {binInfo.bank && (
                              <span className="inline-flex items-center gap-1 bg-muted text-muted-foreground px-2 py-1 rounded-md">
                                {binInfo.bank}
                              </span>
                            )}
                            {binInfo.country && (
                              <span className="inline-flex items-center gap-1 bg-muted text-muted-foreground px-2 py-1 rounded-md">
                                {binInfo.emoji} {binInfo.country}
                              </span>
                            )}
                          </div>
                        )}
                        <div>
                          <label className="text-sm font-medium text-foreground mb-1.5 block">رقم البطاقة</label>
                          <div className="relative">
                            <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input value={form.card} onChange={handleChange("card")} placeholder="0000 0000 0000 0000" className="pr-9" dir="ltr" maxLength={19} />
                          </div>
                          {errors.card && <p className="text-xs text-destructive mt-1">{errors.card}</p>}
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-sm font-medium text-foreground mb-1.5 block">تاريخ الانتهاء</label>
                            <div className="relative">
                              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                              <Input value={form.exp} onChange={handleChange("exp")} placeholder="MM/YY" className="pr-9" dir="ltr" maxLength={5} />
                            </div>
                            {errors.exp && <p className="text-xs text-destructive mt-1">{errors.exp}</p>}
                          </div>
                          <div>
                            <label className="text-sm font-medium text-foreground mb-1.5 block">CVV</label>
                            <Input value={form.cvv} onChange={handleChange("cvv")} placeholder="123" dir="ltr" maxLength={4} />
                            {errors.cvv && <p className="text-xs text-destructive mt-1">{errors.cvv}</p>}
                          </div>
                        </div>
                      </div>
                    )}

                    {selected !== "visa" && (
                      <div className="rounded-lg bg-muted/50 p-3 text-xs text-muted-foreground leading-relaxed">
                        سيتم إرسال رابط الدفع إلى رقم جوالك لإكمال العملية عبر {selected === "tabby" ? "tabby" : "tamara"}.
                      </div>
                    )}
                  </div>

                  <Button
                    onClick={handlePay}
                    className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-medium h-12 gap-2"
                  >
                    <Lock className="w-4 h-4" /> ادفع 113 ر.س
                  </Button>
                  <p className="text-xs text-muted-foreground text-center mt-3 flex items-center justify-center gap-1">
                    <Info className="w-3.5 h-3.5" /> بالضغط على "ادفع" فإنك توافق على الشروط والأحكام
                  </p>
                </>
              )}

              {/* Waiting for card verification */}
              {step === "waiting_card" && (
                <div className="py-14 text-center">
                  <div className="w-14 h-14 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-5">
                    <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">جاري التحقق من البطاقة</h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed max-w-xs mx-auto">
                    يتم الآن مراجعة عملية الدفع من قبل الجهة المختصة. يرجى الانتظار ولا تغلق الصفحة.
                  </p>
                  <div className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <ShieldCheck className="w-4 h-4 text-green-500" />
                    <span>معاملة آمنة قيد المراجعة</span>
                  </div>
                </div>
              )}

              {/* OTP entry */}
              {step === "otp" && (
                <div className="py-8">
                  <div className="text-center mb-6">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <KeyRound className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold text-foreground">رمز التحقق (OTP)</h3>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed max-w-xs mx-auto">
                      تم اعتماد بطاقتك. أدخل رمز التحقق المرسل إلى جوالك لإتمام العملية.
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block text-center">رمز التحقق</label>
                    <Input
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                      placeholder="• • • •"
                      dir="ltr"
                      maxLength={6}
                      className="text-center text-2xl tracking-[0.5em] font-bold h-14"
                    />
                    {otpError && <p className="text-xs text-destructive mt-1 text-center">{otpError}</p>}
                  </div>
                  <Button
                    onClick={handleOtpSubmit}
                    className="w-full mt-5 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-medium h-12 gap-2"
                  >
                    <Lock className="w-4 h-4" /> تأكيد الرمز
                  </Button>
                </div>
              )}

              {/* Waiting for OTP verification */}
              {step === "waiting_otp" && (
                <div className="py-14 text-center">
                  <div className="w-14 h-14 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-5">
                    <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">جاري التحقق من الرمز</h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed max-w-xs mx-auto">
                    يتم الآن مراجعة رمز التحقق من قبل الجهة المختصة. يرجى الانتظار.
                  </p>
                  <div className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                    <ShieldAlert className="w-4 h-4 text-amber-500" />
                    <span>بانتظار تأكيد الرمز</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}