import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ScrollToTopOnNav from "@/components/ScrollToTopOnNav";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import CookieConsent from "@/components/CookieConsent";
import AdminLayout from "@/components/admin/AdminLayout";
import { PageTransition } from "@/components/PageTransition";
import Index from "./pages/Index";
import About from "./pages/About";
import Squad from "./pages/Squad";
import PlayerProfile from "./pages/PlayerProfile";
import Fixtures from "./pages/Fixtures";
import News from "./pages/News";
import NewsArticle from "./pages/NewsArticle";
import Gallery from "./pages/Gallery";
import Shop from "./pages/Shop";
import Contact from "./pages/Contact";
import Tickets from "./pages/Tickets";
import AdminVerify from "./pages/AdminVerify";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminPlayers from "./pages/admin/AdminPlayers";
import AdminFixtures from "./pages/admin/AdminFixtures";
import AdminNews from "./pages/admin/AdminNews";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminStandings from "./pages/admin/AdminStandings";
import AdminGallery from "./pages/admin/AdminGallery";
import AdminTickets from "./pages/admin/AdminTickets";
import AdminLiveMatch from "./pages/admin/AdminLiveMatch";
import AdminMOTM from "./pages/admin/AdminMOTM";
import AdminMatchReports from "./pages/admin/AdminMatchReports";
import AdminMemberContent from "./pages/admin/AdminMemberContent";
import AdminTeamMembers from "./pages/admin/AdminTeamMembers";
import LiveMatch from "./pages/LiveMatch";
import FanAuth from "./pages/FanAuth";
import Membership from "./pages/Membership";
import Forum from "./pages/Forum";
import FanProfile from "./pages/FanProfile";
import Predictions from "./pages/Predictions";
import Support from "./pages/Support";
import TeamForum from "./pages/TeamForum";
import TeamSignup from "./pages/TeamSignup";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Index /></PageTransition>} />
        <Route path="/about" element={<PageTransition><About /></PageTransition>} />
        <Route path="/squad" element={<PageTransition><Squad /></PageTransition>} />
        <Route path="/squad/:id" element={<PageTransition><PlayerProfile /></PageTransition>} />
        <Route path="/fixtures" element={<PageTransition><Fixtures /></PageTransition>} />
        <Route path="/news" element={<PageTransition><News /></PageTransition>} />
        <Route path="/news/:id" element={<PageTransition><NewsArticle /></PageTransition>} />
        <Route path="/gallery" element={<PageTransition><Gallery /></PageTransition>} />
        <Route path="/predictions" element={<PageTransition><Predictions /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
        <Route path="/live" element={<PageTransition><LiveMatch /></PageTransition>} />
        <Route path="/join" element={<PageTransition><FanAuth /></PageTransition>} />
        <Route path="/membership" element={<PageTransition><Membership /></PageTransition>} />
        <Route path="/forum" element={<PageTransition><Forum /></PageTransition>} />
        <Route path="/fan/:id" element={<PageTransition><FanProfile /></PageTransition>} />
        
        <Route path="/team-forum" element={<PageTransition><TeamForum /></PageTransition>} />
        <Route path="/signup-team" element={<PageTransition><TeamSignup /></PageTransition>} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
          <Route index element={<AdminDashboard />} />
          <Route path="players" element={<AdminPlayers />} />
          <Route path="fixtures" element={<AdminFixtures />} />
          <Route path="standings" element={<AdminStandings />} />
          <Route path="news" element={<AdminNews />} />
          <Route path="gallery" element={<AdminGallery />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="live" element={<AdminLiveMatch />} />
          <Route path="motm" element={<AdminMOTM />} />
          <Route path="reports" element={<AdminMatchReports />} />
          <Route path="members" element={<AdminMemberContent />} />
          <Route path="tickets" element={<AdminTickets />} />
          <Route path="team" element={<AdminTeamMembers />} />
          <Route path="verify" element={<AdminVerify />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTopOnNav />
          <ScrollProgressBar />
          <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg focus:font-display focus:text-sm">
            Skip to content
          </a>
          <div className="flex flex-col min-h-screen">
            <Header />
            <PageBreadcrumb />
            <div id="main-content" className="flex-1">
              <AnimatedRoutes />
            </div>
            <Footer />
            <ScrollToTop />
            <CookieConsent />
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
