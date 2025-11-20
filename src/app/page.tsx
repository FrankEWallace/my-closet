import WardrobeGrid from "@/components/WardrobeGrid";

export default function Home() {
  return (
    <main style={{ minHeight: "100vh" }}>
      <div className="container" style={{ paddingTop: "4rem", paddingBottom: "2rem", textAlign: "center" }}>
        <h1 className="animate-fade-in" style={{ fontSize: "3.5rem", fontWeight: "800", marginBottom: "1rem", letterSpacing: "-0.05em" }}>
          StyleSync
        </h1>
        <p className="animate-fade-in" style={{ fontSize: "1.25rem", color: "hsl(var(--muted-foreground))", marginBottom: "2rem", animationDelay: "0.1s" }}>
          Your personal digital wardrobe.
        </p>
      </div>

      <WardrobeGrid />
    </main>
  );
}
