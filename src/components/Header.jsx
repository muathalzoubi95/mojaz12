import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ChevronDown, Menu, User, Briefcase, Globe, Search } from "lucide-react";

export default function Header() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [businessOpen, setBusinessOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm text-foreground py-2" 
          : "bg-background text-foreground border-b border-border/40 py-3"
      }`}
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img
              src="https://media.base44.com/images/public/6a7a97bd9b668263ca8d5bf2/1c8412e16_mojaz_com_sa_menu_f5120c61.svg"
              alt="موجز"
              className="h-8 sm:h-10 w-auto object-contain"
              onError={(e) => { e.target.style.display = "none"; e.target.nextElementSibling.style.display = "inline"; }}
            />
            <span className="font-bold text-2xl text-primary hidden">موجز</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 mx-auto">
            <Link to="/" className="px-3 py-2 text-sm font-medium rounded-md hover:bg-muted/50 hover:text-primary transition-colors">الصفحة الرئيسية</Link>

            <div
              className="relative group"
              onMouseEnter={() => setAboutOpen(true)}
              onMouseLeave={() => setAboutOpen(false)}
            >
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md hover:bg-muted/50 hover:text-primary transition-colors">
                عن موجز <ChevronDown className={`w-3.5 h-3.5 transition-transform ${aboutOpen ? 'rotate-180' : ''}`} />
              </button>
              {aboutOpen && (
                <div className="absolute top-full start-0 mt-1 w-48 rounded-xl bg-card text-card-foreground border border-border shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <Link to="/About" className="block px-4 py-2 text-sm hover:bg-primary/10 hover:text-primary transition-colors">من نحن</Link>
                  <a href="https://onelink.to/s7asec" target="_blank" rel="noopener noreferrer" className="block px-4 py-2 text-sm hover:bg-primary/10 hover:text-primary transition-colors">تحميل التطبيق</a>
                  <Link to="/About" className="block px-4 py-2 text-sm hover:bg-primary/10 hover:text-primary transition-colors">الاستبيان</Link>
                </div>
              )}
            </div>

            <div
              className="relative group"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md hover:bg-muted/50 hover:text-primary transition-colors">
                الخدمات <ChevronDown className={`w-3.5 h-3.5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {servicesOpen && (
                <div className="absolute top-full start-0 mt-1 w-52 rounded-xl bg-card text-card-foreground border border-border shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <Link to="/Services" className="block px-4 py-2 text-sm hover:bg-primary/10 hover:text-primary transition-colors">تقرير موجز</Link>
                  <Link to="/Services" className="block px-4 py-2 text-sm hover:bg-primary/10 hover:text-primary transition-colors">الفحص الفني</Link>
                  <Link to="/Services" className="block px-4 py-2 text-sm hover:bg-primary/10 hover:text-primary transition-colors">التحقق من أهلية التمويل</Link>
                  <Link to="/Services" className="block px-4 py-2 text-sm hover:bg-primary/10 hover:text-primary transition-colors">المكافآت والعروض</Link>
                </div>
              )}
            </div>

            <a href="#" className="px-3 py-2 text-sm font-medium rounded-md hover:bg-muted/50 hover:text-primary transition-colors">الأسعار</a>

            <div
              className="relative group"
              onMouseEnter={() => setBusinessOpen(true)}
              onMouseLeave={() => setBusinessOpen(false)}
            >
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md hover:bg-muted/50 hover:text-primary transition-colors">
                موجز للأعمال <ChevronDown className={`w-3.5 h-3.5 transition-transform ${businessOpen ? 'rotate-180' : ''}`} />
              </button>
              {businessOpen && (
                <div className="absolute top-full start-0 mt-1 w-48 rounded-xl bg-card text-card-foreground border border-border shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                  <a href="#" className="block px-4 py-2 text-sm hover:bg-primary/10 hover:text-primary transition-colors">خدمات الأعمال</a>
                  <a href="#" className="block px-4 py-2 text-sm hover:bg-primary/10 hover:text-primary transition-colors">كن شريكًا</a>
                </div>
              )}
            </div>

            <a href="#" className="px-3 py-2 text-sm font-medium rounded-md hover:bg-muted/50 hover:text-primary transition-colors">تواصل معنا</a>
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-2">
              <Globe className="w-4 h-4" /> English
            </button>
            <div className="w-px h-5 bg-border mx-1"></div>
            <Button variant="ghost" size="sm" className="gap-2 font-medium hover:bg-primary/5 hover:text-primary">
              <User className="w-4 h-4" /> تسجيل الدخول
            </Button>
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20 gap-2 font-medium rounded-full px-5">
              <Briefcase className="w-4 h-4" /> حساب الأعمال
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <Button variant="ghost" size="icon" className="hover:bg-muted">
              <Search className="w-5 h-5 text-muted-foreground" />
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-muted">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background text-foreground border-border w-[300px] sm:w-[350px]" dir="rtl">
                <div className="flex flex-col gap-6 mt-8">
                  <img
                    src="https://media.base44.com/images/public/6a7a97bd9b668263ca8d5bf2/1c8412e16_mojaz_com_sa_menu_f5120c61.svg"
                    alt="موجز"
                    className="h-8 w-auto object-contain me-auto"
                  />
                  <nav className="flex flex-col gap-2 text-start">
                    <Link to="/" className="px-4 py-3 rounded-lg hover:bg-muted font-medium transition-colors">الصفحة الرئيسية</Link>
                    <div className="space-y-1">
                      <div className="px-4 py-2 font-semibold text-muted-foreground text-xs uppercase tracking-wider">عن موجز</div>
                      <Link to="/About" className="block px-4 py-2 hover:text-primary transition-colors">من نحن</Link>
                      <a href="https://onelink.to/s7asec" target="_blank" rel="noopener noreferrer" className="block px-4 py-2 hover:text-primary transition-colors">تحميل التطبيق</a>
                      <Link to="/About" className="block px-4 py-2 hover:text-primary transition-colors">الاستبيان</Link>
                    </div>
                    <div className="space-y-1">
                      <div className="px-4 py-2 font-semibold text-muted-foreground text-xs uppercase tracking-wider">الخدمات</div>
                      <Link to="/Services" className="block px-4 py-2 hover:text-primary transition-colors">تقرير موجز</Link>
                      <Link to="/Services" className="block px-4 py-2 hover:text-primary transition-colors">الفحص الفني</Link>
                      <Link to="/Services" className="block px-4 py-2 hover:text-primary transition-colors">المكافآت والعروض</Link>
                    </div>
                    <a href="#" className="px-4 py-3 rounded-lg hover:bg-muted font-medium transition-colors">الأسعار</a>
                    <a href="#" className="px-4 py-3 rounded-lg hover:bg-muted font-medium transition-colors">تواصل معنا</a>
                  </nav>
                  <div className="flex flex-col gap-3 mt-auto pt-6 border-t border-border">
                    <Button variant="outline" className="w-full justify-center gap-2 border-border"><User className="w-4 h-4" /> تسجيل الدخول</Button>
                    <Button className="w-full justify-center bg-primary text-primary-foreground hover:bg-primary/90 gap-2"><Briefcase className="w-4 h-4" /> حساب الأعمال</Button>
                    <Button variant="ghost" className="w-full justify-center gap-2 text-muted-foreground"><Globe className="w-4 h-4" /> English</Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}