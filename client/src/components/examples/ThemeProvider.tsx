import { ThemeProvider } from "../ThemeProvider";

export default function ThemeProviderExample() {
  return (
    <ThemeProvider>
      <div className="p-8 bg-background text-foreground">
        <h2 className="text-2xl font-bold mb-4">Theme Provider</h2>
        <p className="text-muted-foreground">
          This component wraps the app to provide theme context. Check the theme
          toggle to see it in action.
        </p>
      </div>
    </ThemeProvider>
  );
}
