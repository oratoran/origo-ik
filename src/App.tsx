import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeadManager } from './components/HeadManager';
import { resolveRouteKey } from './data/routes';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { KvkkPage } from './pages/KvkkPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ReferencesPage } from './pages/ReferencesPage';
import { ServicesPage } from './pages/ServicesPage';

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps) {
  const [pathname, setPathname] = useState<string>(() =>
    initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  const navigate = useCallback((href: string) => {
    const [pathPart, hashPart] = href.split('#');
    const targetPath = pathPart || '/';
    if (typeof window !== 'undefined') {
      const fullUrl = hashPart ? `${targetPath}#${hashPart}` : targetPath;
      if (window.location.pathname + window.location.hash !== fullUrl) {
        window.history.pushState({}, '', fullUrl);
      }
      setPathname(targetPath);

      if (hashPart) {
        window.setTimeout(() => {
          const el = document.getElementById(hashPart);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const routeKey = resolveRouteKey(pathname);

  // Client-side redirect for legacy /basari-hikayelerimiz/ URL in dev/SPA preview
  useEffect(() => {
    if (routeKey === 'redirect-basari') {
      window.history.replaceState({}, '', '/hakkimizda/#basari-hikayelerimiz');
      setPathname('/hakkimizda/');
      window.setTimeout(() => {
        document.getElementById('basari-hikayelerimiz')?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  }, [routeKey]);

  // Honor initial hash on direct load (e.g. /hakkimizda/#basari-hikayelerimiz)
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const id = window.location.hash.slice(1);
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  }, []);

  const effectiveKey = routeKey === 'redirect-basari' ? 'hakkimizda' : routeKey;

  const renderPage = () => {
    switch (effectiveKey) {
      case 'home':
        return <HomePage onNavigate={navigate} />;
      case 'hakkimizda':
        return <AboutPage onNavigate={navigate} />;
      case 'hizmetlerimiz':
        return <ServicesPage onNavigate={navigate} />;
      case 'referanslarimiz':
        return <ReferencesPage onNavigate={navigate} />;
      case 'gizlilik-politikamiz':
        return <PrivacyPage onNavigate={navigate} />;
      case 'kvkk':
        return <KvkkPage onNavigate={navigate} />;
      case 'iletisim':
        return <ContactPage onNavigate={navigate} />;
      default:
        return <NotFoundPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#141416]">
      <HeadManager routeKey={effectiveKey} />
      <Header currentPath={pathname} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
