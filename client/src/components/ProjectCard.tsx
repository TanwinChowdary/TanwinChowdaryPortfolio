import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export function ProjectCard({
  title,
  description,
  technologies,
  demoUrl,
  githubUrl,
  featured = false,
}: ProjectCardProps) {
  return (
    <Card
      className={`group relative overflow-hidden hover-elevate transition-all duration-300 ${
        featured ? "md:col-span-2" : ""
      }`}
      data-testid={`card-project-${title.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="aspect-video bg-gradient-to-br from-primary/10 to-chart-2/10 flex items-center justify-center">
        <p className="text-sm text-muted-foreground">Project Screenshot</p>
      </div>

      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <p className="text-muted-foreground">{description}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <Badge key={tech} variant="secondary" className="font-mono text-xs">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex gap-3 pt-2">
          {demoUrl && (
            <Button
              size="sm"
              onClick={() => console.log(`Demo: ${demoUrl}`)}
              data-testid={`button-demo-${title.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Demo
            </Button>
          )}
          {githubUrl && (
            <Button
              size="sm"
              variant="outline"
              onClick={() => console.log(`GitHub: ${githubUrl}`)}
              data-testid={`button-github-${title.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <Github className="h-4 w-4 mr-2" />
              Code
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
