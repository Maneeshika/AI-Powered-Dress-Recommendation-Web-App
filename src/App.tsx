import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TryOnProvider } from "@/contexts/TryOnContext";
import { AnalysisProvider } from "@/contexts/AnalysisContext";
import Index from "./pages/Index";
import CapturePage from "./pages/CapturePage";
import SuggestionsPage from "./pages/SuggestionsPage";
import TryOnListPage from "./pages/TryOnListPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AnalysisProvider>
        <TryOnProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/capture" element={<CapturePage />} />
              <Route path="/suggestions" element={<SuggestionsPage />} />
              <Route path="/try-on-list" element={<TryOnListPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TryOnProvider>
      </AnalysisProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
