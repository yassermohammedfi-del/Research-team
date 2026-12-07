import {useCallback, useEffect, useState} from 'react';
import {Layout} from './components/Layout.tsx';
import {AppProvider} from './context/AppContext.tsx';
import {AdminPage} from './pages/AdminPage.tsx';
import {Chapter1Page} from './pages/Chapter1Page.tsx';
import {Chapter2Page} from './pages/Chapter2Page.tsx';
import {Chapter3Page} from './pages/Chapter3Page.tsx';
import {Chapter4Page} from './pages/Chapter4Page.tsx';
import {Chapter5Page} from './pages/Chapter5Page.tsx';
import {HomePage} from './pages/HomePage.tsx';
import {ReferencesPage} from './pages/ReferencesPage.tsx';
import {TeamPage} from './pages/TeamPage.tsx';
import type {AppRoute} from './types/research.ts';

const VALID_ROUTES: readonly AppRoute[] = [
  '/',
  '/chapter/1',
  '/chapter/2',
  '/chapter/3',
  '/chapter/4',
  '/chapter/5',
  '/references',
  '/team',
  '/admin',
];

function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return (VALID_ROUTES as readonly string[]).includes(clean) ? (clean as AppRoute) : '/';
}

function AppRouter() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    normalizeRoute(window.location.pathname),
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((route: AppRoute, hash?: string) => {
    const targetUrl = hash ? `${route}#${hash}` : route;
    if (window.location.pathname !== route || (hash && window.location.hash !== `#${hash}`)) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentRoute(route);

    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({behavior: 'smooth'});
          }
        }, 50);
      });
    } else {
      window.scrollTo({top: 0, behavior: 'auto'});
    }
  }, []);

  const renderPage = () => {
    switch (currentRoute) {
      case '/chapter/1':
        return <Chapter1Page onNavigate={navigate} />;
      case '/chapter/2':
        return <Chapter2Page onNavigate={navigate} />;
      case '/chapter/3':
        return <Chapter3Page onNavigate={navigate} />;
      case '/chapter/4':
        return <Chapter4Page onNavigate={navigate} />;
      case '/chapter/5':
        return <Chapter5Page onNavigate={navigate} />;
      case '/references':
        return <ReferencesPage onNavigate={navigate} />;
      case '/team':
        return <TeamPage onNavigate={navigate} />;
      case '/admin':
        return <AdminPage onNavigate={navigate} />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <Layout currentRoute={currentRoute} onNavigate={navigate}>
      {renderPage()}
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
