import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import Home from "@/pages/home";
import About from "@/pages/about";
import Presentation from "@/pages/presentation";
import Devise from "@/pages/devise";
import Services from "@/pages/services";
import Actualites from "@/pages/actualites";
import Contact from "@/pages/contact";
import Formulaire from "@/pages/formulaire";
import MentionsLegales from "@/pages/mentions-legales";
import PolitiqueConfidentialite from "@/pages/politique-confidentialite";
import Accessibilite from "@/pages/accessibilite";
import PlanDuSite from "@/pages/plan-du-site";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/a-propos" component={About} />
      <Route path="/presentation" component={Presentation} />
      <Route path="/devise" component={Devise} />
      <Route path="/services" component={Services} />
      <Route path="/actualites" component={Actualites} />
      <Route path="/contact" component={Contact} />
      <Route path="/formulaire" component={Formulaire} />
      <Route path="/mentions-legales" component={MentionsLegales} />
      <Route path="/politique-de-confidentialite" component={PolitiqueConfidentialite} />
      <Route path="/accessibilite" component={Accessibilite} />
      <Route path="/plan-du-site" component={PlanDuSite} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="dgm-theme">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
