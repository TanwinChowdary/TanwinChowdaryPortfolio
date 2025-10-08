import { useState, useEffect } from "react";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const [displayedText, setDisplayedText] = useState("");
  const fullText = "Full Stack Developer & Problem Solver";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-7xl w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold">
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-primary via-primary to-chart-2 bg-clip-text text-transparent">
                  Your Name
                </span>
              </h1>
              <div className="h-12 md:h-16">
                <p className="text-xl md:text-2xl text-muted-foreground font-medium">
                  {displayedText}
                  <span className="animate-pulse">|</span>
                </p>
              </div>
            </div>

            <p className="text-lg text-muted-foreground max-w-xl">
              Computer science student passionate about building elegant solutions
              to complex problems. Specializing in web development, algorithms, and
              system design.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={() => scrollToSection("projects")}
                data-testid="button-view-projects"
              >
                View Projects <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => console.log("Download CV")}
                data-testid="button-download-cv"
              >
                <Download className="mr-2 h-5 w-5" />
                Download CV
              </Button>
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                size="icon"
                variant="ghost"
                onClick={() => console.log("GitHub clicked")}
                data-testid="button-github"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => console.log("LinkedIn clicked")}
                data-testid="button-linkedin"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => console.log("Email clicked")}
                data-testid="button-email"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="relative hidden md:flex items-center justify-center">
            <div className="w-full aspect-square max-w-md rounded-lg bg-gradient-to-br from-primary/20 to-chart-2/20 backdrop-blur-sm flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <p className="text-sm">Profile Image</p>
                <p className="text-xs mt-2">Add your photo here</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
