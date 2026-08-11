import { Link } from "react-router-dom";
import { Facebook, Youtube, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-10 border-b border-background/10">
          <div>
            <span className="font-bold text-2xl text-primary">موجز</span>
            <p className="text-background/60 text-sm mt-2 max-w-sm">
              المنصة السعودية الرائدة لتقارير تاريخ المركبات، نساعدك على اتخاذ قرار الشراء الصحيح.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a href="https://onelink.to/s7asec" target="_blank" rel="noopener noreferrer">
              <img src="https://media.base44.com/images/public/6a7a97bd9b668263ca8d5bf2/e6e50d63f_mojaz_com_sa_download-app-store_d5c3c132.svg" alt="App Store" className="h-10 w-auto" />
            </a>
            <a href="https://onelink.to/s7asec" target="_blank" rel="noopener noreferrer">
              <img src="https://media.base44.com/images/public/6a7a97bd9b668263ca8d5bf2/1a404f16e_mojaz_com_sa_download-play-store_753ab38b.svg" alt="Google Play" className="h-10 w-auto" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 py-10">
          <div>
            <h4 className="font-bold text-background mb-3">عن موجز</h4>
            <div className="flex flex-col gap-2 text-sm text-background/70">
              <Link to="/About" className="hover:text-primary transition-colors">من نحن</Link>
              <a href="https://onelink.to/s7asec" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">تحميل التطبيق</a>
              <Link to="/About" className="hover:text-primary transition-colors">الاستبيان</Link>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-background mb-3">الخدمات</h4>
            <div className="flex flex-col gap-2 text-sm text-background/70">
              <Link to="/Services" className="hover:text-primary transition-colors">تقرير موجز</Link>
              <Link to="/Services" className="hover:text-primary transition-colors">الفحص الفني المتنقل</Link>
              <Link to="/Services" className="hover:text-primary transition-colors">التحقق من أهلية التمويل</Link>
              <Link to="/Services" className="hover:text-primary transition-colors">المكافآت والعروض</Link>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-background mb-3">الأسعار</h4>
            <div className="flex flex-col gap-2 text-sm text-background/70">
              <a href="#" className="hover:text-primary transition-colors">الأسعار</a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-background mb-3">موجز للأعمال</h4>
            <div className="flex flex-col gap-2 text-sm text-background/70">
              <a href="#" className="hover:text-primary transition-colors">خدمات الأعمال</a>
              <a href="#" className="hover:text-primary transition-colors">كن شريكًا</a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-background mb-3">تواصل معنا</h4>
            <div className="flex flex-col gap-2 text-sm text-background/70">
              <Link to="/contact" className="hover:text-primary transition-colors">تواصل معنا</Link>
              <a href="mailto:support@mojaz.com.sa" className="hover:text-primary transition-colors">الدعم عبر البريد</a>
              <a href="https://onelink.to/s7asec" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">مركز الدعم الفني</a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-8 border-t border-background/10">
          <div className="flex items-center gap-4">
            <a href="https://www.facebook.com/MojazApp" target="_blank" rel="noopener noreferrer" className="text-background/70 hover:text-primary transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://youtube.com/@mojaz_sa1126" target="_blank" rel="noopener noreferrer" className="text-background/70 hover:text-primary transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
            <a href="https://twitter.com/mojaz_sa" target="_blank" rel="noopener noreferrer" className="text-background/70 hover:text-primary transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="https://instagram.com/mojaz_sa" target="_blank" rel="noopener noreferrer" className="text-background/70 hover:text-primary transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/company/mojazsa" target="_blank" rel="noopener noreferrer" className="text-background/70 hover:text-primary transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 text-xs text-background/60 text-center">
            <span>الرقم الموحد للمنشأة : 7001398960</span>
            <span>الرقم الضريبي : 300075658500003</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 text-sm text-background/60">
          <a href="#" className="hover:text-primary transition-colors">الشروط والأحكام</a>
          <span>©2026 جميع الحقوق محفوظة لـ موجز</span>
        </div>
      </div>
    </footer>
  );
}