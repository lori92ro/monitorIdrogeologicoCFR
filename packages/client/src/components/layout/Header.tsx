import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SearchBar from '../common/SearchBar';
import RefreshTimer from '../common/RefreshTimer';

export default function Header() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLink = (to: string, label: string) => (
    <Link
      to={to}
      onClick={() => setMenuOpen(false)}
      className={`text-sm font-medium transition-colors ${
        pathname === to ? 'text-white' : 'text-white/70 hover:text-white'
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header className="bg-primary-500 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <h1 className="text-lg md:text-xl font-bold tracking-tight">
              Monitor Idro Toscana
            </h1>
          </Link>

          {/* Desktop search */}
          <div className="hidden md:block">
            <SearchBar />
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-4">
            {navLink('/map', 'Mappa')}
            {navLink('/dashboard', 'Dashboard')}
            {navLink('/favorites', 'Preferiti')}
            <RefreshTimer />
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white p-1"
            aria-label="Menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <nav className="md:hidden mt-3 pt-3 border-t border-white/20 flex flex-col gap-3">
            <SearchBar />
            {navLink('/map', 'Mappa')}
            {navLink('/dashboard', 'Dashboard')}
            {navLink('/favorites', 'Preferiti')}
            <RefreshTimer />
          </nav>
        )}
      </div>
    </header>
  );
}
