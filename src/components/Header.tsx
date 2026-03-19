import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Search, UserPlus, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/contexts/AuthContext";
import DarkModeToggle from "@/components/DarkModeToggle";
import LanguageToggle from "@/components/LanguageToggle";

const logoUrl = "https://res.cloudinary.com/dbwfwuctp/image/upload/images_1_josnpl.jpg";

const navKeys = [
  { to: "/", key: "home" },
  { to: "/about", key: "about" },
  { to: "/squad", key: "squad" },
  { to: "/fixtures", key: "fixtures" },
  { to: "/live", key: "live" },
  { to: "/news", key: "news" },
  { to: "/gallery", key: "gallery" },
  { to: "/predictions", key: "predictions" },
  { to: "/forum", key: "forum" },
  { to: "/join", key: "membership" },
  { to: "/contact", key: "fans" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const { t } = useTranslation();
  const { user } = useAuth();
  const navLinks = navKeys.map(n => ({ to: n.to, label: t(`nav.${n.key}`) }));

  return (
    <header className="sticky top-0 z-50">
      {/* Top ticker with animated gradient */}
      <div className="bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_100%] animate-[shine_8s_ease-in-out_infinite]">
        <div className="container mx-auto px-4 py-1.5 flex items-center justify-between">
          <span className="text-[11px] font-body text-primary-foreground tracking-wide opacity-90">
            🔴 Fan Hub · FKF Division One · Zone B · 3rd Place · 23 PTS · Together We Rise!
          </span>
          <div className="flex gap-4">
            <a href="https://www.facebook.com/profile.php?id=100064738485023" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-primary-foreground text-xs transition-colors hover:scale-110 transform" aria-label="Facebook">FB</a>
            <a href="https://www.instagram.com/fc.dynamo.kitui" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-primary-foreground text-xs transition-colors hover:scale-110 transform" aria-label="Instagram">IG</a>
            <a href="https://www.tiktok.com/@fcdynamo015" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-primary-foreground text-xs transition-colors hover:scale-110 transform" aria-label="TikTok">TK</a>
          </div>
        </div>
      </div>

      {/* Main nav with premium glass effect */}
      <div className="bg-[#0A0A0A] border-b border-border/30">
        <div className="container mx-auto px-4 flex items-center justify-between h-18">
          <Link to="/" className="flex items-center gap-3 group" aria-label="Dynamo Faithful Home">
            <div className="relative">
              <img src={logoUrl} alt="FC Dynamo Logo" className="h-12 w-12 object-contain rounded-full border-2 border-primary/40 group-hover:border-primary group-hover:shadow-glow transition-all duration-500" />
              <div className="absolute inset-0 rounded-full bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
            </div>
            <div className="hidden sm:block">
              <span className="font-display text-xl text-secondary-foreground tracking-wider group-hover:text-gradient-ember transition-all">DYNAMO FAITHFUL</span>
              <span className="block text-[10px] text-muted-foreground tracking-[0.2em] uppercase">FC Dynamo Fan Hub · By Fans, For Fans</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative px-3 py-2 text-sm font-display tracking-wide transition-all duration-300 hover:text-primary ${
                  location.pathname === link.to
                    ? "text-primary"
                    : "text-secondary-foreground/70"
                }`}
              >
                {link.label}
                {location.pathname === link.to && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full gradient-ember"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {user ? (
              <Link
                to={`/fan/${user.id}`}
                className="hidden sm:flex items-center gap-2 bg-muted/30 hover:bg-muted/50 text-foreground px-4 py-2 rounded-lg font-display text-sm tracking-wide transition-all duration-300"
              >
                <User className="w-4 h-4" />
                MY PROFILE
              </Link>
            ) : (
              <Link
                to="/join"
                className="hidden sm:flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg font-display text-sm tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-glow"
              >
                <UserPlus className="w-4 h-4" />
                JOIN THE FAITHFUL
              </Link>
            )}
            <LanguageToggle />
            <DarkModeToggle />
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2.5 text-secondary-foreground/60 hover:text-primary transition-all rounded-lg hover:bg-muted/10 hover:scale-105"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2.5 text-secondary-foreground/60 hover:text-primary transition-all rounded-lg hover:bg-muted/10"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Search overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden bg-background/95 backdrop-blur-2xl border-b border-border"
          >
            <div className="container mx-auto px-4 py-5">
              <input
                type="text"
                placeholder={t("hero.search")}
                className="w-full bg-muted rounded-xl px-6 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-body text-lg"
                autoFocus
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            className="lg:hidden overflow-hidden bg-[#0A0A0A] border-b border-border/30"
            aria-label="Mobile navigation"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col gap-1">
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
                {user ? (
                  <Link
                    to={`/fan/${user.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 bg-muted/30 text-foreground px-4 py-4 rounded-xl font-display tracking-wide text-lg mb-3"
                  >
                    <User className="w-5 h-5" />
                    My Profile
                  </Link>
                ) : (
                  <Link
                    to="/join"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-4 rounded-xl font-display tracking-wide text-lg mb-3 shadow-glow"
                  >
                    <UserPlus className="w-5 h-5" />
                    JOIN THE FAITHFUL — Be Part of Us
                  </Link>
                )}
              </motion.div>
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-4 rounded-xl font-display tracking-wide transition-all duration-300 ${
                      location.pathname === link.to
                        ? "bg-primary text-primary-foreground shadow-glow"
                        : "text-secondary-foreground hover:bg-muted/10 hover:pl-6"
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
