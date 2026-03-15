import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Brain, Upload, Info, Home, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { path: '/', label: 'Home', icon: Home, description: 'Dashboard' },
  { path: '/upload', label: 'Upload', icon: Upload, description: 'Analyze MRI' },
  { path: '/about', label: 'About', icon: Info, description: 'Research' },
];

export const Header: React.FC = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl border-b border-border/40"
      style={{
        background: 'linear-gradient(180deg, hsla(224, 30%, 4%, 0.92) 0%, hsla(224, 30%, 3%, 0.85) 100%)',
        boxShadow: '0 8px 32px hsla(0, 0%, 0%, 0.3), 0 0 60px hsla(217, 91%, 60%, 0.03)',
      }}
    >
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.15, rotateY: 20, boxShadow: '0 8px 30px hsl(217 91% 60% / 0.5)' }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg"
              style={{
                boxShadow: '0 4px 20px hsl(217 91% 60% / 0.3), 0 0 40px hsl(217 91% 60% / 0.1)',
                transformStyle: 'preserve-3d',
              }}
            >
              <Brain className="w-5 h-5 text-primary-foreground" style={{ transform: 'translateZ(5px)' }} />
            </motion.div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent leading-tight"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                NeuroScan AI
              </h1>
              <p className="text-[10px] text-muted-foreground font-medium tracking-wider uppercase">
                Alzheimer's Detection
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 p-1 rounded-2xl bg-muted/30 backdrop-blur-sm border border-border/30">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link key={item.path} to={item.path}>
                  <motion.div
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary to-secondary"
                        style={{ boxShadow: '0 2px 12px hsl(217 91% 60% / 0.3)' }}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <item.icon className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">{item.label}</span>
                    <span className={`relative z-10 text-[10px] hidden lg:inline ${isActive ? 'opacity-70' : 'opacity-40'}`}>
                      {item.description}
                    </span>
                  </motion.div>
                </Link>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-t border-border/30 overflow-hidden"
            style={{ background: 'hsla(224, 30%, 4%, 0.98)' }}
          >
            <div className="p-4 space-y-2">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                      isActive
                        ? 'bg-primary/15 text-primary border border-primary/20'
                        : 'text-muted-foreground hover:bg-muted/30'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <div>
                      <div className="font-medium text-sm">{item.label}</div>
                      <div className="text-[10px] opacity-60">{item.description}</div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
