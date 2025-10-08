import { ThemeProvider } from "../ThemeProvider";
import { Navigation } from "../Navigation";

export default function NavigationExample() {
  return (
    <ThemeProvider>
      <div className="bg-background min-h-screen">
        <Navigation />
        <div className="pt-32 px-6">
          <div id="hero" className="h-96 flex items-center justify-center bg-muted/30 rounded-lg mb-8">
            <p className="text-muted-foreground">Hero Section</p>
          </div>
          <div id="about" className="h-96 flex items-center justify-center bg-muted/30 rounded-lg mb-8">
            <p className="text-muted-foreground">About Section</p>
          </div>
          <div id="projects" className="h-96 flex items-center justify-center bg-muted/30 rounded-lg mb-8">
            <p className="text-muted-foreground">Projects Section</p>
          </div>
          <div id="skills" className="h-96 flex items-center justify-center bg-muted/30 rounded-lg mb-8">
            <p className="text-muted-foreground">Skills Section</p>
          </div>
          <div id="contact" className="h-96 flex items-center justify-center bg-muted/30 rounded-lg">
            <p className="text-muted-foreground">Contact Section</p>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}
