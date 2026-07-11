import { BookOpen } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  // Using 2026 as per instructions if we want a static 2026, but the instructions say:
  // "© 2026 Deep Raj Tuition & Coaching. All Rights Reserved." Let's hardcode 2026 for now, or just use 2026.
  
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16 mb-12">
          
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-secondary text-white p-2 rounded-lg">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-none tracking-tight">
                  Deep Raj
                </h3>
                <p className="text-[10px] text-secondary font-medium tracking-wide uppercase">
                  Tuition & Coaching
                </p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
              Helping Students Learn, Grow & Succeed. Providing quality education and personal attention to build a strong foundation for the future.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 font-serif">Quick Links</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li><a href="#home" onClick={(e) => scrollTo(e, '#home')} className="hover:text-white transition-colors inline-block">Home</a></li>
              <li><a href="#about" onClick={(e) => scrollTo(e, '#about')} className="hover:text-white transition-colors inline-block">About Teacher</a></li>
              <li><a href="#services" onClick={(e) => scrollTo(e, '#services')} className="hover:text-white transition-colors inline-block">Tuition Services</a></li>
              <li><a href="#facilities" onClick={(e) => scrollTo(e, '#facilities')} className="hover:text-white transition-colors inline-block">Facilities</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4 font-serif">Contact Us</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <span className="text-secondary font-medium">P:</span>
                <a href="tel:+919000000000" className="hover:text-white transition-colors">+91 90000 00000</a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-secondary font-medium">E:</span>
                <a href="mailto:contact@deeprajtuition.in" className="hover:text-white transition-colors">contact@deeprajtuition.in</a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-secondary font-medium">L:</span>
                <span>Sonamura, Tripura<br />India</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Deep Raj Tuition & Coaching. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}