import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import DailySales from "./pages/DailySales";
import ProductSales from "./pages/ProductSales";
import BranchDemand from "./pages/BranchDemand";
import ProfitLoss from "./pages/ProfitLoss";
import Alerts from "./pages/Alerts";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/daily-sales"
              element={
                <ProtectedRoute>
                  <DailySales />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/product-sales"
              element={
                <ProtectedRoute>
                  <ProductSales />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/branch-demand"
              element={
                <ProtectedRoute>
                  <BranchDemand />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/profit-loss"
              element={
                <ProtectedRoute>
                  <ProfitLoss />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/alerts"
              element={
                <ProtectedRoute>
                  <Alerts />
                </ProtectedRoute>
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
