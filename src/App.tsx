import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { JobPortalProvider } from "@/context/JobPortalContext";

// Pages
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import SeekerDashboard from "./pages/seeker/SeekerDashboard";
import SeekerProfile from "./pages/seeker/SeekerProfile";
import EmployerDashboard from "./pages/employer/EmployerDashboard";
import JobApplicants from "./pages/employer/JobApplicants";
import EmployerProfileNoLogo from "./pages/employer/EmployerProfileNoLogo";
import Feedback from "./pages/Feedback";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Company from "./pages/Company";
import Careers from "./pages/Careers";

import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import CookiePolicy from "./pages/CookiePolicy";
import Legal from "./pages/Legal";
import JobAlerts from "./pages/JobAlerts";
import CareerResources from "./pages/CareerResources";
import PostJob from "./pages/PostJob";
import SearchCandidates from "./pages/SearchCandidates";
import Enterprise from "./pages/Enterprise";
import AdminDashboard from "./pages/admin/AdminDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <JobPortalProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/jobs/:jobId" element={<JobDetails />} />
            
            {/* Job Seeker Routes */}
            <Route path="/seeker/dashboard" element={<SeekerDashboard />} />
            <Route path="/seeker/profile" element={<SeekerProfile />} />
            
            {/* Employer Routes */}
            <Route path="/employer/dashboard" element={<EmployerDashboard />} />
            <Route path="/employer/jobs/:jobId/applicants" element={<JobApplicants />} />
            <Route path="/employer/profile" element={<EmployerProfileNoLogo />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/company" element={<Company />} />
            <Route path="/about" element={<About />} />
            <Route path="/careers" element={<Careers />} />

            <Route path="/legal" element={<Legal />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/job-alerts" element={<JobAlerts />} />
            <Route path="/career-resources" element={<CareerResources />} />
            <Route path="/post-job" element={<PostJob />} />
            <Route path="/search-candidates" element={<SearchCandidates />} />
            <Route path="/enterprise" element={<Enterprise />} />

            
            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            
            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </JobPortalProvider>
  </QueryClientProvider>
);

export default App;
