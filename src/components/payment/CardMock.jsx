import { Loader2, Wifi } from "lucide-react";

// Map scheme to brand label/gradient
const schemeStyles = {
  visa: { label: "VISA", gradient: "from-[#1A1F71] via-[#2A3996] to-[#0E1380]" },
  mastercard: { label: "Mastercard", gradient: "from-[#1a1a1a] via-[#333] to-[#000]" },
  amex: { label: "AMEX", gradient: "from-[#006FCF] via-[#1B83C9] to-[#0057A0]" },
  mada: { label: "mada", gradient: "from-[#1A8A5B] via-[#22A56B] to-[#0F6B43]" },
  discover: { label: "DISCOVER", gradient: "from-[#FF6B00] via-[#F7941D] to-[#E05E00]" },
};

function detectScheme(bin) {
  const n = String(bin || "").replace(/\D/g, "");
  if (!n) return null;
  if (n.startsWith("4")) return "visa";
  if (/^5[1-5]/.test(n) || /^2(2|3|4|5|6|7)/.test(n)) return "mastercard";
  if (/^3[47]/.test(n)) return "amex";
  if (/^(6011|65|64)/.test(n)) return "discover";
  if (/^4(0|5|6)/.test(n) && n.length >= 6) return "mada"; // rough mada range
  return null;
}

export default function CardMock({ number, name, exp, cvv, binInfo, loading }) {
  const digits = String(number || "").replace(/\D/g, "");
  const scheme = binInfo?.scheme || detectScheme(digits);
  const style = schemeStyles[scheme] || { label: "CARD", gradient: "from-[#1a1a2e] via-[#2a2a4e] to-[#0f0f23]" };
  const masked = digits.padEnd(16, "•").replace(/(.{4})/g, "$1 ").trim();
  const display = (binInfo?.type ? String(binInfo.type).toUpperCase() : "") ;
  const brand = binInfo?.brand ? String(binInfo.brand).toUpperCase() : style.label;

  return (
    <div className="relative w-full aspect-[1.586/1] max-w-sm mx-auto rounded-2xl overflow-hidden shadow-xl" dir="ltr">
      <div className={`absolute inset-0 bg-gradient-to-br ${style.gradient}`} />
      {/* Decorative circles */}
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10" />
      <div className="absolute -bottom-16 -left-10 w-48 h-48 rounded-full bg-white/5" />
      <div className="absolute inset-0 p-5 flex flex-col justify-between text-white">
        {/* Top row */}
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin text-white/70" />
              ) : binInfo?.bank ? (
                <span className="text-xs font-semibold text-white/90 truncate max-w-[160px]">{binInfo.bank}</span>
              ) : (
                <span className="text-xs font-medium text-white/50">Bank</span>
              )}
            </div>
            {binInfo?.country && (
              <div className="flex items-center gap-1 text-[10px] text-white/60">
                {binInfo.emoji && <span>{binInfo.emoji}</span>}
                <span>{binInfo.country}</span>
              </div>
            )}
          </div>
          <Wifi className="w-6 h-6 text-white/70 rotate-90" />
        </div>

        {/* Chip */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-8 rounded-md bg-gradient-to-br from-yellow-200 via-yellow-400 to-yellow-600 shadow-inner" />
          {display && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/80 bg-white/10 px-2 py-0.5 rounded">
              {display}
            </span>
          )}
        </div>

        {/* Card number */}
        <div className="font-mono text-lg sm:text-xl tracking-[0.15em] drop-shadow-sm">
          {masked || "•••• •••• •••• ••••"}
        </div>

        {/* Bottom row */}
        <div className="flex items-end justify-between">
          <div className="min-w-0">
            <div className="text-[9px] uppercase text-white/50 tracking-wide">Card Holder</div>
            <div className="text-sm font-medium truncate max-w-[180px]">{name || "FULL NAME"}</div>
          </div>
          <div>
            <div className="text-[9px] uppercase text-white/50 tracking-wide">Expires</div>
            <div className="text-sm font-medium">{exp || "MM/YY"}</div>
          </div>
          <div className="text-right">
            <div className="text-[9px] uppercase text-white/50 tracking-wide">CVV</div>
            <div className="text-sm font-medium">{cvv ? "•••" : "•••"}</div>
          </div>
          <div className="text-lg font-extrabold italic tracking-tight ml-2">{brand}</div>
        </div>
      </div>
    </div>
  );
}