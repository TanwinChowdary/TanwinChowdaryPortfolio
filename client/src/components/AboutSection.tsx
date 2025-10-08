import { GraduationCap, Briefcase } from "lucide-react";
import { Card } from "@/components/ui/card";

//todo: remove mock functionality
const timeline = [
  {
    id: 1,
    type: "education",
    title: "Bachelor of Science in Computer Science",
    organization: "University Name",
    period: "2020 - 2024",
    description: "Focused on algorithms, data structures, and software engineering. GPA: 3.8/4.0",
  },
  {
    id: 2,
    type: "work",
    title: "Software Engineering Intern",
    organization: "Tech Company",
    period: "Summer 2023",
    description: "Developed full-stack features for web applications using React and Node.js. Collaborated with cross-functional teams.",
  },
  {
    id: 3,
    type: "work",
    title: "Research Assistant",
    organization: "University Lab",
    period: "2022 - 2023",
    description: "Conducted research on machine learning algorithms and published findings in academic journals.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My journey in computer science and professional experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a passionate computer science student with a strong foundation in
              software development and problem-solving. I love building innovative
              solutions that make a real impact.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My experience spans across web development, machine learning, and
              system design. I'm always eager to learn new technologies and take
              on challenging projects that push my boundaries.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When I'm not coding, you can find me contributing to open-source
              projects, participating in hackathons, or exploring the latest tech
              trends.
            </p>
          </div>

          <div className="space-y-4">
            {timeline.map((item) => (
              <Card
                key={item.id}
                className="p-6 space-y-3 hover-elevate transition-all duration-300"
                data-testid={`card-timeline-${item.id}`}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-md bg-primary/10 mt-1">
                    {item.type === "education" ? (
                      <GraduationCap className="h-5 w-5 text-primary" />
                    ) : (
                      <Briefcase className="h-5 w-5 text-primary" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {item.organization} • {item.period}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
