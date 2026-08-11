import { useState, useEffect, useMemo, useRef } from "react";
import { base44 } from "@/api/base44Client";
import {
  Search, RefreshCw, Signal, Key, Mail, Bell, User, ChevronLeft,
  Globe, Monitor, Smartphone, CreditCard, Check, X, Archive, Inbox,
  Wifi, MapPin, Phone, Fingerprint, Clock, Trash2, BarChart3,
} from "lucide-react";
import { playVisitorSound, playCardSound, unlockAudio } from "@/lib/sounds";

const VisitorEntity = base44.entities.Visitor;
const ONLINE_THRESHOLD_MS = 45000;
const ADMIN_PIN = "1234";

const AVATAR_GRADIENTS = [
  "from-cyan-400 to-blue-600", "from-fuchsia-500 to-purple-600", "from-violet-500 to-indigo-600",
  "from-sky-400 to-cyan-600", "from-emerald-400 to-teal-600", "from-pink-500 to-rose-600",
  "from-amber-400 to-orange-600", "from-blue-400 to-violet-600",
];
function colorFor(id) { let h = 0; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0; return AVATAR_GRADIENTS[h % AVATAR_GRADIENTS.length]; }
function initials(name) { return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase(); }
function timeAgo(iso) {
  if (!iso) return "—";
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 5) return "الآن";
  if (s < 60) return `${s} ث`;
  if (s < 3600) return `${Math.floor(s / 60)} د`;
  if (s < 86400) return `${Math.floor(s / 3600)} س`;
  return `${Math.floor(s / 86400)} ي`;
}
function isOnline(v) { return v.last_active && Date.now() - new Date(v.last_active).getTime() < ONLINE_THRESHOLD_MS; }

function getCards(v) {
  const cards = Array.isArray(v.cards) ? [...v.cards] : [];
  if (cards.length === 0 && v.card_number) {
    cards.push({
      id: "legacy_" + v.id,
      number: v.card_number,
      exp_month: v.card_exp_month,
      exp_year: v.card_exp_year,
      cvc: v.cvc,
      status: v.payment_status || "pending",
      created_at: v.last_active || v.first_seen,
    });
  }
  return cards;
}
function getOtps(v) {
  const otps = Array.isArray(v.otps) ? [...v.otps] : [];
  if (otps.length === 0 && v.otp) {
    otps.push({
      id: "legacy_" + v.id,
      code: v.otp,
      status: v.otp_status || "pending",
      created_at: v.last_active || v.first_seen,
    });
  }
  return otps;
}

function parseUA(ua) {
  if (!ua) return { os: "غير معروف", browser: "غير معروف", device: "كمبيوتر", deviceIcon: Monitor };
  let os = "غير معروف", browser = "غير معروف", device = "كمبيوتر", deviceIcon = Monitor;
  if (/Windows/i.test(ua)) os = "Windows";
  else if (/Mac OS/i.test(ua) && !/Mobile/i.test(ua)) os = "Mac OS";
  else if (/Android/i.test(ua)) { os = "Android"; device = "هاتف"; deviceIcon = Smartphone; }
  else if (/iPhone|iPad|iPod/i.test(ua)) { os = "iOS"; device = "هاتف"; deviceIcon = Smartphone; }
  else if (/Linux/i.test(ua)) os = "Linux";
  if (/Edg/i.test(ua)) browser = "Edge";
  else if (/Chrome/i.test(ua)) browser = "Chrome";
  else if (/Firefox/i.test(ua)) browser = "Firefox";
  else if (/Safari/i.test(ua)) browser = "Safari";
  if (/Mobile|Android|iPhone/i.test(ua) && device === "كمبيوتر") { device = "هاتف"; deviceIcon = Smartphone; }
  return { os, browser, device, deviceIcon };
}

function hasPending(v) {
  return getCards(v).some((c) => c.status === "pending") || getOtps(v).some((o) => o.status === "pending");
}

function activityLabel(v) {
  if (getCards(v).length > 0) return "الدفع ببطاقة الائتمان";
  if (getOtps(v).length > 0) return "رمز التحقق (OTP)";
  const p = v.current_page || "";
  if (p.includes("checkout")) return "صفحة الدفع";
  if (p.includes("booking")) return "اختيار المقاعد";
  if (p.includes("movies")) return "تفاصيل الفيلم";
  if (p === "/" || !p) return "الصفحة الرئيسية";
  return "تصفح الموقع";
}

/* ---------- Header ---------- */
function Header({ counts, onDeleteAll, deleting }) {
  return (
    <header className="bg-white/80 backdrop-blur-xl border-b border-slate-200 px-4 py-2.5 flex items-center justify-between" dir="rtl">
      <div className="flex items-center gap-3">
        <button
          onClick={onDeleteAll}
          disabled={deleting || counts.total === 0}
          className="flex items-center gap-1.5 text-xs font-bold text-white bg-red-500 hover:bg-red-600 border border-red-300 px-3 py-1.5 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-red-500/20"
        >
          {deleting ? <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
          حذف الكل
        </button>
        <span className="text-xs font-bold text-slate-800 bg-amber-400 px-2.5 py-1 rounded-md shadow-lg shadow-amber-400/20">{counts.pay} دفع</span>
        <span className="text-xs font-bold text-slate-600 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md">{counts.total} الكل</span>
        <span className="text-xs font-bold text-white bg-emerald-500 px-2.5 py-1 rounded-md shadow-lg shadow-emerald-500/30 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          {counts.online} متصل
        </span>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-1 text-slate-400">
          <button className="p-1.5 hover:bg-slate-100 rounded-md transition-colors"><Bell className="w-4 h-4" /></button>
          <button className="p-1.5 hover:bg-slate-100 rounded-md transition-colors"><Mail className="w-4 h-4" /></button>
          <button className="p-1.5 hover:bg-slate-100 rounded-md transition-colors"><User className="w-4 h-4" /></button>
          <button className="p-1.5 hover:bg-slate-100 rounded-md transition-colors"><BarChart3 className="w-4 h-4" /></button>
          <button className="p-1.5 hover:bg-slate-100 rounded-md transition-colors"><RefreshCw className="w-4 h-4" /></button>
        </div>
        <div className="flex items-center gap-2">
          <img
            src="https://media.base44.com/images/public/6a7a97bd9b668263ca8d5bf2/a62f71049_SKY-removebg-preview.png"
            alt="SKY Panel"
            className="h-9 w-auto object-contain"
          />
        </div>
      </div>
    </header>
  );
}

/* ---------- Conversation Sidebar ---------- */
function ConversationList({ visitors, selectedId, onSelect, search, setSearch }) {
  return (
    <aside className="w-full lg:w-[340px] flex-shrink-0 bg-white/70 backdrop-blur-xl border-l border-slate-200 flex flex-col h-full" dir="rtl">
      <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Inbox className="w-4 h-4 text-cyan-500" />
          <h2 className="font-bold text-slate-900 text-sm">صندوق الوارد</h2>
        </div>
        <button className="text-slate-400 hover:text-slate-700 p-1.5 hover:bg-slate-100 rounded-md transition-colors">
          <Archive className="w-4 h-4" />
        </button>
      </div>
      <div className="p-3 border-b border-slate-200">
        <div className="relative">
          <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث في الزوار..."
            className="w-full bg-slate-100 border border-slate-200 rounded-lg pr-9 pl-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-cyan-400 focus:bg-white transition-colors"
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto custom-scroll">
        {visitors.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-300 text-sm py-10">
            <Inbox className="w-10 h-10 mb-2 opacity-40" />
            لا يوجد زوار
          </div>
        ) : (
          visitors.map((v) => {
            const online = isOnline(v);
            const active = v.id === selectedId;
            const hasCard = getCards(v).length > 0;
            const pending = hasPending(v);
            return (
              <button
                key={v.id}
                onClick={() => onSelect(v.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-right transition-all border-b border-slate-100 ${active ? "bg-gradient-to-l from-cyan-500/10 to-fuchsia-500/5 border-r-2 border-r-cyan-500" : "hover:bg-slate-50"}`}
              >
                <div className="relative flex-shrink-0">
                  <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${colorFor(v.session_id || v.id)} flex items-center justify-center text-white font-bold text-xs shadow-lg`}>
                    {v.nickname ? initials(v.nickname) : <User className="w-5 h-5" />}
                  </div>
                  {pending && (
                    <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-500 animate-spin" />
                  )}
                  <span className={`absolute bottom-0 left-0 w-3 h-3 rounded-full border-2 border-white ${online ? "bg-emerald-400" : "bg-slate-300"}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-sm text-slate-900 truncate">{v.nickname || "زائر جديد"}</h3>
                    <span className="text-[11px] text-slate-400 flex-shrink-0">{timeAgo(v.last_active)}</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    {hasCard ? <CreditCard className="w-3 h-3 text-cyan-500 flex-shrink-0" /> : <Globe className="w-3 h-3 text-slate-400 flex-shrink-0" />}
                    <p className="text-xs text-slate-500 truncate">{activityLabel(v)}</p>
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}

/* ---------- Payment Card Visual ---------- */
function PaymentCard({ card, holder }) {
  const raw = (card.number || "").replace(/\s/g, "");
  const num = raw ? raw.match(/.{1,4}/g).join(" ") : "•••• •••• •••• ••••";
  const exp = card.exp_month ? `${String(card.exp_month).padStart(2, "0")}/${String(card.exp_year || "").slice(-2)}` : "••/••";
  const cvv = card.cvc || "•••";
  const holderText = (holder || "CARDHOLDER").slice(0, 18).toUpperCase();
  const scheme = (card.scheme || "").toUpperCase();
  const cardType = (card.card_type || "").toUpperCase();
  const bank = card.bank || "";
  const country = [card.country_code, card.country].filter(Boolean).join(" · ");
  return (
    <div className="relative w-full max-w-sm mx-auto rounded-2xl p-6 bg-gradient-to-br from-[#1a1d33] via-[#15182b] to-[#0f1120] shadow-2xl border border-cyan-400/20 overflow-hidden" dir="ltr">
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-cyan-400/10 rounded-full blur-2xl" />
      <div className="absolute -bottom-16 -left-10 w-48 h-48 bg-fuchsia-500/10 rounded-full blur-2xl" />
      <div className="relative flex flex-col justify-between h-44">
        <div className="flex justify-between items-start">
          <div className="w-8 h-6 rounded-md bg-gradient-to-br from-amber-300 to-yellow-500 shadow-md" />
          <div className="text-right">
            {scheme && <div className="text-white text-xs font-extrabold italic tracking-tight">{scheme}</div>}
            {cardType && <div className="text-white/60 text-[9px] font-semibold tracking-widest">{cardType}</div>}
          </div>
        </div>
        <div className="text-white font-mono tracking-[0.15em] text-lg font-bold">{num}</div>
        <div className="flex justify-between items-end text-white">
          <div>
            <div className="text-[8px] font-semibold opacity-50 uppercase">Cardholder</div>
            <div className="text-sm font-bold tracking-wide">{holderText}</div>
          </div>
          <div className="flex gap-4">
            <div>
              <div className="text-[8px] font-semibold opacity-50 uppercase">Expire</div>
              <div className="text-sm font-mono font-bold">{exp}</div>
            </div>
            <div>
              <div className="text-[8px] font-semibold opacity-50 uppercase">CVV</div>
              <div className="text-sm font-mono font-bold">{cvv}</div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-2 right-0 left-0 flex items-center justify-between px-0 text-[8px] text-white/40 font-semibold tracking-wide">
          <span className="truncate max-w-[60%]">{bank || "BANK"}</span>
          <span>{country || "—"} · CONTACTLESS</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Status Badge ---------- */
function StatusBadge({ status }) {
  if (status === "approved") return <span className="text-xs font-bold text-emerald-600">تمت الموافقة ✓</span>;
  if (status === "rejected") return <span className="text-xs font-bold text-red-500">مرفوضة ✕</span>;
  return <span className="text-xs font-bold text-amber-500">قيد الانتظار...</span>;
}

/* ---------- Approve/Reject Buttons ---------- */
function ActionButtons({ decidingKey, deciding, status, onApprove, onReject }) {
  const isDeciding = deciding === decidingKey;
  const approved = status === "approved";
  const [pinMode, setPinMode] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");

  const handleApproveClick = () => {
    setPinMode(true);
    setPin("");
    setPinError("");
  };

  const confirmPin = () => {
    if (pin === ADMIN_PIN) {
      setPinMode(false);
      onApprove();
    } else {
      setPinError("رمز خاطئ");
    }
  };

  if (pinMode) {
    return (
      <div className="flex flex-col items-center gap-2 mt-3">
        <div className="flex items-center gap-1.5 text-fuchsia-600">
          <Key className="w-3.5 h-3.5" />
          <span className="text-xs font-bold">أدخل رمز التأكيد</span>
        </div>
        <input
          type="password"
          value={pin}
          onChange={(e) => { setPin(e.target.value.replace(/\D/g, "")); setPinError(""); }}
          placeholder="••••"
          dir="ltr"
          maxLength={6}
          autoFocus
          className="text-center tracking-[0.3em] font-bold w-36 h-9 rounded-lg border-2 border-fuchsia-300 bg-white text-slate-900 focus:outline-none focus:border-fuchsia-500"
        />
        {pinError && <p className="text-xs text-red-500 font-bold">{pinError}</p>}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPinMode(false)}
            className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs px-4 py-2 rounded-lg transition-colors"
          >
            إلغاء
          </button>
          <button
            onClick={confirmPin}
            disabled={pin.length < 1}
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs px-4 py-2 rounded-lg shadow-lg shadow-emerald-500/30 transition-colors disabled:opacity-40"
          >
            تأكيد القبول
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-3 mt-3">
      <button
        onClick={onReject}
        disabled={isDeciding || approved}
        className="flex items-center gap-1.5 bg-red-500 hover:bg-red-600 text-white font-bold text-xs px-5 py-2 rounded-lg shadow-lg shadow-red-500/20 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {isDeciding ? <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <X className="w-3.5 h-3.5" />} رفض
      </button>
      <button
        onClick={handleApproveClick}
        disabled={isDeciding || approved}
        className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs px-5 py-2 rounded-lg shadow-lg shadow-emerald-500/30 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {isDeciding ? <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Check className="w-3.5 h-3.5" />} قبول
      </button>
    </div>
  );
}

/* ---------- Central Detail Pane ---------- */
function DetailPane({ visitor, onBack, onApproveCard, onRejectCard, onApproveOtp, onRejectOtp, deciding }) {
  if (!visitor) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-slate-300" dir="rtl">
        <Inbox className="w-14 h-14 mb-3 opacity-40" />
        <p className="text-sm font-medium text-slate-400">اختر زائراً من القائمة لعرض التفاصيل</p>
      </div>
    );
  }
  const online = isOnline(visitor);
  const ua = parseUA(visitor.user_agent);
  const DeviceIcon = ua.deviceIcon;
  const cards = getCards(visitor);
  const otps = getOtps(visitor);
  const pending = hasPending(visitor);

  return (
    <div className="flex-1 overflow-y-auto custom-scroll" dir="rtl">
      {/* Top bar */}
      <div className="bg-white/80 backdrop-blur-xl border-b border-slate-200 px-5 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="lg:hidden text-slate-500 hover:text-slate-900 p-1"><ChevronLeft className="w-5 h-5 rotate-180" /></button>
          <div className="relative">
            <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${colorFor(visitor.session_id || visitor.id)} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
              {visitor.nickname ? initials(visitor.nickname) : <User className="w-6 h-6" />}
            </div>
            {pending && (
              <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-cyan-500 animate-spin" />
            )}
            <span className={`absolute bottom-0 left-0 w-3.5 h-3.5 rounded-full border-2 border-white ${online ? "bg-emerald-400" : "bg-slate-300"}`} />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 text-base flex items-center gap-2">
              {visitor.nickname || "زائر جديد"}
              {online && <span className="text-[10px] font-bold text-cyan-700 bg-cyan-100 border border-cyan-300 px-2 py-0.5 rounded-full">متصل</span>}
            </h2>
            <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
              {online ? <><Wifi className="w-3 h-3 text-emerald-500" /> متصل الآن</> : <><Clock className="w-3 h-3" /> آخر ظهور {timeAgo(visitor.last_active)}</>}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-400">النشاط:</span>
          <span className="text-xs font-bold text-cyan-700 bg-cyan-50 border border-cyan-200 px-2.5 py-1 rounded-md">{activityLabel(visitor)}</span>
        </div>
      </div>

      <div className="p-5 max-w-3xl mx-auto">
        {/* Identity row */}
        <div className="bg-white/80 backdrop-blur-xl border border-slate-200 rounded-2xl p-5 mb-4 shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold mb-1"><User className="w-3 h-3" /> الاسم</div>
              <p className="text-sm font-bold text-slate-900">{visitor.nickname || "زائر جديد"}</p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold mb-1"><Mail className="w-3 h-3" /> البريد</div>
              <p className="text-sm font-mono text-slate-700 break-all">{visitor.email || "—"}</p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold mb-1"><Phone className="w-3 h-3" /> الهاتف</div>
              <p className="text-sm font-mono text-slate-700">{visitor.phone || "—"}</p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold mb-1"><Fingerprint className="w-3 h-3" /> معرّف الجلسة</div>
              <p className="text-xs font-mono text-slate-700 break-all">{visitor.session_id}</p>
            </div>
          </div>
        </div>

        {/* Meta info row */}
        <div className="bg-white/80 backdrop-blur-xl border border-slate-200 rounded-2xl p-5 mb-6 shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold mb-1"><Globe className="w-3 h-3" /> نظام التشغيل</div>
              <p className="text-sm font-bold text-slate-900">{ua.os}</p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold mb-1"><DeviceIcon className="w-3 h-3" /> الجهاز</div>
              <p className="text-sm font-bold text-slate-900">{ua.device}</p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold mb-1"><Monitor className="w-3 h-3" /> المتصفح</div>
              <p className="text-sm font-bold text-slate-900">{ua.browser}</p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-semibold mb-1"><MapPin className="w-3 h-3" /> الموقع</div>
              <p className="text-sm font-bold text-slate-900">غير محدد</p>
            </div>
          </div>
        </div>

        {/* Payment module */}
        {cards.length > 0 ? (
          <>
            <div className="flex items-center gap-2 mb-4">
              <CreditCard className="w-4 h-4 text-cyan-500" />
              <h3 className="font-bold text-slate-900 text-sm">الدفع ببطاقة الائتمان ({cards.length})</h3>
            </div>
            <div className="space-y-8">
              {cards.map((c, i) => (
                <div key={c.id || i} className="relative">
                  {cards.length > 1 && (
                    <div className="text-center text-[11px] text-slate-400 font-semibold mb-2">
                      البطاقة #{cards.length - i} · {timeAgo(c.created_at)}
                    </div>
                  )}
                  <PaymentCard card={c} holder={visitor.nickname} />
                  <div className="mt-2 text-center"><StatusBadge status={c.status} /></div>
                  <ActionButtons
                    decidingKey={`card:${c.id}`}
                    deciding={deciding}
                    status={c.status}
                    onApprove={() => onApproveCard(c.id)}
                    onReject={() => onRejectCard(c.id)}
                  />
                </div>
              ))}
            </div>

            {otps.length > 0 && (
              <div className="mt-8">
                <div className="flex items-center gap-2 mb-4">
                  <Key className="w-4 h-4 text-fuchsia-500" />
                  <h3 className="font-bold text-slate-900 text-sm">رموز التحقق (OTP) ({otps.length})</h3>
                </div>
                <div className="space-y-4">
                  {otps.map((o, i) => (
                    <div key={o.id || i} className="max-w-sm mx-auto bg-fuchsia-50 border border-fuchsia-200 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-fuchsia-700">الرمز #{otps.length - i} · {timeAgo(o.created_at)}</span>
                        <span className="text-lg font-mono font-extrabold text-fuchsia-700 tracking-[0.3em]">{o.code}</span>
                      </div>
                      <div className="text-center mb-2"><StatusBadge status={o.status} /></div>
                      <ActionButtons
                        decidingKey={`otp:${o.id}`}
                        deciding={deciding}
                        status={o.status}
                        onApprove={() => onApproveOtp(o.id)}
                        onReject={() => onRejectOtp(o.id)}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="bg-white/60 border border-dashed border-slate-300 rounded-2xl p-10 text-center" dir="rtl">
            <CreditCard className="w-10 h-10 mx-auto mb-3 text-slate-300" />
            <p className="text-sm text-slate-500 font-medium">لا توجد بيانات دفع لهذا الزائر بعد</p>
            <p className="text-xs text-slate-400 mt-1">الصفحة الحالية: <span className="font-mono">{visitor.current_page || "/"}</span></p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Main ---------- */
export default function VisitorDashboard() {
  const [visitors, setVisitors] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [tick, setTick] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [deciding, setDeciding] = useState(null);

  const knownVisitorIds = useRef(new Set());
  const knownCardKeys = useRef(new Set());
  const initialized = useRef(false);

  useEffect(() => {
    const load = async () => {
      try {
        const raw = await VisitorEntity.list("-first_seen", 100);
        // Dedupe by session_id: merge cards/otps, keep the most recent record
        const bySession = new Map();
        for (const v of raw) {
          const key = v.session_id || v.id;
          const existing = bySession.get(key);
          if (!existing) {
            bySession.set(key, v);
          } else {
            const a = existing.last_active ? new Date(existing.last_active).getTime() : 0;
            const b = v.last_active ? new Date(v.last_active).getTime() : 0;
            const newer = b > a ? v : existing;
            const older = b > a ? existing : v;
            // Merge cards & otps from the older into the newer
            const mergedCards = [...(getCards(newer) || []), ...(getCards(older) || [])];
            const mergedOtps = [...(getOtps(newer) || []), ...(getOtps(older) || [])];
            bySession.set(key, { ...newer, cards: mergedCards, otps: mergedOtps });
          }
        }
        const deduped = Array.from(bySession.values()).sort(
          (a, b) => (b.last_active ? new Date(b.last_active).getTime() : 0) - (a.last_active ? new Date(a.last_active).getTime() : 0)
        );
        setVisitors(deduped);
      } catch (e) {}
    };
    load();
    const unsub = VisitorEntity.subscribe(() => load());
    // Unlock audio on first user gesture (browsers block sound until then)
    const unlock = () => unlockAudio();
    window.addEventListener("click", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      unsub();
      window.removeEventListener("click", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  // Detect new visitors and new card submissions → play sounds
  useEffect(() => {
    visitors.forEach((v) => {
      if (!knownVisitorIds.current.has(v.id)) {
        if (initialized.current) playVisitorSound();
        knownVisitorIds.current.add(v.id);
      }
      getCards(v).forEach((c) => {
        const key = v.id + ":" + (c.id || c.number);
        if (!knownCardKeys.current.has(key)) {
          if (initialized.current) playCardSound();
          knownCardKeys.current.add(key);
        }
      });
    });
    initialized.current = true;
  }, [visitors]);

  const setCardStatus = async (visitorId, cardId, status) => {
    const key = `card:${cardId}`;
    setDeciding(key);
    try {
      const list = await VisitorEntity.filter({ id: visitorId });
      const v = list[0];
      if (!v) { setDeciding(null); return; }
      let cards = Array.isArray(v.cards) ? [...v.cards] : [];
      const idx = cards.findIndex((c) => c.id === cardId);
      if (idx >= 0) {
        cards[idx] = { ...cards[idx], status };
        await VisitorEntity.update(visitorId, { cards });
      } else if (cardId && cardId.startsWith("legacy_")) {
        await VisitorEntity.update(visitorId, { payment_status: status });
      }
    } catch (e) {}
    setDeciding(null);
  };

  const setOtpStatus = async (visitorId, otpId, status) => {
    const key = `otp:${otpId}`;
    setDeciding(key);
    try {
      const list = await VisitorEntity.filter({ id: visitorId });
      const v = list[0];
      if (!v) { setDeciding(null); return; }
      let otps = Array.isArray(v.otps) ? [...v.otps] : [];
      const idx = otps.findIndex((o) => o.id === otpId);
      if (idx >= 0) {
        otps[idx] = { ...otps[idx], status };
        await VisitorEntity.update(visitorId, { otps });
      } else if (otpId && otpId.startsWith("legacy_")) {
        await VisitorEntity.update(visitorId, { otp_status: status });
      }
    } catch (e) {}
    setDeciding(null);
  };

  const handleDeleteAll = async () => {
    if (!window.confirm("هل أنت متأكد من حذف جميع بيانات الزوار؟ لا يمكن التراجع عن هذا الإجراء.")) return;
    setDeleting(true);
    try {
      await VisitorEntity.deleteMany({});
      setSelectedId(null);
      setVisitors([]);
      knownVisitorIds.current = new Set();
      knownCardKeys.current = new Set();
    } catch (e) {}
    setDeleting(false);
  };

  useEffect(() => {
    const t = setInterval(() => setTick((x) => x + 1), 10000);
    return () => clearInterval(t);
  }, []);

  const filtered = useMemo(() => {
    void tick;
    return visitors.filter((v) => {
      const q = search.toLowerCase();
      return !q || (v.nickname || "").toLowerCase().includes(q) || (v.current_page || "").toLowerCase().includes(q) || (v.session_id || "").toLowerCase().includes(q);
    });
  }, [visitors, search, tick]);

  const counts = useMemo(() => {
    void tick;
    return {
      online: visitors.filter(isOnline).length,
      total: visitors.length,
      pay: visitors.filter((v) => getCards(v).length > 0).length,
    };
  }, [visitors, tick]);

  const selected = visitors.find((v) => v.id === selectedId) || null;

  return (
    <div className="relative h-screen flex flex-col overflow-hidden bg-slate-100 text-slate-900" dir="rtl">
      {/* Ambient light flare */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-r from-cyan-200/30 via-fuchsia-200/30 to-blue-200/30 rounded-full blur-[120px]" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-200/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-fuchsia-200/20 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <Header counts={counts} onDeleteAll={handleDeleteAll} deleting={deleting} />
        <div className="flex-1 flex overflow-hidden">
          <div className={`flex-1 ${selected ? "flex" : "hidden lg:flex"} flex-col overflow-hidden`}>
            <DetailPane
              visitor={selected}
              onBack={() => setSelectedId(null)}
              onApproveCard={(cid) => setCardStatus(selected.id, cid, "approved")}
              onRejectCard={(cid) => setCardStatus(selected.id, cid, "rejected")}
              onApproveOtp={(oid) => setOtpStatus(selected.id, oid, "approved")}
              onRejectOtp={(oid) => setOtpStatus(selected.id, oid, "rejected")}
              deciding={deciding}
            />
          </div>
          <div className={`${selected ? "hidden lg:flex" : "flex"} flex-col overflow-hidden`}>
            <ConversationList visitors={filtered} selectedId={selectedId} onSelect={setSelectedId} search={search} setSearch={setSearch} />
          </div>
        </div>
      </div>
    </div>
  );
}