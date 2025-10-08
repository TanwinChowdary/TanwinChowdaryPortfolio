import { Mail, Github, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

const socialLinks = [
  {
    id: "github",
    icon: Github,
    label: "GitHub",
    url: "https://github.com/yourusername",
  },
  {
    id: "linkedin",
    icon: Linkedin,
    label: "LinkedIn",
    url: "https://linkedin.com/in/yourusername",
  },
  {
    id: "twitter",
    icon: Twitter,
    label: "Twitter",
    url: "https://twitter.com/yourusername",
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="py-20 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          I'm always open to discussing new projects, creative ideas, or
          opportunities to be part of your visions.
        </p>

        <div className="flex justify-center mb-8">
          <Button
            size="lg"
            onClick={() => console.log("Email: your.email@example.com")}
            data-testid="button-contact-email"
          >
            <Mail className="mr-2 h-5 w-5" />
            your.email@example.com
          </Button>
        </div>

        <div className="flex justify-center gap-4">
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <Button
                key={social.id}
                size="icon"
                variant="outline"
                onClick={() => console.log(`${social.label}: ${social.url}`)}
                data-testid={`button-social-${social.id}`}
                aria-label={social.label}
              >
                <Icon className="h-5 w-5" />
              </Button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
