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
import {buildRouteHref, normalizeRoute} from './utils/routing.ts';

function AppRouter() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    normalizeRoute(window.location.pathname, window.location.hash, window.location.search),
  );

  // Clean up ?p=/... SPA redirect query on GitHub Pages into a native history URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const redirected = params.get('p');
    if (redirected) {
      const targetRoute = normalizeRoute(window.location.pathname, window.location.hash, window.location.search);
      const cleanHref = buildRouteHref(
        targetRoute,
        window.location.hash ? window.location.hash.replace(/^#/, '') : undefined,
      );
      window.history.replaceState({}, '', cleanHref);
      setCurrentRoute(targetRoute);
    }
  }, []);

  useEffect(() => {
    const syncFromLocation = () => {
      setCurrentRoute(
        normalizeRoute(window.location.pathname, window.location.hash, window.location.search),
      );
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const navigate = useCallback((route: AppRoute, hash?: string) => {
    const targetUrl = buildRouteHref(route, hash);
    if (window.location.pathname + window.location.hash !== targetUrl) {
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
