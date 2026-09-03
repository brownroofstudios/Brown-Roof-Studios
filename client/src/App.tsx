import { Route, Switch } from "wouter";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "@/components/ErrorBoundary";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { HomePage, AboutPage, ComicsPage, CharactersPage, GalleryPage, PodcastPage, ContactPage } from "@/pages/SitePages";
import NotFound from "@/pages/NotFound";
import PersistentAudioBar from "@/components/PersistentAudioBar";
import RoofEntry from "@/components/RoofEntry";

function Router() {
  return <Switch>
    <Route path="/" component={HomePage} />
    <Route path="/about" component={AboutPage} />
    <Route path="/comics" component={ComicsPage} />
    <Route path="/characters" component={CharactersPage} />
    <Route path="/gallery" component={GalleryPage} />
    <Route path="/under-the-brown-roof" component={PodcastPage} />
    <Route path="/contact" component={ContactPage} />
    <Route component={NotFound} />
  </Switch>;
}

export default function App() {
  return <ErrorBoundary><ThemeProvider defaultTheme="dark"><TooltipProvider><Toaster /><Router /><PersistentAudioBar /><RoofEntry /></TooltipProvider></ThemeProvider></ErrorBoundary>;
}
