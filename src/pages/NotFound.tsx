import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Home, ArrowLeft, Search, Trophy, Newspaper, Users } from "lucide-react";
import PageMeta from "@/components/PageMeta";

const quickLinks = [
  { to: "/", label: "Home", icon: Home },
  { to: "/fixtures", label: "Fixtures", icon: Trophy },
  { to: "/news", label: "News", icon: Newspaper },
  { to: "/squad", label: "Squad", icon: Users },
];

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <main className="min-h-[80vh] flex items-center justify-center bg-background relative overflow-hidden">
      <PageMeta title="Page Not Found" description="The page you're looking for doesn't exist." />

      {/* Background decorative elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 blur-3xl rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/3 blur-2xl rounded-full" />

      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Big 404 */}
          <h1 className="font-accent text-[120px] md:text-[180px] leading-none text-gradient-ember mb-0">
            404
          </h1>
          <p className="font-display text-xl md:text-2xl text-foreground mb-3 -mt-4">
            Offside! Page Not Found
          </p>
          <p className="text-muted-foreground max-w-md mx-auto mb-10">
            Looks like this page has been substituted off. Let's get you back in the game. 🔴⚫
          </p>

          {/* Quick navigation */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto mb-10">
            {quickLinks.map((link, i) => (
              <motion.div
                key={link.to}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.06 }}
              >
                <Link
                  to={link.to}
                  className="flex flex-col items-center gap-2 p-4 premium-card hover:border-primary/30 transition-all group"
                >
                  <link.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="font-display text-xs tracking-wider text-foreground">{link.label}</span>
                </Link>
              </motion.div>
            ))}
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-display tracking-wider text-sm rounded-lg hover:bg-accent transition-colors shadow-glow"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </motion.div>
      </div>
    </main>
  );
};

export default NotFound;
