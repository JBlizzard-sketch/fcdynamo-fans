import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

const routeLabels: Record<string, string> = {
  about: "About",
  squad: "Squad",
  fixtures: "Fixtures & Results",
  news: "News",
  gallery: "Gallery",
  shop: "Shop",
  tickets: "Tickets",
  live: "Live Match",
  join: "Join",
  membership: "Membership",
  forum: "Forum",
  contact: "Fans",
  predictions: "Predict",
  support: "Support",
};

const PageBreadcrumb = () => {
  const { pathname } = useLocation();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0 || segments[0] === "admin") return null;

  return (
    <nav aria-label="Breadcrumb" className="bg-muted/50 border-b border-border/30">
      <div className="container mx-auto px-4 py-2.5 flex items-center gap-1.5 text-xs overflow-x-auto">
        <Link to="/" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 shrink-0">
          <Home className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Home</span>
        </Link>
        {segments.map((seg, i) => {
          const path = "/" + segments.slice(0, i + 1).join("/");
          const isLast = i === segments.length - 1;
          const label = routeLabels[seg] || decodeURIComponent(seg);

          return (
            <span key={path} className="flex items-center gap-1.5 shrink-0">
              <ChevronRight className="w-3 h-3 text-muted-foreground/40" />
              {isLast ? (
                <span className="text-foreground font-display tracking-wide truncate max-w-[200px]">{label}</span>
              ) : (
                <Link to={path} className="text-muted-foreground hover:text-primary transition-colors font-display tracking-wide">
                  {label}
                </Link>
              )}
            </span>
          );
        })}
      </div>
    </nav>
  );
};

export default PageBreadcrumb;
