import { Button } from "@/components/ui/button";
import { Logo } from "@/components/shared/logo";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <Logo />

      <Button>Get Started</Button>
    </main>
  );
}
