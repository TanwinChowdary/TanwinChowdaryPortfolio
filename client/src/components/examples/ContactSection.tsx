import { ThemeProvider } from "../ThemeProvider";
import { ContactSection } from "../ContactSection";

export default function ContactSectionExample() {
  return (
    <ThemeProvider>
      <div className="bg-background">
        <ContactSection />
      </div>
    </ThemeProvider>
  );
}
