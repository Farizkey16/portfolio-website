export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-8">About Me</h2>
        <div className="prose prose-lg max-w-none">
          <p className="text-muted-foreground leading-relaxed mb-6">
            I'm a web developer with a passion for creating beautiful and functional digital experiences. With expertise
            in modern web technologies, I build responsive applications that are intuitive and performant.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-6">
            I believe in writing clean, maintainable code and staying updated with the latest industry trends. My
            approach combines technical excellence with user-centric design thinking to deliver products that truly make
            an impact.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or
            sharing knowledge with the developer community.
          </p>
        </div>
      </div>
    </section>
  )
}
