import { ThemeProvider } from "../ThemeProvider";
import { ProjectCard } from "../ProjectCard";

export default function ProjectCardExample() {
  return (
    <ThemeProvider>
      <div className="bg-background p-8">
        <div className="max-w-md">
          <ProjectCard
            title="Sample Project"
            description="This is a sample project demonstrating the project card component with technologies and links."
            technologies={["React", "TypeScript", "Tailwind"]}
            demoUrl="https://demo.example.com"
            githubUrl="https://github.com/example"
          />
        </div>
      </div>
    </ThemeProvider>
  );
}
