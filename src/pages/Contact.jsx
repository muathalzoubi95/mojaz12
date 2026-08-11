import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Mail, Phone, MapPin, Send, CheckCircle2, Facebook, Twitter, Instagram, Linkedin
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-background" dir="rtl">
      {/* Hero */}
      <section className="bg-gradient-to-b from-secondary to-background py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full text-sm">تواصل معنا</span>
          <h1 className="text-3xl md:text-5xl font-bold mt-4 text-background">
            نحن هنا <span className="text-primary">لمساعدتك</span>
          </h1>
          <p className="mt-5 text-background/80 max-w-2xl mx-auto leading-relaxed">
            لديك سؤال أو استفسار حول خدمات موجز؟ فريقنا جاهز للرد عليك وتقديم الدعم الذي تحتاجه.
          </p>
        </div>
      </section>

      {/* Contact methods + form */}
      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-8">
          {/* Methods */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground mb-2">طرق التواصل</h2>
            <a href="mailto:support@mojaz.com.sa" className="flex items-center gap-3 bg-card border border-border rounded-xl p-4 hover:shadow-md transition-shadow">
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">البريد الإلكتروني</div>
                <div className="font-bold text-foreground text-sm" dir="ltr">support@mojaz.com.sa</div>
              </div>
            </a>
            <a href="tel:+966920000000" className="flex items-center gap-3 bg-card border border-border rounded-xl p-4 hover:shadow-md transition-shadow">
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">الهاتف</div>
                <div className="font-bold text-foreground text-sm" dir="ltr">920000000</div>
              </div>
            </a>
            <div className="flex items-center gap-3 bg-card border border-border rounded-xl p-4">
              <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">العنوان</div>
                <div className="font-bold text-foreground text-sm">الرياض، المملكة العربية السعودية</div>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <span className="text-sm text-muted-foreground">تابعنا:</span>
              <a href="https://twitter.com/mojaz_sa" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="https://instagram.com/mojaz_sa" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="https://www.facebook.com/MojazApp" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"><Facebook className="w-4 h-4" /></a>
              <a href="https://www.linkedin.com/company/mojazsa" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Form */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">أرسل رسالة</h2>
            {sent ? (
              <div className="text-center py-10">
                <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="font-bold text-foreground">تم إرسال رسالتك</h3>
                <p className="text-sm text-muted-foreground mt-2">سنتواصل معك في أقرب وقت ممكن. شكرًا لتواصلك معنا.</p>
                <Button onClick={() => { setSent(false); setForm({ name: "", email: "", message: "" }); }} variant="outline" className="mt-5">
                  إرسال رسالة أخرى
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">الاسم</label>
                  <Input value={form.name} onChange={handleChange("name")} placeholder="اسمك الكامل" required />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">البريد الإلكتروني</label>
                  <Input type="email" value={form.email} onChange={handleChange("email")} placeholder="example@mail.com" dir="ltr" className="text-end" required />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">الرسالة</label>
                  <Textarea value={form.message} onChange={handleChange("message")} placeholder="كيف يمكننا مساعدتك؟" rows={4} required />
                </div>
                <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                  <Send className="w-4 h-4" /> إرسال
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}