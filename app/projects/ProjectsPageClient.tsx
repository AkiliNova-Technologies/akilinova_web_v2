"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProjectsHeroSection from "@/components/projects/ProjectsHeroSection";
import ProjectsFilterSection from "@/components/projects/ProjectsFilterSection";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import { dummyProjects } from "@/data/Projects";

export default function ProjectsPageClient() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("all");

  // Filter projects based on active category state
  const filteredProjects =
    activeCategory === "all"
      ? dummyProjects
      : dummyProjects.filter((project) => project.category === activeCategory);

  // Calculate project counts dynamically
  const projectCounts = {
    all: dummyProjects.length,
    website: dummyProjects.filter((p) => p.category === "website").length,
    "web-app": dummyProjects.filter((p) => p.category === "web-app").length,
    mobile: dummyProjects.filter((p) => p.category === "mobile").length,
    ecommerce: dummyProjects.filter((p) => p.category === "ecommerce").length,
    dashboard: dummyProjects.filter((p) => p.category === "dashboard").length,
    "ai-ml": dummyProjects.filter((p) => p.category === "ai-ml").length,
  };

  const handleProjectClick = (project: unknown) => {
    router.push(`/projects/${project.id}`);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen">
        <ProjectsHeroSection />

        {/* Interactive Filter and Projects Grid Workspace */}
        <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ProjectsFilterSection
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              projectCounts={projectCounts}
            />

            <ProjectsGrid
              projects={filteredProjects}
              activeCategory={activeCategory}
              onProjectClick={handleProjectClick}
            />
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}