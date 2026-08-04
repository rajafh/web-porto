import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import Image from "next/image";
import ProjectSlider from "@/components/ProjectSlider";
export const revalidate = 0;

export default async function Home() {
  const supabase = await createClient();

  const [
    { data: profile },
    { data: experiences },
    { data: projects },
    { data: skills }
  ] = await Promise.all([
    supabase.from("profile").select("*").single(),
    supabase.from("experiences").select("*").order("start_date", { ascending: false }),
    supabase.from("projects").select("*").order("created_at", { ascending: false }),
    supabase.from("skills").select("*").order("name", { ascending: true })
  ]);

  const marqueeText = ` SOFTWARE DEVELOPER • MACHINE LEARNING ENGINEER • `;

  return (
    <div style={{ paddingBottom: "4rem", position: "relative", overflow: "hidden" }}>
      {/* Decorative side shapes (only visible on large screens) */}
      <div className="n-shape parallax-shape" data-rotation="rotate(15deg)" style={{ position: "absolute", top: "15%", left: "-30px", width: "120px", height: "120px", backgroundColor: "#FF5722", borderRadius: "20px", transform: "rotate(15deg)", zIndex: -1, transition: "transform 0.1s ease-out", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "3rem", fontWeight: "bold" }}>{`{ }`}</div>
      <div className="n-shape parallax-shape" data-rotation="rotate(-20deg)" style={{ position: "absolute", top: "40%", right: "-30px", width: "140px", height: "100px", backgroundColor: "#FFC900", transform: "rotate(-20deg)", zIndex: -1, transition: "transform 0.1s ease-out", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "2.5rem", fontWeight: "bold" }}>{`< / >`}</div>
      <div className="n-shape parallax-shape" data-rotation="rotate(10deg)" style={{ position: "absolute", top: "70%", left: "-40px", width: "100px", height: "100px", backgroundColor: "#90E0FF", borderRadius: "50%", transform: "rotate(10deg)", zIndex: -1, transition: "transform 0.1s ease-out", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "3.5rem" }}>🤖</div>
      <div className="n-shape parallax-shape" data-rotation="rotate(-15deg)" style={{ position: "absolute", top: "85%", right: "-10px", width: "110px", height: "110px", backgroundColor: "#00E59B", borderRadius: "30%", transform: "rotate(-15deg)", zIndex: -1, transition: "transform 0.1s ease-out", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "3.5rem" }}>🧠</div>

      {/* NAVBAR */}
      <div className="container">
        <header style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginBottom: "4rem", paddingTop: "2rem", flexWrap: "wrap", gap: "1rem",
          background: "var(--bg-color)", padding: "1rem", border: "4px solid black",
          boxShadow: "8px 8px 0px black", borderRadius: "8px", marginTop: "2rem"
        }}>
          <div style={{ flex: 1, overflow: "hidden", whiteSpace: "nowrap", display: "flex", alignItems: "center", marginRight: "2rem" }}>
            <div style={{ display: "inline-block", animation: "marquee 15s linear infinite" }}>
              {Array(10).fill(`${profile?.name || "Portfolio"} •`).map((text, i) => (
                <h1 key={i} style={{ margin: 0, fontSize: "1.5rem", display: "inline-block", paddingRight: "2rem", textTransform: "uppercase" }}>
                  {text}
                </h1>
              ))}
            </div>
          </div>
          <nav style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a href="#experience" className="n-button" style={{ padding: "0.5rem 1rem", fontSize: "0.9rem", backgroundColor: "#FFC900" }}>EXPERIENCE</a>
            <a href="#projects" className="n-button" style={{ padding: "0.5rem 1rem", fontSize: "0.9rem", backgroundColor: "#FFC900" }}>PROJECTS</a>
            <a href="#skills" className="n-button" style={{ padding: "0.5rem 1rem", fontSize: "0.9rem", backgroundColor: "#FFC900" }}>SKILLS</a>
            <a href="#contact" className="n-button" style={{ padding: "0.5rem 1rem", fontSize: "0.9rem", backgroundColor: "#FFC900" }}>CONTACT</a>
          </nav>
        </header>
      </div>

      {/* HERO SECTION */}
      <div className="container">
        <section style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "3rem", alignItems: "center", marginBottom: "4rem"
        }}>
          {/* Left Text */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div style={{ display: "inline-block", backgroundColor: "#FFC900", border: "3px solid black", padding: "0.5rem 1rem", fontWeight: "bold", width: "fit-content", transform: "rotate(-2deg)", boxShadow: "4px 4px 0 black" }}>
              💻 Hi, I am {profile?.name ? profile.name.split(' ').slice(0, 2).join(' ') : 'a creator'}
            </div>
            <h2 style={{ fontSize: "clamp(3rem, 5vw, 5rem)", lineHeight: 1, textTransform: "uppercase" }}>
              {profile?.role_title || "POSISI / ROLE TITLE"}
            </h2>
            <p style={{ fontSize: "1.2rem", backgroundColor: "#90E0FF", padding: "1.5rem", border: "3px solid black", boxShadow: "6px 6px 0 black", borderRadius: "8px", textAlign: "justify" }}>
              {profile?.bio || "This is a brief bio description. Update your bio through the admin panel to tell visitors a little about yourself, what you do, and what you are passionate about."}
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "1rem" }}>
              {profile?.github_url && (
                <a href={profile.github_url} target="_blank" rel="noopener noreferrer" className="n-button" style={{ backgroundColor: "#A390FF" }}>GitHub</a>
              )}
              {profile?.linkedin_url && (
                <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer" className="n-button" style={{ backgroundColor: "#90E0FF" }}>LinkedIn</a>
              )}
              {profile?.resume_url && (
                <a href={profile.resume_url} target="_blank" rel="noopener noreferrer" className="n-button" style={{ backgroundColor: "#FF5722", color: "black" }}>Resume / CV</a>
              )}
            </div>
          </div>

          {/* Right Image/Decorative */}
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
            {profile?.avatar_url || "https://media.licdn.com/dms/image/v2/D5603AQFYn-aSlOo9yw/profile-displayphoto-crop_800_800/B56Z8gc5e9GcAI-/0/1782955879466?e=1787184000&v=beta&t=q3vr_DqxvirlyXpY6zbGGQtsM1yMcQ1biZVAO_vVppI" ? (
              <img
                src={profile?.avatar_url || "https://media.licdn.com/dms/image/v2/D5603AQFYn-aSlOo9yw/profile-displayphoto-crop_800_800/B56Z8gc5e9GcAI-/0/1782955879466?e=1787184000&v=beta&t=q3vr_DqxvirlyXpY6zbGGQtsM1yMcQ1biZVAO_vVppI"}
                alt="Profile"
                className="n-shape"
                style={{
                  width: "100%", maxWidth: "400px", aspectRatio: "1/1",
                  objectFit: "cover", borderRadius: "20px", transform: "rotate(3deg)",
                  transition: "transform 0.3s"
                }}
              />
            ) : (
              <div className="n-shape" style={{
                width: "100%", maxWidth: "400px", aspectRatio: "1/1",
                display: "flex", alignItems: "center", justifyContent: "center",
                borderRadius: "20px", transform: "rotate(3deg)", fontSize: "2rem",
                fontWeight: "bold", textAlign: "center", padding: "2rem"
              }}>
                Your Profile Photo (Add in Admin)
              </div>
            )}

            {/* Decorative element */}
            <div className="n-shape" style={{
              position: "absolute", bottom: "-20px", left: "-20px",
              padding: "1rem 2rem", borderRadius: "50px", transform: "rotate(-10deg)",
              fontSize: "1.2rem", fontWeight: "bold", backgroundColor: "#00E59B"
            }}>
              Check It Out &#8595;
            </div>
          </div>
        </section>
      </div>

      {/* MARQUEE */}
      <div className="marquee-container" style={{ backgroundColor: "#FF5722" }}>
        <div className="marquee-content">
          {marqueeText.repeat(10)}
        </div>
      </div>

      <div className="container">
        {/* EXPERIENCE SECTION */}
        <section id="experience" style={{ marginBottom: "6rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "3rem" }}>
            <h2 style={{ fontSize: "3rem", margin: 0, textTransform: "uppercase" }}>EXPERIENCE</h2>
            <div style={{ flex: 1, height: "6px", backgroundColor: "black" }}></div>
          </div>
          <div className="experience-grid">
            {experiences && experiences.length > 0 ? (
              experiences.map((exp, index) => {
                const cardColors = ["#FFC900", "#90E0FF", "#00E59B", "#A390FF", "#FF5722"];
                const bgColor = cardColors[index % cardColors.length];
                return (
                  <div key={exp.id} className="n-card" style={{ padding: "1.5rem", position: "relative", backgroundColor: bgColor, display: "flex", flexDirection: "column" }}>
                    <div className="badge" style={{ position: "absolute", top: "-15px", left: "15px", backgroundColor: "white", fontSize: "0.85rem", padding: "0.2rem 0.6rem" }}>
                      {new Date(exp.start_date).toLocaleDateString("en-US", { month: "short", year: "numeric" })} - {exp.is_current ? "Present" : exp.end_date ? new Date(exp.end_date).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : ""}
                    </div>
                    <div style={{ marginTop: "0.5rem", marginBottom: "1rem" }}>
                      <h3 style={{ fontSize: "1.4rem", margin: "0 0 0.25rem 0", lineHeight: "1.2" }}>{exp.position}</h3>
                      <p style={{ fontWeight: 800, fontSize: "1rem", color: "#444", margin: 0 }}>{exp.company_name}</p>
                    </div>
                    <p style={{ whiteSpace: "pre-line", fontSize: "0.95rem", margin: 0, flexGrow: 1, textAlign: "justify" }}>{exp.description}</p>
                  </div>
                );
              })
            ) : (
              <p className="n-card" style={{ textAlign: "center", gridColumn: "1 / -1" }}>No experience added yet.</p>
            )}
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" style={{ marginBottom: "6rem" }}>
          <ProjectSlider projects={projects || []} />
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" style={{ marginBottom: "6rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "3rem" }}>
            <h2 style={{ fontSize: "3rem", margin: 0, textTransform: "uppercase" }}>SKILLS</h2>
            <div style={{ flex: 1, height: "6px", backgroundColor: "black" }}></div>
          </div>
          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", justifyContent: "center" }}>
            {skills && skills.length > 0 ? (
              skills.map((skill, index) => {
                const colors = ["#FFC900", "#FF5722", "#90E0FF", "#00E59B", "#A390FF"];
                const bgColor = colors[index % colors.length];
                return (
                  <div key={skill.id} className="n-shape" style={{
                    padding: "1rem 2rem", textAlign: "center", borderRadius: "50px",
                    fontSize: "1.2rem", fontWeight: "bold", transform: `rotate(${Math.random() * 10 - 5}deg)`,
                    backgroundColor: bgColor
                  }}>
                    {skill.name}
                    {skill.category && <div style={{ fontSize: "0.9rem", fontWeight: "normal", marginTop: "0.2rem" }}>{skill.category}</div>}
                  </div>
                )
              })
            ) : (
              <p className="n-card" style={{ width: "100%", textAlign: "center" }}>No skills added yet.</p>
            )}
          </div>
        </section>
      </div>

      <footer id="contact" style={{ padding: "2rem 0 4rem 0", marginTop: "2rem" }}>
        <div className="container">
          <div className="n-card" style={{
            backgroundColor: "var(--surface-color)",
            padding: "4rem 2rem",
            textAlign: "center",
            position: "relative",
            overflow: "hidden"
          }}>
            {/* Decorative background shapes inside footer */}
            <div className="n-shape" style={{ position: "absolute", top: "-20px", left: "-20px", width: "100px", height: "100px", backgroundColor: "white", borderRadius: "50%", zIndex: 0 }}></div>
            <div className="n-shape" style={{ position: "absolute", bottom: "-30px", right: "-30px", width: "150px", height: "150px", backgroundColor: "white", transform: "rotate(15deg)", zIndex: 0 }}></div>

            <div style={{ position: "relative", zIndex: 1 }}>
              <h2 style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "-2px" }}>
                Let's Work Together
              </h2>
              <p style={{ fontSize: "1.2rem", marginBottom: "3rem", fontWeight: "bold", maxWidth: "600px", margin: "0 auto 3rem auto" }}>
                Interested in collaborating? Let's create something extraordinary together!
              </p>

              <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap", marginBottom: "4rem" }}>
                {profile?.linkedin_url && (
                  <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer" className="n-button" style={{ fontSize: "1.2rem", padding: "1rem 2rem", backgroundColor: "#90E0FF" }}>LinkedIn</a>
                )}
                {profile?.github_url && (
                  <a href={profile.github_url} target="_blank" rel="noopener noreferrer" className="n-button" style={{ fontSize: "1.2rem", padding: "1rem 2rem", backgroundColor: "#A390FF" }}>GitHub</a>
                )}
                <a href="https://wa.me/6285338182967" target="_blank" rel="noopener noreferrer" className="n-button" style={{ fontSize: "1.2rem", padding: "1rem 2rem", backgroundColor: "#00E59B", color: "black" }}>WhatsApp</a>
                <a href="https://instagram.com/raajafh" target="_blank" rel="noopener noreferrer" className="n-button" style={{ fontSize: "1.2rem", padding: "1rem 2rem", backgroundColor: "#FF5722", color: "black" }}>Instagram</a>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=muhammadrajafadhil@gmail.com&su=New%20Opportunity" target="_blank" rel="noopener noreferrer" className="n-button" style={{ fontSize: "1.2rem", padding: "1rem 2rem", backgroundColor: "white", color: "black" }}>Send Email</a>
              </div>

              <div style={{ display: "inline-block", backgroundColor: "white", padding: "0.5rem 1rem", border: "3px solid black", fontWeight: "bold", boxShadow: "4px 4px 0 black", transform: "rotate(-1deg)" }}>
                © {new Date().getFullYear()} {profile?.name || "Portfolio"}.
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
