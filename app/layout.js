import '../styles.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import StickyQuoteBar from '../components/StickyQuoteBar';
import QuoteModalHost from '../components/QuoteModalHost';
import NonBlockingIcons from '../components/NonBlockingIcons';
import ScrollReveal from '../components/ScrollReveal';
import InteractiveMesh from '../components/InteractiveMesh';
import { SITE_FACTS } from '../lib/siteFacts';
import { Plus_Jakarta_Sans, Outfit, Space_Grotesk } from 'next/font/google';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-main',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://maktubengineering.com'),
  title: {
    default: 'Maktub Engineering & General Supply Limited',
    template: '%s | Maktub Engineering'
  },
  description: 'Integrated engineering solutions, civil construction, heavy equipment supplies, and green energy installations across Zambia.',
  keywords: [
    'Maktub Engineering',
    'Engineering Zambia',
    'Civil Construction Lusaka',
    'NCC Grade 5 Zambia',
    'EIZ Registered Contractor',
    'Equipment Supplies Zambia',
    'Solar Installation Zambia',
    'Zambian Owned Company'
  ],
  authors: [{ name: 'Maktub Engineering & General Supply Limited' }],
  creator: 'Maktub Engineering & General Supply Limited',
  publisher: 'Maktub Engineering & General Supply Limited',
  icons: {
    icon: '/images/maktub-logo.ico',
    apple: '/images/maktub-logo.webp'
  },
  openGraph: {
    type: 'website',
    locale: 'en_ZM',
    url: 'https://maktubengineering.com',
    siteName: 'Maktub Engineering & General Supply Limited',
    title: 'Maktub Engineering & General Supply Limited',
    description: 'Empowering your vision by helping you build stronger structures. Proudly Zambian-owned.',
    images: [
      {
        url: '/images/maktub-logo.png',
        width: 800,
        height: 800,
        alt: 'Maktub Engineering Logo'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maktub Engineering & General Supply Limited',
    description: 'Empowering your vision by helping you build stronger structures. Proudly Zambian-owned.',
    images: ['/images/maktub-logo.png']
  }
};

const lusakaBranch = SITE_FACTS.branches[0];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  name: SITE_FACTS.companyName,
  image: `${SITE_FACTS.url}${SITE_FACTS.logo.png}`,
  description: 'Zambian-owned integrated engineering solutions, civil construction, equipment supplies, and solar installations.',
  telephone: SITE_FACTS.contact.primaryPhone,
  email: SITE_FACTS.contact.email,
  url: SITE_FACTS.url,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Woodgate House ZSIC, Floor 6, Room 1, Cairo Road',
    addressLocality: lusakaBranch.city,
    addressRegion: lusakaBranch.province,
    addressCountry: lusakaBranch.country
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: lusakaBranch.geo.latitude,
    longitude: lusakaBranch.geo.longitude
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: SITE_FACTS.contact.officeHours.days,
    opens: SITE_FACTS.contact.officeHours.opens,
    closes: SITE_FACTS.contact.officeHours.closes
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        {/* Automatic OS Preference Theme Script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
              try {
                var mql = window.matchMedia('(prefers-color-scheme: dark)');
                var theme = mql.matches ? 'dark' : 'light';
                document.documentElement.setAttribute('data-theme', theme);
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
                mql.addEventListener('change', function(e) {
                  var nextTheme = e.matches ? 'dark' : 'light';
                  document.documentElement.setAttribute('data-theme', nextTheme);
                  if (nextTheme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                });
              } catch(e){}
            })();`
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${plusJakartaSans.variable} ${outfit.variable} ${spaceGrotesk.variable}`}>
        <a className="skip-link" href="#page-container">
          Skip to main content
        </a>
        <InteractiveMesh />
        <Navbar />
        <main id="page-container" tabIndex={-1}>
          {children}
        </main>
        <ScrollReveal />
        <Footer />
        <StickyQuoteBar />
        <QuoteModalHost />
        <NonBlockingIcons />
      </body>
    </html>
  );
}
