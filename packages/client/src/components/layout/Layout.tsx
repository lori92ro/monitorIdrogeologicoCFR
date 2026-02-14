import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';

export default function Layout() {
  const { pathname } = useLocation();
  const isMapPage = pathname === '/map';

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      {!isMapPage && (
        <footer className="bg-gray-100 border-t border-gray-200 py-3 text-center text-sm text-gray-500">
          Dati forniti dal{' '}
          <a
            href="https://cfr.toscana.it"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-500 hover:underline"
          >
            Centro Funzionale Regione Toscana
          </a>
        </footer>
      )}
    </div>
  );
}
