import Link from 'next/link';
import { translations, type Language } from '@/lib/translations';

interface FooterProps {
  language: Language;
}

export function Footer({ language }: FooterProps) {
  const t = translations[language];

  return (
    <footer className="bg-primary text-primary-foreground border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Description */}
          <div>
            <h3 className="text-lg font-bold mb-4">TechConf</h3>
            <p className="text-sm opacity-90">{t.footer.globalPlatform}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">{t.footer.links}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:opacity-75 transition-opacity">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href="/forum-program"
                  className="hover:opacity-75 transition-opacity"
                >
                  {t.nav.forumProgram}
                </Link>
              </li>
              <li>
                <Link
                  href="/about-sirdaryo"
                  className="hover:opacity-75 transition-opacity"
                >
                  {t.nav.aboutSirdaryo}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">{t.footer.contact}</h4>
            <ul className="space-y-2 text-sm">
              <li>{t.contact.phone}: +998 67 242 0000</li>
              <li>{t.contact.email}: info@TechConf</li>
              <li>{t.contact.location}: Sirdaryo, Uzbekistan</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm opacity-75">
          <p>
            &copy; {t.footer.copyrightYear} TechConf.{' '}
            {t.footer.allRightsReserved}
          </p>
        </div>
      </div>
    </footer>
  );
}
