import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ExternalLink, Github, Eye } from "lucide-react";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Pre-School Website",
      description:
        "Single page MERN stack based Pre-School website with sufficient features to showcase the work and exposure they",
      longDescription:
        "A comprehensive pre-school website built using the MERN stack, featuring work roles, class management, enrollment system, and extra-curricular activities. The platform allows parents to easily enroll their children, view class schedules, and stay updated with school events.",
      image: "/pf.jpg", // Changed from import to string path
      technologies: ["React", "Tailwind CSS", "Vercel"],
      github: "https://github.com/harshu1221/sarvapratham-pathshala",
      live: "https://sarvapratham-pathshala.vercel.app/",
      category: "Frontend",
      featured: true,
    },
    {
      id: 2,
      title: "Portfolio Website",
      description:
        "Responsive portfolio website with modern animations, dark mode, and contact form integration.",
      longDescription:
        "A modern, responsive portfolio website showcasing development skills and projects. Features smooth animations with Framer Motion, dark/light mode toggle, interactive project gallery, skills visualization, contact form with email integration, SEO optimization, and performance optimization for fast loading times.",
      image: "/mpf.png", // Updated to public image path
      technologies: ["React", "Framer Motion", "Tailwind CSS", "EmailJS"],
      github: "https://github.com/harshwardhan/portfolio",
      live: "https://harshwardhan.dev",
      category: "Frontend",
      featured: false,
    },
    {
      id: 3,
      title: "Blogging Website",
      description:
        "Content management system for bloggers with rich text editor and SEO optimization",
      longDescription:
        "A comprehensive content management system designed for bloggers and content creators. Features include a rich text editor with markdown support, SEO optimization tools, analytics dashboard, comment moderation, category and tag management, user role management, and responsive design for both admin and public interfaces.",
      image: "/blog.png", // Reused same placeholder image for demo
      technologies: ["React.js", "Node.Js", "MongoDB", "Express", "Vercel"],
      github: "https://github.com/harshu1221/draftly-frontend",
      live: "https://draftly-frontend-mauve.vercel.app/",
      category: "Full Stack",
      featured: true,
    },
  ];

  const categories = ["All", "Full Stack", "Frontend", "Backend"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Showcasing my latest work and creative solutions
          </p>
        </motion.div>

        {/* Featured Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold mb-8 text-center">
            Featured Projects
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={setSelectedProject}
                featured={true}
              />
            ))}
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "btn-hero"
                  : "btn-glass hover:scale-105"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* All Projects Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
              featured={false}
            />
          ))}
        </motion.div>

        {/* Project Modal */}
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto glass-card">
            {selectedProject && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl gradient-text">
                    {selectedProject.title}
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-6">
                  <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedProject.longDescription}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <Button asChild className="btn-hero">
                      <a
                        href={selectedProject.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </a>
                    </Button>
                    <Button variant="outline" asChild className="btn-glass">
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="w-4 h-4 mr-2" />
                        View Code
                      </a>
                    </Button>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

const ProjectCard = ({ project, index, onSelect, featured }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className={featured ? "lg:col-span-1" : ""}
    >
      <Card className="glass-card h-full cursor-pointer group overflow-hidden">
        <div className="aspect-video bg-muted overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-3">
            <Badge variant="secondary" className="text-xs">
              {project.category}
            </Badge>
            {featured && (
              <Badge className="text-xs bg-gradient-to-r from-primary to-accent">
                Featured
              </Badge>
            )}
          </div>
          <h3 className="text-xl font-bold mb-3 gradient-text">
            {project.title}
          </h3>
          <p className="text-muted-foreground mb-4 line-clamp-3">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.slice(0, 3).map((tech) => (
              <Badge key={tech} variant="outline" className="text-xs">
                {tech}
              </Badge>
            ))}
            {project.technologies.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{project.technologies.length - 3}
              </Badge>
            )}
          </div>
          <div className="flex gap-3">
            <Button
              size="sm"
              onClick={() => onSelect(project)}
              className="flex-1 btn-glass"
            >
              <Eye className="w-4 h-4 mr-2" />
              View Details
            </Button>
            <Button size="sm" variant="outline" asChild className="btn-glass">
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4" />
              </a>
            </Button>
            <Button size="sm" variant="outline" asChild className="btn-glass">
              <a href={project.live} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default Projects;