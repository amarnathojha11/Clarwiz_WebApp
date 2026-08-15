import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { NAV_ITEMS } from '../../constants/navigation';
import { NAVBAR_TEXT } from '../../constants/text/navbar';
import { Button } from '../common/Button';
import { Container } from '../common/Container';
import { DemoModal } from '../common/DemoModal';
import { LoginModal } from '../common/LoginModal';
import { ThemeToggle } from '../common/ThemeToggle';
import { Sparkles, ChevronDown, Menu, X } from 'lucide-react';
import { cn } from '../../utils/cn';

export function Navbar() {
  const { isScrolled } = useScrollPosition(10);
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 transition-all duration-200 w-full bg-white/95 dark:bg-[#080612]/95 backdrop-blur-md',
          isScrolled
            ? 'border-b border-slate-100 dark:border-purple-950/60 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_20px_-10px_rgba(0,0,0,0.5)]'
            : 'border-b border-transparent'
        )}
      >
        <Container size="lg">
          <div className="flex items-center justify-between h-16 sm:h-18">
            {/* Logo Left */}
            <Link to="/" className="flex items-center gap-2 group shrink-0">
              <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-xs">
                <Sparkles className="w-3.5 h-3.5 fill-current" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                {NAVBAR_TEXT.brand}
              </span>
            </Link>

            {/* Center Navigation (Exactly 4 items) */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              {NAV_ITEMS.map(item => {
                const hasDropdown = Boolean(item.children && item.children.length > 0);
                const isItemActive = location.pathname === item.href;

                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => hasDropdown && setActiveDropdown(item.label)}
                    onMouseLeave={() => hasDropdown && setActiveDropdown(null)}
                  >
                    {hasDropdown ? (
                      <button
                        className={cn(
                          'flex items-center gap-1 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors py-2 cursor-pointer',
                          activeDropdown === item.label && 'text-indigo-600 dark:text-indigo-400'
                        )}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            'w-3.5 h-3.5 text-slate-400 dark:text-slate-500 transition-transform duration-150',
                            activeDropdown === item.label && 'rotate-180 text-indigo-600 dark:text-indigo-400'
                          )}
                        />
                      </button>
                    ) : (
                      <Link
                        to={item.href}
                        className={cn(
                          'text-sm font-medium transition-colors py-2',
                          isItemActive
                            ? 'text-indigo-600 dark:text-indigo-400 font-semibold'
                            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                        )}
                      >
                        {item.label}
                      </Link>
                    )}

                    {/* Submenu (Exactly 2 items) */}
                    {hasDropdown && activeDropdown === item.label && (
                      <div className="absolute left-0 top-full pt-1.5 w-64 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                        <div className="bg-white dark:bg-[#120D28] rounded-xl shadow-lg dark:shadow-2xl border border-slate-100 dark:border-purple-900/50 p-1.5 grid gap-0.5">
                          {item.children?.map(child => (
                            <Link
                              key={child.title}
                              to={child.href}
                              onClick={() => setActiveDropdown(null)}
                              className="p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-purple-950/60 transition-colors text-left"
                            >
                              <div className="text-xs font-semibold text-slate-900 dark:text-white">
                                {child.title}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                                {child.description}
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Actions Right (Theme Toggle, Log in & Book a demo) */}
            <div className="hidden md:flex items-center gap-3 lg:gap-4 shrink-0">
              <ThemeToggle />
              <button
                onClick={() => setIsLoginOpen(true)}
                className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                {NAVBAR_TEXT.logIn}
              </button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsDemoOpen(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-4 py-2 text-xs font-semibold shadow-xs"
              >
                {NAVBAR_TEXT.bookDemo}
              </Button>
            </div>

            {/* Mobile / Tablet Hamburger Button & Theme Toggle */}
            <div className="flex md:hidden items-center gap-1.5 sm:gap-2">
              <ThemeToggle />
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsDemoOpen(true)}
                className="text-xs py-1.5 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700"
              >
                {NAVBAR_TEXT.bookDemo}
              </Button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-purple-950/40 transition-colors"
                aria-label={NAVBAR_TEXT.toggleMenuAriaLabel}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </Container>

        {/* Mobile & Tablet Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-[#0D0A1C] border-b border-slate-200 dark:border-purple-900/50 px-5 py-4 space-y-3 shadow-lg dark:shadow-2xl animate-in slide-in-from-top-2">
            <div className="space-y-1">
              {NAV_ITEMS.map(item => (
                <div key={item.label} className="border-b border-slate-50 dark:border-purple-950/40 pb-1">
                  <Link
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-2 py-2 text-sm font-semibold text-slate-800 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-purple-950/50"
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="pl-4 pb-1 space-y-1">
                      {item.children.map(child => (
                        <Link
                          key={child.title}
                          to={child.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block px-2 py-1 text-xs text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400"
                        >
                          • {child.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsLoginOpen(true);
                }}
                className="w-full py-2.5 rounded-lg border-2 border-indigo-600 dark:border-indigo-500/80 bg-indigo-50/50 dark:bg-indigo-950/40 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 hover:border-indigo-700 active:bg-indigo-200 transition-all text-center cursor-pointer shadow-xs"
              >
                {NAVBAR_TEXT.logIn}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Demo Modal */}
      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onRequestDemo={() => setIsDemoOpen(true)}
      />
    </>
  );
}
