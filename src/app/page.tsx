import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    // These classes are the key: they make the container take up the full screen
    // and center everything inside it, both horizontally and vertically.
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-8 text-center">

      {/* Using your awesome glowing logo */}
      <Image
        src="/logo-glow.png" // Make sure you named your glowing logo this!
        alt="MYNA App Logo"
        width={150}
        height={150}
        priority // Helps the logo load faster
        className="mb-8 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]" // Adds a subtle white glow effect
      />

      {/* The main headline */}
      <h1 className="text-5xl font-bold tracking-tight text-white md:text-6xl animate-fade-in-up">
        Stop the chaos.
      </h1>

      {/* The sub-headline */}
      <p className="mt-4 text-lg text-slate-400 animate-fade-in-up [animation-delay:200ms]">
        The new wave is coming. Be the first to know.
      </p>

      {/* A slightly bigger, cooler-looking Shadcn Button */}
      <Button
        variant="secondary" // This gives it a cool gray look that pops
        size="lg" // Large size
        className="mt-8 px-8 py-6 text-lg animate-fade-in-up [animation-delay:400ms]"
      >
        Get Early Access
      </Button>

    </main>
  );
}