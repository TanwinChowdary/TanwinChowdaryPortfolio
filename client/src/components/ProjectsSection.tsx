import { useState } from "react";
import { ProjectCard } from "./ProjectCard";
import { Button } from "@/components/ui/button";

//todo: remove mock functionality
const mockProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack online shopping platform with payment integration, user authentication, and admin dashboard.",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    demoUrl: "https://demo.example.com",
    githubUrl: "https://github.com/example",
    category: "web",
    featured: true,
  },
  {
    id: 2,
    title: "AI Chatbot",
    description: "Intelligent chatbot using natural language processing for customer support automation.",
    technologies: ["Python", "TensorFlow", "FastAPI"],
    githubUrl: "https://github.com/example",
    category: "ai",
  },
  {
    id: 3,
    title: "Task Management App",
    description: "Collaborative project management tool with real-time updates and team features.",
    technologies: ["TypeScript", "React", "PostgreSQL"],
    demoUrl: "https://demo.example.com",
    githubUrl: "https://github.com/example",
    category: "web",
  },
  {
    id: 4,
    title: "Algorithm Visualizer",
    description: "Interactive tool for visualizing sorting and pathfinding algorithms.",
    technologies: ["JavaScript", "D3.js", "Canvas"],
    demoUrl: "https://demo.example.com",
    category: "tools",
  },
];

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "web", label: "Web Apps" },
    { id: "ai", label: "AI/ML" },
    { id: "tools", label: "Tools" },
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? mockProjects
      : mockProjects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A collection of my recent work showcasing my technical skills and
            problem-solving abilities
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              data-testid={`button-filter-${category.id}`}
            >
              {category.label}
            </Button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
