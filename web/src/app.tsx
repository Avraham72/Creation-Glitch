import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation, useNavigate } from 'react-router';
import { FavoritesProvider } from './lib/favorites';
import { Home } from './screens/home';
import { TopicScreen } from './screens/topic';
import { ItemScreen } from './screens/item';
import { FavoritesScreen } from './screens/favorites';

// The page addresses come after a "#" (…/#/item/double-slit), so GitHub Pages never shows "404" for them.
export function App() {
  return (
    <FavoritesProvider>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/topic/:id" element={<TopicScreen />} />
          <Route path="/item/:id" element={<ItemScreen />} />
          <Route path="/favorites" element={<FavoritesScreen />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </HashRouter>
    </FavoritesProvider>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// The bar on top of every page but home: "< back" and the page's code.
export function Header({ title }: { title?: string }) {
  const navigate = useNavigate();
  const back = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/', { replace: true }));
  return (
    <header className="header">
      <button className="back" onClick={back} aria-label="Back">
        {'< back'}
      </button>
      {title && <span className="header-title">{title}</span>}
    </header>
  );
}
