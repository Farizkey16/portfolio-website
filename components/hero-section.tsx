export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-2xl mx-auto text-center">
        <div className="space-y-6">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
            Muhammad Farizky Priambudi
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto">
            Full-stack web developer crafting elegant digital experiences. Passionate about clean code, responsive
            design, and building products that matter.
          </p>
          <div className="flex gap-4 justify-center pt-8">
            <a
              href="#projects"
              className="px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              View My Work
            </a>
            <a
              href="#about"
              className="px-6 py-3 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-muted transition-colors"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
