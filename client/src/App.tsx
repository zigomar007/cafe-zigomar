import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Router as WouterRouter, Switch } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import ErrorBoundary from "./components/ErrorBoundary";
import { RadioPlayerProvider } from "./components/RadioPlayer";
import { ThemeProvider } from "./contexts/ThemeContext";
import Admin from "./pages/Admin";
import Bistrot from "./pages/Bistrot";
import Home from "./pages/Home";
import StaticAdmin from "./pages/StaticAdmin";
import { isStaticSite } from "./lib/publicAssets";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <WouterRouter hook={isStaticSite ? useHashLocation : undefined}>
      <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/bistrot"} component={Bistrot} />
      <Route path={"/admin"} component={isStaticSite ? StaticAdmin : Admin} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
      </Switch>
    </WouterRouter>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <RadioPlayerProvider>
            <Router />
          </RadioPlayerProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
