"use client";

import { useRef } from "react";

export default function ProjectSlider({ projects }: { projects: any[] }) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -340, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 340, behavior: "smooth" });
    }
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "3rem", flexWrap: "wrap" }}>
        <h2 style={{ fontSize: "3rem", margin: 0, textTransform: "uppercase" }}>PROJECTS</h2>
        <div style={{ flex: 1, height: "6px", backgroundColor: "black", minWidth: "50px" }}></div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button onClick={scrollLeft} className="n-button" style={{ padding: "0.5rem 1rem", fontSize: "1.2rem", backgroundColor: "#FFC900" }}>←</button>
          <button onClick={scrollRight} className="n-button" style={{ padding: "0.5rem 1rem", fontSize: "1.2rem", backgroundColor: "#00E59B" }}>→</button>
        </div>
      </div>

      {!projects || projects.length === 0 ? (
        <p className="n-card" style={{ textAlign: "center" }}>No projects added yet.</p>
      ) : (
        <div 
          ref={scrollContainerRef}
          style={{
            display: "flex",
            gap: "2rem",
            overflowX: "auto",
            scrollSnapType: "x mandatory",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            paddingBottom: "1.5rem",
            paddingTop: "0.5rem", // space for hover box-shadow
            paddingLeft: "0.5rem",
            paddingRight: "0.5rem",
            margin: "0 -0.5rem" // compensate for padding
          }}
          className="hide-scrollbar"
        >
          <style dangerouslySetInnerHTML={{__html: `
            .hide-scrollbar::-webkit-scrollbar {
              display: none;
            }
          `}} />
          
          {projects.map((project, index) => {
            const cardColors = ["#FFC900", "#90E0FF", "#FF5722", "#00E59B", "#A390FF"];
            const bgColor = cardColors[index % cardColors.length];

            return (
              <div 
                key={project.id} 
                className="n-card" 
                style={{ 
                  display: "flex", 
                  flexDirection: "column", 
                  padding: 0, 
                  overflow: "hidden", 
                  backgroundColor: bgColor,
                  minWidth: "320px", 
                  maxWidth: "350px", 
                  flex: "0 0 auto", 
                  scrollSnapAlign: "start"
                }}
              >
                {project.image_url ? (
                  <img src={project.image_url} alt={project.title} style={{ width: "100%", height: "200px", objectFit: "cover", borderBottom: "4px solid black" }} />
                ) : (
                  <div style={{ width: "100%", height: "200px", borderBottom: "4px solid black", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", fontWeight: "bold", backgroundColor: "rgba(0,0,0,0.1)" }}>
                    PROJECT
                  </div>
                )}
                <div style={{ padding: "1.5rem", flexGrow: 1, display: "flex", flexDirection: "column", backgroundColor: "rgba(255, 255, 255, 0.4)" }}>
                  <h3 style={{ fontSize: "1.5rem", marginBottom: "0.8rem", lineHeight: 1.2 }}>{project.title}</h3>
                  <p style={{ flexGrow: 1, marginBottom: "1.5rem", fontSize: "0.95rem", textAlign: "justify" }}>{project.description}</p>
                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
                    {project.tech_stack?.map((tech: string) => (
                      <span key={tech} className="badge" style={{ fontSize: "0.75rem", backgroundColor: "black", color: "white" }}>{tech}</span>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: "0.8rem" }}>
                    {project.demo_url && (
                      <a href={project.demo_url} target="_blank" rel="noopener noreferrer" className="n-button" style={{ flex: 1, backgroundColor: "#FF5722", fontSize: "0.85rem", padding: "0.5rem" }}>Live Demo</a>
                    )}
                    {project.repo_url && (
                      <a href={project.repo_url} target="_blank" rel="noopener noreferrer" className="n-button" style={{ flex: 1, backgroundColor: "white", fontSize: "0.85rem", padding: "0.5rem" }}>Github</a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
