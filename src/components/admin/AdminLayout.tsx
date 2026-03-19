import { Link, useLocation, Outlet } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Users, Calendar, Newspaper, ShoppingBag, LayoutDashboard, LogOut, ScanLine, Trophy, ImageIcon, Ticket, Radio, Star, FileText, Crown, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { title: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { title: "Players", path: "/admin/players", icon: Users },
  { title: "Fixtures", path: "/admin/fixtures", icon: Calendar },
  { title: "Standings", path: "/admin/standings", icon: Trophy },
  { title: "News", path: "/admin/news", icon: Newspaper },
  { title: "Gallery", path: "/admin/gallery", icon: ImageIcon },
  { title: "Products", path: "/admin/products", icon: ShoppingBag },
  { title: "Live Match", path: "/admin/live", icon: Radio },
  { title: "MOTM Polls", path: "/admin/motm", icon: Star },
  { title: "Reports", path: "/admin/reports", icon: FileText },
  { title: "Members", path: "/admin/members", icon: Crown },
  { title: "Team Portal", path: "/admin/team", icon: Shield },
  { title: "Tickets", path: "/admin/tickets", icon: Ticket },
  { title: "Verify", path: "/admin/verify", icon: ScanLine },
];

const AdminLayout = () => {
  const { user, signOut } = useAuth();
  const location = useLocation();

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Sidebar */}
      <aside className="w-60 bg-secondary text-secondary-foreground border-r border-border hidden md:flex flex-col">
        <div className="p-4 border-b border-border/20">
          <h2 className="font-heading text-lg font-bold tracking-tight">Admin Panel</h2>
          <p className="text-xs text-muted-foreground truncate mt-1">{user?.email}</p>
        </div>
        <nav className="flex-1 p-2 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || 
              (item.path !== "/admin" && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-secondary-foreground/70 hover:bg-secondary-foreground/10 hover:text-secondary-foreground"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.title}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-border/20">
          <Button variant="ghost" size="sm" className="w-full justify-start text-secondary-foreground/70" onClick={signOut}>
            <LogOut className="h-4 w-4 mr-2" /> Sign Out
          </Button>
        </div>
      </aside>

      {/* Mobile nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-secondary border-t border-border flex justify-around py-2">
        {navItems.slice(0, 5).map((item) => {
          const isActive = location.pathname === item.path ||
            (item.path !== "/admin" && location.pathname.startsWith(item.path));
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-0.5 text-[10px] px-2 py-1 rounded ${
                isActive ? "text-primary" : "text-secondary-foreground/60"
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.title}
            </Link>
          );
        })}
      </div>

      {/* Main content */}
      <main className="flex-1 p-4 md:p-6 pb-20 md:pb-6 overflow-auto bg-background">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
