import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured e-commerce platform built with Next.js and Stripe, featuring product catalogs, cart management, and secure payments.",
    image: "/ecommerce-dashboard.png",
    liveDemo: "#",
    viewCode: "#",
  },
  {
    title: "Task Management App",
    description:
      "Collaborative task management application with real-time updates, team collaboration features, and intuitive UI for productivity.",
    image: "/task-management-app.png",
    liveDemo: "#",
    viewCode: "#",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Data visualization dashboard with interactive charts, real-time metrics, and customizable reports for business analytics.",
    image: "/analytics-dashboard.png",
    liveDemo: "#",
    viewCode: "#",
  },
  {
    title: "Weather Application",
    description:
      "Real-time weather application with location-based forecasts, responsive design, and beautiful weather visualizations.",
    image: "/weather-app-interface-forecast.jpg",
    liveDemo: "#",
    viewCode: "#",
  },
  {
    title: "Blog Platform",
    description:
      "Modern blogging platform with markdown support, SEO optimization, and a clean interface for content creators.",
    image: "/blog-platform-article-page.jpg",
    liveDemo: "#",
    viewCode: "#",
  },
  {
    title: "Portfolio Generator",
    description:
      "Automated portfolio generator tool that creates beautiful portfolios from JSON data with multiple themes.",
    image: "/portfolio-generator-templates.jpg",
    liveDemo: "#",
    viewCode: "#",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-12">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group overflow-hidden rounded-lg border border-border bg-background hover:border-accent transition-colors"
            >
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold text-foreground">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                <div className="flex gap-3 pt-2">
                  <a
                    href={project.liveDemo}
                    className="inline-flex items-center gap-2 px-3 py-2 bg-accent text-accent-foreground text-sm font-medium rounded hover:opacity-90 transition-opacity"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                  <a
                    href={project.viewCode}
                    className="inline-flex items-center gap-2 px-3 py-2 border border-border text-foreground text-sm font-medium rounded hover:bg-muted transition-colors"
                  >
                    <Github size={16} />
                    View Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
