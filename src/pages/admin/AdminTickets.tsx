import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Ticket, CheckCircle, XCircle, Clock, Download } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const statusColors: Record<string, string> = {
  paid: "bg-green-500/15 text-green-600 border-green-500/30",
  used: "bg-muted text-muted-foreground border-border",
  cancelled: "bg-destructive/15 text-destructive border-destructive/30",
  expired: "bg-yellow-500/15 text-yellow-600 border-yellow-500/30",
};

const statusIcons: Record<string, React.ReactNode> = {
  paid: <CheckCircle className="w-3.5 h-3.5" />,
  used: <Clock className="w-3.5 h-3.5" />,
  cancelled: <XCircle className="w-3.5 h-3.5" />,
  expired: <Clock className="w-3.5 h-3.5" />,
};

function useAdminTickets(search: string, statusFilter: string) {
  return useQuery({
    queryKey: ["admin_tickets", search, statusFilter],
    queryFn: async () => {
      let query = supabase
        .from("tickets")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);

      if (statusFilter && statusFilter !== "all") {
        query = query.eq("status", statusFilter as any);
      }

      const { data, error } = await query;
      if (error) throw error;

      if (search) {
        const s = search.toLowerCase();
        return data?.filter(
          (t: any) =>
            t.ticket_id?.toLowerCase().includes(s) ||
            t.match_label?.toLowerCase().includes(s) ||
            t.phone?.includes(s) ||
            t.buyer_name?.toLowerCase().includes(s)
        );
      }

      return data;
    },
  });
}

const AdminTickets = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const { data: tickets, isLoading } = useAdminTickets(search, statusFilter);

  const stats = {
    total: tickets?.length ?? 0,
    paid: tickets?.filter((t: any) => t.status === "paid").length ?? 0,
    used: tickets?.filter((t: any) => t.status === "used").length ?? 0,
    revenue: tickets?.reduce((sum: number, t: any) => sum + (t.total || 0), 0) ?? 0,
  };

  const exportCSV = () => {
    if (!tickets?.length) return;
    const headers = ["Ticket ID", "Match", "Date", "Venue", "Buyer", "Phone", "Qty", "Total", "Status", "Created"];
    const rows = tickets.map((t: any) => [
      t.ticket_id, t.match_label, t.match_date, t.venue, t.buyer_name || "", t.phone,
      t.quantity, t.total, t.status, t.created_at ? new Date(t.created_at).toLocaleDateString() : "",
    ]);
    const csv = [headers.join(","), ...rows.map((r: string[]) => r.map((c) => `"${c}"`).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tickets-export-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="text-2xl font-heading font-bold">Ticket Management</h1>
        <Button onClick={exportCSV} variant="outline" size="sm" disabled={!tickets?.length}>
          <Download className="w-4 h-4 mr-1" /> Export CSV
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground font-medium">Total Tickets</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">{stats.total}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground font-medium">Active (Paid)</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold text-green-600">{stats.paid}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground font-medium">Redeemed</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">{stats.used}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground font-medium">Revenue</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold text-primary">KSh {stats.revenue.toLocaleString()}</div></CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by ID, match, phone, name..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[140px]"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="used">Used</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
            <SelectItem value="expired">Expired</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="space-y-2">{[...Array(5)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}</div>
      ) : (
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ticket ID</TableHead>
                <TableHead>Match</TableHead>
                <TableHead>Buyer</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Qty</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {!tickets?.length && (
                <TableRow>
                  <TableCell colSpan={8} className="text-center text-muted-foreground py-8">No tickets found</TableCell>
                </TableRow>
              )}
              {tickets?.map((t: any) => (
                <TableRow key={t.id}>
                  <TableCell className="font-mono text-xs">{t.ticket_id}</TableCell>
                  <TableCell className="text-sm max-w-[180px] truncate">{t.match_label}</TableCell>
                  <TableCell className="text-sm">{t.buyer_name || "—"}</TableCell>
                  <TableCell className="text-sm">{t.phone}</TableCell>
                  <TableCell>{t.quantity}</TableCell>
                  <TableCell className="font-medium">KSh {t.total?.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`text-[10px] gap-1 ${statusColors[t.status] || ""}`}>
                      {statusIcons[t.status]} {t.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {t.created_at ? new Date(t.created_at).toLocaleDateString() : "—"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
};

export default AdminTickets;
