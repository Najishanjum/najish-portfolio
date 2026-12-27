import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ThemeProvider } from "@/context/ThemeContext";
import { PWAProvider } from "@/context/PWAContext";
import { PWAOverlays } from "@/components/PWAOverlays";
import { CinematicBackground } from "@/components/CinematicBackground";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { PageTransition } from "@/components/PageTransition";
import { NAChatBot } from "@/components/NAChatBot";
import Index from "./pages/Index";
import Hackathons from "./pages/Hackathons";
import Certificates from "./pages/Certificates";
import Resume from "./pages/Resume";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <Index />
            </PageTransition>
          }
        />
        <Route
          path="/hackathons"
          element={
            <PageTransition>
              <Hackathons />
            </PageTransition>
          }
        />
        <Route
          path="/certificates"
          element={
            <PageTransition>
              <Certificates />
            </PageTransition>
          }
        />
        <Route
          path="/resume"
          element={
            <PageTransition>
              <Resume />
            </PageTransition>
          }
        />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route
          path="*"
          element={
            <PageTransition>
              <NotFound />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

const App = () => (
  <ThemeProvider>
    <PWAProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <ScrollProgressBar />
          <CinematicBackground />
          <BrowserRouter>
            <AnimatedRoutes />
            <NAChatBot />
          </BrowserRouter>
          <PWAOverlays />
        </TooltipProvider>
      </QueryClientProvider>
    </PWAProvider>
  </ThemeProvider>
);

export default App;
