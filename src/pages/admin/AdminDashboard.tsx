import { usePlayers, useFixtures, useNews, useProducts } from "@/hooks/use-supabase-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Calendar, Newspaper, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  { title: "Players", icon: Users, path: "/admin/players", key: "players" },
  { title: "Fixtures", icon: Calendar, path: "/admin/fixtures", key: "fixtures" },
  { title: "News Articles", icon: Newspaper, path: "/admin/news", key: "news" },
  { title: "Products", icon: ShoppingBag, path: "/admin/products", key: "products" },
] as const;

const AdminDashboard = () => {
  const { data: players } = usePlayers();
  const { data: fixtures } = useFixtures();
  const { data: news } = useNews();
  const { data: products } = useProducts();

  const counts: Record<string, number> = {
    players: players?.length ?? 0,
    fixtures: fixtures?.length ?? 0,
    news: news?.length ?? 0,
    products: products?.length ?? 0,
  };

  return (
    <div>
      <h1 className="text-2xl font-heading font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Link key={s.key} to={s.path}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{s.title}</CardTitle>
                <s.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{counts[s.key]}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
