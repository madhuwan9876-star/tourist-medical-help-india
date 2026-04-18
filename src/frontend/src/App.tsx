import EmergencySection from "@/components/EmergencySection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HelpForm from "@/components/HelpForm";
import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import QuickActionButtons from "@/components/QuickActionButtons";
import SampleResults from "@/components/SampleResults";
import TestimonialsSection from "@/components/TestimonialsSection";
import TrustSection from "@/components/TrustSection";
import UrgencyStrip from "@/components/UrgencyStrip";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import HospitalsPage from "./pages/HospitalsPage";

function HomePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <UrgencyStrip />
        <HowItWorksSection />
        <QuickActionButtons />
        <HelpForm />
        <SampleResults />
        <TrustSection />
        <EmergencySection />
        <TestimonialsSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

const rootRoute = createRootRoute({
  component: Outlet,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const hospitalsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/hospitals",
  component: HospitalsPage,
});

const routeTree = rootRoute.addChildren([homeRoute, hospitalsRoute]);

const router = createRouter({
  routeTree,
  defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
