import { ThemeProvider } from "../ThemeProvider";
import { ProjectsSection } from "../ProjectsSection";

export default function ProjectsSectionExample() {
  return (
    <ThemeProvider>
      <div className="bg-background">
        <ProjectsSection />
      </div>
    </ThemeProvider>
  );
}
