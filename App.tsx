
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import Services from './components/Services';
import NewsSection from './components/NewsSection';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import AboutPage from './components/AboutPage';
import DocumentsPage from './components/DocumentsPage';
import TendersPage from './components/TendersPage';
import ServicesPage from './components/ServicesPage';
import ContactPage from './components/ContactPage';
import NewsDetailPage from './components/NewsDetailPage';
import NewsListPage from './components/NewsListPage';

// New Pages
import PresentationPage from './components/PresentationPage';
import MissionsPage from './components/MissionsPage';
import HistoryPage from './components/HistoryPage';
import ResourcesPage from './components/ResourcesPage';
import ReferencesPage from './components/ReferencesPage';
import InternationalPage from './components/InternationalPage';
import ConsultingPage from './components/ConsultingPage';
import ProjectManagementPage from './components/ProjectManagementPage';
import DevelopmentPage from './components/DevelopmentPage';
import HostingPage from './components/HostingPage';
import InteropPage from './components/InteropPage';
import BusinessContinuityPage from './components/BusinessContinuityPage';
import DeploymentPage from './components/DeploymentPage';
import TrainingPage from './components/TrainingPage';
import DomainNamePage from './components/DomainNamePage';

import { AppView, User, Language, SiteData, Service, NewsItem, HeroSlide } from './types';
import { translations } from './translations';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('home');
  const [user, setUser] = useState<User | null>(null);
  const [lang, setLang] = useState<Language>('fr');

  const [siteData, setSiteData] = useState<SiteData>(() => {
    // Initial fallback data
    const officialMedia = [
      { id: 'm-1', type: 'image', url: "/assets/images/portal/hero_50th.jpg", title: "50ème Anniversaire", date: "06/02/2026" },
      { id: 'm-2', type: 'image', url: "/assets/images/portal/hero_hotline.jpg", title: "Support Assistance", date: "06/02/2026" },
      { id: 'm-3', type: 'image', url: "/assets/images/portal/hero_recruitment.png", title: "Bannière Recrutement", date: "06/02/2026" },
      { id: 'm-4', type: 'image', url: "/assets/images/portal/hero_workspace.png", title: "Espace de Travail", date: "06/02/2026" },
      { id: 'm-5', type: 'image', url: "/assets/images/portal/hero_cloud.png", title: "G-Cloud National", date: "06/02/2026" },
      { id: 'm-6', type: 'image', url: "http://www.cni.tn/images/sliders/master/slide1/banner1-2.png", title: "Bannière Services", date: "06/02/2026" },
      { id: 'm-7', type: 'image', url: "http://www.cni.tn/images/sliders/master/election/background-s7.png", title: "Élections Background", date: "06/02/2026" }
    ];

    const officialHero: HeroSlide[] = [
      { id: 'h-1', badge: { fr: "CONCOURS", ar: "مناظرة", en: "RECRUITMENT" }, title: { fr: "Rejoignez le CNI", ar: "انتداب كفاءات جديدة", en: "Join the CNI" }, subtitle: { fr: "Bannière Officielle", ar: "بلاغ رسمي", en: "Official Banner" }, description: { fr: "Recrutement 2024", ar: "انتداب 2024", en: "Recruitment 2024" }, imageUrl: "/assets/images/portal/hero_recruitment.png" },
      { id: 'h-2', badge: { fr: "50 ANS", ar: "50 سنة", en: "50 YEARS" }, title: { fr: "Service de l'Administration", ar: "في خدمة الإدارة", en: "Serving Administration" }, subtitle: { fr: "50ème Anniversaire", ar: "الذكرى الخمسون", en: "50th Anniversary" }, description: { fr: "Depuis 1975", ar: "منذ 1975", en: "Since 1975" }, imageUrl: "/assets/images/portal/hero_50th.jpg" },
      { id: 'h-3', badge: { fr: "CLOUD", ar: "سحابة", en: "CLOUD" }, title: { fr: "G-Cloud National", ar: "السحابة الوطنية", en: "National G-Cloud" }, subtitle: { fr: "Infrastructure de l'État", ar: "بنية تحتية حكومية", en: "State Infrastructure" }, description: { fr: "Hébergement sécurisé", ar: "استضافة آمنة", en: "Secure hosting" }, imageUrl: "/assets/images/portal/hero_cloud.png" },
      { id: 'h-4', badge: { fr: "ELECTION", ar: "إنتخابات", en: "ELECTION" }, title: { fr: "Appui Processus", ar: "دعم العملية الانتخابية", en: "Process Support" }, subtitle: { fr: "Partenaire ISIE", ar: "شريك للهيئة", en: "ISIE Partner" }, description: { fr: "Expertise technique", ar: "خبرة تقنية", en: "Technical expertise" }, imageUrl: "http://www.cni.tn/images/sliders/master/election/background-s7.png" },
      { id: 'h-5', badge: { fr: "ESPACE", ar: "فضاء", en: "WORKSPACE" }, title: { fr: "Expertise & Innovation", ar: "الخبرة والابتكار", en: "Expertise & Innovation" }, subtitle: { fr: "Solutions Intégrées", ar: "حلول متكاملة", en: "Integrated Solutions" }, description: { fr: "Pionnier du digital", ar: "رائد في التكنولوجيا", en: "Digital Pioneer" }, imageUrl: "/assets/images/portal/hero_workspace.png" },
      { id: 'h-6', badge: { fr: "ASSISTANCE", ar: "مساعدة", en: "SUPPORT" }, title: { fr: "Hotline & Hotline", ar: "مركز المساعدة التقنية", en: "Technical Support" }, subtitle: { fr: "Dépannage & Support", ar: "الدعم الفني والتدخل", en: "Funnier Support" }, description: { fr: "À votre écoute", ar: "في خدمتكم", en: "At your service" }, imageUrl: "/assets/images/portal/hero_hotline.jpg" }
    ];

    const officialNews = officialHero.map(h => ({
      id: 'n-' + h.id,
      title: h.title[lang] || h.title.fr,
      date: "06/02/2026",
      summary: h.subtitle[lang] || h.subtitle.fr,
      imageUrl: h.imageUrl
    }));

    const defaultMenu = [
      { id: '1', label: { fr: 'ACCUEIL', ar: 'الرئيسية', en: 'HOME' }, view: 'home' },
      {
        id: '2', label: { fr: 'A PROPOS DE NOUS', ar: 'من نحن', en: 'ABOUT US' }, view: 'about', subItems: [
          { id: '2.1', label: { fr: 'Présentation du CNI', ar: 'عرض المركز', en: 'Presentation' }, view: 'presentation' },
          { id: '2.2', label: { fr: 'Historique', ar: 'تاريخنا', en: 'History' }, view: 'history' },
          { id: '2.3', label: { fr: 'Ressources', ar: 'الموارد', en: 'Resources' }, view: 'resources' },
          { id: '2.4', label: { fr: 'Références', ar: 'المراجع', en: 'References' }, view: 'references' }
        ]
      },
      {
        id: '3', label: { fr: 'PRESTATIONS', ar: 'الخدمات', en: 'SERVICES' }, view: 'services', subItems: [
          { id: '3.1', label: { fr: 'Etudes et conseil', ar: 'دراسات واستشارات', en: 'Consulting' }, view: 'consulting' },
          { id: '3.2', label: { fr: 'Maitrises d’ouvrage', ar: 'متابعة المشاريع', en: 'Project management' }, view: 'project-management' },
          { id: '3.3', label: { fr: 'Développement', ar: 'تطوير البرمجيات', en: 'Development' }, view: 'development' },
          { id: '3.4', label: { fr: 'Hébergement', ar: 'الاستضافة', en: 'Hosting' }, view: 'hosting' },
          { id: '3.5', label: { fr: 'Réseaux et sécurité', ar: 'الشبكات والأمن', en: 'Networks & Security' }, view: 'interoperability' },
          { id: '3.6', label: { fr: 'Continuité d\'activité', ar: 'تواصل النشاط', en: 'Business continuity' }, view: 'business-continuity' },
          { id: '3.7', label: { fr: 'Déploiement et Assistance', ar: 'النشر والمساعدة', en: 'Deployment' }, view: 'deployment' },
          { id: '3.8', label: { fr: 'Formation & certification', ar: 'تكوين وشهائد', en: 'Training' }, view: 'training' }
        ]
      },
      { id: '4', label: { fr: 'DOCUMENTS', ar: 'الوثائق', en: 'DOCUMENTS' }, view: 'documents' },
      { id: '5', label: { fr: 'APPELS D\'OFFRES', ar: 'طلب عروض', en: 'TENDERS' }, view: 'tenders' },
      { id: '6', label: { fr: 'CONTACT', ar: 'اتصل بنا', en: 'CONTACT' }, view: 'contact' },
      { id: '7', label: { fr: 'INTERNATIONAL', ar: 'دولي', en: 'INTERNATIONAL' }, view: 'international' }
    ];

    return {
      hero: officialHero,
      services: [],
      news: officialNews,
      media: officialMedia,
      articles: [],
      visibility: { fiscal: true, rne: true, cloud: false, cert: true, building: false },
      mainMenu: defaultMenu
    };
  });

  // Load site data from localStorage if available
  useEffect(() => {
    const savedData = localStorage.getItem('cni_site_data');
    if (savedData) {
      try {
        const data = JSON.parse(savedData);
        setSiteData(data);
      } catch (err) {
        console.error('Failed to load site data from localStorage', err);
      }
    }
  }, []);

  const handleUpdateSiteData = (newData: SiteData) => {
    // Update state
    setSiteData(newData);

    // Save to localStorage
    try {
      localStorage.setItem('cni_site_data', JSON.stringify(newData));
    } catch (err) {
      console.error('Failed to save site data to localStorage', err);
    }
  };


  useEffect(() => {
    // Check for saved user in localStorage
    const savedUser = localStorage.getItem('cni_user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
      } catch (err) {
        console.error('Failed to load user from localStorage', err);
        localStorage.removeItem('cni_user');
      }
    }

    const savedLang = localStorage.getItem('cni_lang') as Language;
    if (savedLang) {
      setLang(savedLang);
    }

    // Check for /admin route shortcut
    if (window.location.pathname === '/admin') {
      setView('login');
      // Clean up the URL without refreshing
      window.history.replaceState({}, '', '/');
    }
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const handleLangChange = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem('cni_lang', newLang);
  };

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    setView('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('cni_user');
    setUser(null);
    setView('home');
  };

  const t = translations[lang];

  const PartnersSection = () => {
    const partners = [
      { name: 'MTC', logo: '/assets/logos/mtc.png', url: 'https://www.mtc.gov.tn/' },
      { name: 'ANSI', logo: '/assets/logos/ansi.png', url: 'https://www.ansi.tn/' },
      { name: 'TunTrust', logo: '/assets/logos/tuntrust.png', url: 'https://www.tuntrust.tn/' },
      { name: 'ATI', logo: '/assets/logos/ati.png', url: 'https://www.ati.tn/' },
      { name: 'ISIE', logo: '/assets/logos/isie.png', url: 'https://www.isie.tn/' },
      { name: 'Tunisie Télécom', logo: '/assets/logos/tunisietelecom.png', url: 'https://www.tunisietelecom.tn/' },

      { name: 'Smart Tunisia', logo: '/assets/logos/smarttunisia.png', url: 'https://www.smarttunisia.tn/' },
      { name: 'CNSS', logo: '/assets/logos/cnss.png', url: 'https://www.cnss.tn/' },
      { name: 'CNAM', logo: '/assets/logos/cnam.jpg', url: 'https://www.cnam.nat.tn/' },
      { name: 'CIMF', logo: '/assets/logos/cimf.png', url: 'http://www.cimf.tn/' },
      { name: 'INNORPI', logo: '/assets/logos/innorpi.png', url: 'https://www.innorpi.tn/' },
      { name: 'CERT', logo: '/assets/logos/cert.png', url: 'https://www.cert.tn/fr' },
    ];

    const scrollingPartners = [...partners, ...partners];

    return (
      <section className="py-16 bg-[#f8fafc] overflow-hidden relative border-y-4 border-primary-600/10">
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .marquee-container {
            display: flex;
            width: max-content;
            animation: marquee 40s linear infinite;
          }
          .marquee-container:hover {
            animation-play-state: paused;
          }
        `}</style>
        <div className="absolute inset-0 bg-slate-100/50 opacity-30"></div>
        <div className="max-w-7xl mx-auto px-6 mb-10 relative z-10 flex items-center gap-4">
          <div className="w-[1px] h-4 bg-slate-300"></div>
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#0055a4]">NOS PARTENAIRES INSTITUTIONNELS</h2>
        </div>

        <div className="relative z-10">
          <div className="marquee-container">
            {scrollingPartners.map((partner, index) => (
              <a
                key={index}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-10 transition-all duration-500 hover:scale-110 flex items-center justify-center h-32 w-auto shrink-0 opacity-90 hover:opacity-100"
                title={partner.name}
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-w-full max-h-full object-contain"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(partner.name)}&background=random&color=fff&bold=true`;
                  }}
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    );
  };

  const renderView = () => {
    const layout = (Component: React.ReactNode) => (
      <>
        <Header setView={setView} user={user} currentLang={lang} onLangChange={handleLangChange} siteData={siteData} />
        {Component}
        <Footer setView={setView} lang={lang} />
      </>
    );

    switch (view) {
      case 'login':
        return <Auth onLangChange={handleLangChange} lang={lang} setView={setView} onLogin={handleLogin} />;
      case 'dashboard':
        return user ? (
          <Dashboard
            user={user}
            onLogout={handleLogout}
            lang={lang}
            onLangChange={handleLangChange}
            siteData={siteData}
            onUpdateSiteData={handleUpdateSiteData}
          />
        ) : (
          <Auth onLangChange={handleLangChange} lang={lang} setView={setView} onLogin={handleLogin} />
        );
      case 'about': return layout(<AboutPage lang={lang} />);
      case 'services': return layout(<ServicesPage lang={lang} />);
      case 'documents': return layout(<DocumentsPage lang={lang} />);
      case 'tenders': return layout(<TendersPage lang={lang} />);
      case 'contact': return layout(<ContactPage lang={lang} />);
      case 'news-detail': return layout(<NewsDetailPage setView={setView} lang={lang} />);
      case 'news-list': return layout(<NewsListPage setView={setView} lang={lang} />);


      case 'presentation': {
        const page = (siteData.mainMenu || []).flatMap(m => [m, ...(m.subItems || [])]).find(p => p.view === 'presentation');
        return layout(<PresentationPage lang={lang} sections={page?.sections} />);
      }
      case 'missions': {
        const page = (siteData.mainMenu || []).flatMap(m => [m, ...(m.subItems || [])]).find(p => p.view === 'missions');
        return layout(<MissionsPage lang={lang} sections={page?.sections} />);
      }
      case 'history': return layout(<HistoryPage lang={lang} />);
      case 'resources': return layout(<ResourcesPage lang={lang} />);
      case 'references': return layout(<ReferencesPage lang={lang} />);
      case 'international': return layout(<InternationalPage lang={lang} />);
      case 'consulting': return layout(<ConsultingPage lang={lang} />);
      case 'project-management': return layout(<ProjectManagementPage lang={lang} />);
      case 'development': return layout(<DevelopmentPage lang={lang} />);
      case 'hosting': return layout(<HostingPage lang={lang} />);
      case 'interoperability': return layout(<InteropPage lang={lang} />);
      case 'business-continuity': return layout(<BusinessContinuityPage lang={lang} />);
      case 'deployment': return layout(<DeploymentPage lang={lang} />);
      case 'training': return layout(<TrainingPage lang={lang} />);
      case 'domain-name': return layout(<DomainNamePage lang={lang} />);

      case 'home':
      default:
        return (
          <>
            <Header setView={setView} user={user} currentLang={lang} onLangChange={handleLangChange} siteData={siteData} currentView={view} />
            <main className="flex-grow">
              <Hero setView={setView} currentLang={lang} heroData={siteData.hero} />
              <PartnersSection />
              <AboutSection onLearnMore={() => setView('about')} lang={lang} />
              <Services lang={lang} onNavigate={setView} servicesData={siteData.services} />
              <NewsSection setView={setView} lang={lang} newsData={siteData.news} />
            </main>
            <Footer setView={setView} lang={lang} />
          </>
        );
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-200`} dir={t.dir}>
      {renderView()}
      <ChatBot currentView={view} language={lang} />
    </div>
  );
};

export default App;
