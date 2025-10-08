import { ThemeProvider } from "../ThemeProvider";
import { SkillsSection } from "../SkillsSection";

export default function SkillsSectionExample() {
  return (
    <ThemeProvider>
      <div className="bg-background">
        <SkillsSection />
      </div>
    </ThemeProvider>
  );
}
