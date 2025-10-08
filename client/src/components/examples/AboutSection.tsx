import { ThemeProvider } from "../ThemeProvider";
import { AboutSection } from "../AboutSection";

export default function AboutSectionExample() {
  return (
    <ThemeProvider>
      <div className="bg-background">
        <AboutSection />
      </div>
    </ThemeProvider>
  );
}
