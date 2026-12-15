import React, { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

const skills = [
  { name: "VS Code", type: "Editor", icon: "fas fa-code" },
  { name: "HTML", type: "Markup", icon: "fab fa-html5" },
  { name: "CSS", type: "Styling", icon: "fab fa-css3-alt" },
  { name: "Python", type: "Programming", icon: "fab fa-python" },
  { name: "Tailwind", type: "Framework", icon: "fas fa-wind" },
  { name: "Bootstrap", type: "Framework", icon: "fab fa-bootstrap" },
  { name: "JavaScript", type: "Language", icon: "fab fa-js" },
  { name: "React JS", type: "Library", icon: "fab fa-react" },
];

const works = [
  {
    semester: "Semester 1",
    categories: [
      {
        title: "English Conversation",
        projects: [
          { name: "Introduce Myself", image: "/foto/stell.jpg", link: "https://bit.ly/4gr7ZDd" },
          { name: "Percakapan Arab", image: "/foto/stell.jpg", link: "https://bit.ly/4Bq4Yex" },
          { name: "Kisah Orang Tua", image: "/foto/stell.jpg", link: "https://bit.ly/4tQhEbZ" },
          { name: "Kisah Orang Tua (Part 2)", image: "/foto/stell.jpg", link: "https://bit.ly/4AkK8wg" },
          { name: "My Story", image: "/foto/stell.jpg", link: "https://bit.ly/4Ay1mqL" },
          { name: "Podcast", image: "/foto/stell.jpg", link: "https://bit.ly/4CS99kW" },
          { name: "Our Drama", image: "/foto/stell.jpg", link: "https://bit.ly/4CUkqkB" },
        ],
      },
      {
        title: "Qoidah Samiriyyah",
        projects: [
          { name: "Tasmi' Juz 30", image: "/foto/images.jpeg", link: "#" },
          { name: "Tasmi' Qoidah", image: "/foto/download.jpeg", link: "#" },
          { name: "Manfaat Tahajjud", image: "/foto/download (1).jpeg", link: "#" },
        ],
      },
      {
        title: "Project IT",
        projects: [
          {
            name: "My Library.react.js",
            image: "/foto/ITku.jpg",
            link: "https://mylibrary-theta-taupe.vercel.app/",
          },
        ],
      },
    ],
  },
  {
    semester: "Semester 2",
    categories: [
      {
        title: "Mutun",
        projects: [
          {
            name: "Ringkasan Mutun (Aqidatuna)",
            image: "/images/photo_2026-06-17_10-39-03.jpg",
            link: "https://docs.google.com/document/d/19k5sRZnkflDEqr1AhxQnpago5Gz-e-Xb1R0mE4AdZSs/edit?usp=sharing",
          },
          {
            name: "Ringkasan Mutun (Fathul 'Ali)",
            image: "/images/photo_2026-06-17_10-39-03 (2).jpg",
            link: "https://docs.google.com/document/d/12noRRIWFGjNBn55Y9GitQDzH2uc7qCzpqL6-0HbVyWo/edit?usp=sharing",
          },
          {
            name: "Ringkasan Mutun (Nabiyuna)",
            image: "/images/photo_2026-06-17_10-39-03 (3).jpg",
            link: "https://docs.google.com/document/d/1x4Q43coeusflLXpu11yyH19QJiuUFGck75tadWI-sJw/edit?usp=sharing",
          },
          {
            name: "Tasmi' Nabiyuna (Marhalah 1)",
            image: "/images/photo_2026-06-17_10-39-03 (3).jpg",
            link: "https://youtu.be/DTBt3TMqyXc?si=d4GYnBT7sP5_Rk18",
          },
          {
            name: "Tasmi' Aqidatuna (Marhalah 2)",
            image: "/images/photo_2026-06-17_10-39-03.jpg",
            link: "https://drive.google.com/file/d/1qHLP2vf_VuBo2AQDFRiiGSZhVf8LEv-E/view?usp=sharing",
          },
          {
            name: "Tasmi' Nabiyuna (Marhalah 3)",
            image: "/images/photo_2026-06-17_10-39-03 (3).jpg",
            link: "https://youtu.be/nFsZmCysSeE?si=dljtCes4Memrb21t",
          },
        ],
      },
      {
        title: "Project IT",
        projects: [
          {
            name: "Project SKL",
            image: "/foto/download (2).jpeg",
            link: "https://elmufh1009.pythonanywhere.com/buku/",
          },
        ],
      },
    ],
  },
];

function handleCardPointerMove(e) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width;
  const py = (e.clientY - rect.top) / rect.height;

  el.style.setProperty("--px", `${(px * 100).toFixed(1)}%`);
  el.style.setProperty("--py", `${(py * 100).toFixed(1)}%`);
  el.style.setProperty("--mx", `${((px - 0.5) * 10).toFixed(2)}px`);
  el.style.setProperty("--my", `${((py - 0.5) * 10).toFixed(2)}px`);
  el.style.setProperty("--tilt-x", `${((py - 0.5) * -6).toFixed(2)}deg`);
  el.style.setProperty("--tilt-y", `${((px - 0.5) * 6).toFixed(2)}deg`);
}

function handleCardPointerLeave(e) {
  const el = e.currentTarget;
  el.style.removeProperty("--px");
  el.style.removeProperty("--py");
  el.style.removeProperty("--mx");
  el.style.removeProperty("--my");
  el.style.removeProperty("--tilt-x");
  el.style.removeProperty("--tilt-y");
}

function handleMagneticMove(e) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
  const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
  el.style.setProperty("--mag-x", `${dx.toFixed(2)}px`);
  el.style.setProperty("--mag-y", `${dy.toFixed(2)}px`);
}

function handleMagneticLeave(e) {
  const el = e.currentTarget;
  el.style.setProperty("--mag-x", "0px");
  el.style.setProperty("--mag-y", "0px");
}

// ================= NAVBAR =================

function Navbar({ dark, setDark, scrollProgress, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = ["Home", "About", "Skills", "Works"];

  return (
    <header className="navbar">
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <a className="logo" href="#home">
        <span className="logo-star">✦</span> MF.PORTFOLIO
      </a>

      <nav className={menuOpen ? "nav-links show-menu" : "nav-links"}>
        {links.map((link) => {
          const id = link.toLowerCase();
          const isActive = activeSection === id;
          return (
            <a
              key={link}
              href={`#${id}`}
              className={isActive ? "is-active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          );
        })}
      </nav>

      <div className="nav-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setDark((prev) => !prev)}
          aria-label="Ganti tema"
        >
          <i className={`fas ${dark ? "fa-sun" : "fa-moon"}`} />
        </button>

        <a className="nav-contact" href="#contact">
          Contact me
        </a>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Buka menu"
        >
          <i className={`fas ${menuOpen ? "fa-times" : "fa-bars"}`} />
        </button>
      </div>
    </header>
  );
}

// ================= HERO =================

function Hero() {
  const [heroVars, setHeroVars] = useState({
    spotX: "50%",
    spotY: "50%",
    rx: "0deg",
    ry: "0deg",
    shiftX: "0px",
    shiftY: "0px",
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setHeroVars({
      spotX: `${Math.round(px * 100)}%`,
      spotY: `${Math.round(py * 100)}%`,
      rx: `${((py - 0.5) * -18).toFixed(2)}deg`,
      ry: `${((px - 0.5) * 18).toFixed(2)}deg`,
      shiftX: `${((px - 0.5) * -18).toFixed(1)}px`,
      shiftY: `${((py - 0.5) * -14).toFixed(1)}px`,
    });
  };

  const handleMouseLeave = () => {
    setHeroVars({
      spotX: "50%",
      spotY: "50%",
      rx: "0deg",
      ry: "0deg",
      shiftX: "0px",
      shiftY: "0px",
    });
  };

  return (
    <section
      className="hero"
      id="home"
      style={{
        "--spot-x": heroVars.spotX,
        "--spot-y": heroVars.spotY,
        "--rx": heroVars.rx,
        "--ry": heroVars.ry,
        "--hero-shift-x": heroVars.shiftX,
        "--hero-shift-y": heroVars.shiftY,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="hero-stars" />
      <div className="hero-spotlight" aria-hidden="true" />

      <div className="hero-content stagger-item">
        <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Build ideas.
          <br />
          <span>Create the future.</span>
        </h1>

        <p className="hero-description">
          Halo, saya Muhammad Faqih. Saya seorang beginner developer yang
          sedang mengembangkan kemampuan frontend dan logika pemrograman.
        </p>

        <div className="hero-actions">
          <a
            className="primary-button magnetic-btn tactile-press"
            href="#works"
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
          >
            Lihat karya saya <span>→</span>
          </a>

          <a
            className="text-button magnetic-btn tactile-press"
            href="#about"
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
          >
            Kenali saya
          </a>
        </div>
      </div>

      <div className="hero-visual stagger-item">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />

        <div className="hero-photo">
          <img
            src="/foto/profile-home.png"
            alt="Foto profil Muhammad Faqih"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        <div className="floating-note">
          <span className="status-dot" />
          Always learning, always building
        </div>
      </div>

      <div className="hero-bottom">
        <span>DESIGN · CODE · CREATE</span>
        <a href="#about">SCROLL TO EXPLORE ↓</a>
      </div>
    </section>
  );
}

// ================= WHY SECTION =================

function WhySection() {
  const [activeFocusIndex, setActiveFocusIndex] = useState(0);

  const features = [
    {
      icon: "fas fa-compass",
      title: "Personal growth",
      text: "Terus belajar dan membangun kemampuan melalui proyek nyata.",
    },
    {
      icon: "fas fa-chart-line",
      title: "Creative projects",
      text: "Mengubah ide menjadi tampilan website yang menarik dan interaktif.",
    },
    {
      icon: "fas fa-lightbulb",
      title: "Clear direction",
      text: "Berfokus pada frontend development dan dasar pemrograman.",
    },
  ];

  const focusItems = [
    {
      key: "frontend",
      dotClass: "dot-blue",
      label: "Frontend",
      stack: "HTML · CSS",
      position: "22%",
      note: "Struktur semantik, layout responsif, dan animasi antarmuka.",
    },
    {
      key: "framework",
      dotClass: "dot-purple",
      label: "Framework",
      stack: "Tailwind",
      position: "56%",
      note: "Membangun komponen cepat dan konsisten dengan utility classes.",
    },
    {
      key: "programming",
      dotClass: "dot-cyan",
      label: "Programming",
      stack: "Python",
      position: "88%",
      note: "Melatih logika pemrograman, alur data, dan automasi skrip.",
    },
  ];

  const currentFocus = focusItems[activeFocusIndex];

  return (
    <section className="why-section">
      <div className="section-heading stagger-item">
        <span className="section-kicker">WHY THIS PORTFOLIO</span>
        <h2>
          Learning with <span>purpose.</span>
        </h2>
      </div>

      <div className="feature-grid">
        {features.map((item, idx) => (
          <article
            className="feature-card interactive-card spotlight-card tactile-press stagger-item"
            style={{ "--stagger-delay": `${idx * 90}ms` }}
            key={item.title}
            onMouseMove={handleCardPointerMove}
            onMouseLeave={handleCardPointerLeave}
          >
            <div className="feature-icon">
              <i className={item.icon} />
            </div>

            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>

      <div className="showcase-grid">
        <div
          className="showcase-photo interactive-card spotlight-card tactile-press stagger-item"
          style={{ "--stagger-delay": "120ms" }}
          onMouseMove={handleCardPointerMove}
          onMouseLeave={handleCardPointerLeave}
        >
          <img
            src="/foto/storyku.jpg"
            alt="Workspace dan aktivitas belajar"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />

          <div className="showcase-caption">
            <span>MY JOURNEY</span>
            <strong>Turning curiosity into skills.</strong>
          </div>
        </div>

        <div
          className="progress-card interactive-card spotlight-card stagger-item"
          style={{
            "--point-x": currentFocus.position,
            "--stagger-delay": "210ms",
          }}
          onMouseMove={handleCardPointerMove}
          onMouseLeave={handleCardPointerLeave}
        >
          <span className="section-kicker">MY LEARNING FOCUS</span>
          <h3>Growing step by step</h3>

          <div className="progress-graph">
            <div className="graph-line" />
            <div className="graph-point" />
          </div>

          <p className="focus-caption" key={currentFocus.key}>
            {currentFocus.note}
          </p>

          <div className="progress-list">
            {focusItems.map((item, idx) => {
              const isSelected = idx === activeFocusIndex;
              return (
                <button
                  type="button"
                  key={item.key}
                  className={`focus-row-btn tactile-press ${isSelected ? "is-active" : ""}`}
                  onClick={() => setActiveFocusIndex(idx)}
                >
                  <span>
                    <i className={`dot ${item.dotClass}`} /> {item.label}
                  </span>
                  <b>{item.stack}</b>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ================= ABOUT =================

function About() {
  return (
    <section id="about" className="about section">
      <div className="about-copy stagger-item">
        <span className="section-kicker">GET TO KNOW ME</span>

        <h2>
          A little about <span>myself.</span>
        </h2>

        <p>
          Nama saya Muhammad Faqih. Saya tertarik dengan dunia teknologi dan
          pengembangan website. Saat ini saya mempelajari HTML, CSS, Tailwind,
          dan Python menggunakan Visual Studio Code.
        </p>

        <p>
          Saya masih dalam tahap belajar, tetapi terus berlatih melalui tugas,
          eksperimen, dan proyek kecil untuk meningkatkan kemampuan.
        </p>

        <div className="about-meta">
          <span
            className="magnetic-chip tactile-press"
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
          >
            📍 Indonesia
          </span>
          <span
            className="magnetic-chip tactile-press"
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
          >
            Beginner Developer
          </span>
        </div>
      </div>

      <div
        className="about-panel interactive-card spotlight-card tactile-press stagger-item"
        style={{ "--stagger-delay": "140ms" }}
        onMouseMove={handleCardPointerMove}
        onMouseLeave={handleCardPointerLeave}
      >
        <div className="panel-symbol">✦</div>
        <span>MY PRINCIPLE</span>

        <h3>
          Small steps.
          <br />
          Consistent progress.
        </h3>

        <p>Setiap proyek adalah kesempatan untuk belajar sesuatu yang baru.</p>
      </div>
    </section>
  );
}

// ================= SKILLS =================

function Skills() {
  const [selectedSkill, setSelectedSkill] = useState("HTML");
  const railRef = useRef(null);
  const cardRefs = useRef([]);
  const dragState = useRef({
    isDown: false,
    moved: false,
    startX: 0,
    scrollLeft: 0,
  });

  const activeSkillObj =
    skills.find((item) => item.name === selectedSkill) || skills[0];

  const selectAndCenterSkill = (skillName, index) => {
    setSelectedSkill(skillName);
    const targetCard = cardRefs.current[index];
    if (targetCard && railRef.current) {
      targetCard.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  const scrollRail = (direction) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * 260,
      behavior: "smooth",
    });
  };

  const handlePointerDown = (e) => {
    const el = railRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      moved: false,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragState.current.isDown) return;
    const el = railRef.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    const delta = x - dragState.current.startX;
    if (Math.abs(delta) > 5) {
      dragState.current.moved = true;
    }
    el.scrollLeft = dragState.current.scrollLeft - delta * 1.25;
  };

  const handlePointerUp = () => {
    dragState.current.isDown = false;
    setTimeout(() => {
      dragState.current.moved = false;
    }, 0);
  };

  return (
    <section id="skills" className="skills section">
      <div className="section-heading skills-header-row stagger-item">
        <div>
          <span className="section-kicker">TOOLS & TECHNOLOGIES</span>

          <h2>
            My <span>skills.</span>
          </h2>

          <div className="skill-active-banner" key={activeSkillObj.name}>
            <span>{activeSkillObj.name}</span>
            <small>{activeSkillObj.type}</small>
          </div>
        </div>

        <div className="rail-controls" aria-label="Geser daftar skill">
          <button
            type="button"
            className="rail-btn magnetic-btn tactile-press"
            onClick={() => scrollRail(-1)}
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            aria-label="Geser ke kiri"
          >
            ←
          </button>
          <button
            type="button"
            className="rail-btn magnetic-btn tactile-press"
            onClick={() => scrollRail(1)}
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            aria-label="Geser ke kanan"
          >
            →
          </button>
        </div>
      </div>

      <div
        className="skills-scroll-rail stagger-item"
        style={{ "--stagger-delay": "120ms" }}
        ref={railRef}
        onMouseDown={handlePointerDown}
        onMouseMove={handlePointerMove}
        onMouseUp={handlePointerUp}
        onMouseLeave={handlePointerUp}
      >
        {skills.map((skill, idx) => {
          const isSelected = selectedSkill === skill.name;
          return (
            <article
              ref={(node) => {
                cardRefs.current[idx] = node;
              }}
              className={`skill-card spotlight-card tactile-press ${isSelected ? "is-selected" : ""}`}
              style={{ "--stagger-delay": `${idx * 55}ms` }}
              key={skill.name}
              onMouseMove={handleCardPointerMove}
              onMouseLeave={handleCardPointerLeave}
              onClick={() => {
                if (!dragState.current.moved) {
                  selectAndCenterSkill(skill.name, idx);
                }
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  selectAndCenterSkill(skill.name, idx);
                }
              }}
            >
              <div className="skill-icon">
                <i className={skill.icon} />
              </div>

              <div>
                <h3>{skill.name}</h3>
                <p>{skill.type}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

// ================= WORKS =================

function Works({ onOpenProject }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const categoryTabs = useMemo(() => {
    const unique = new Set(["All"]);
    works.forEach((sem) => {
      sem.categories.forEach((cat) => unique.add(cat.title));
    });
    return Array.from(unique);
  }, []);

  const visibleProjects = useMemo(() => {
    const list = [];
    works.forEach((semester) => {
      semester.categories.forEach((category) => {
        if (activeCategory === "All" || category.title === activeCategory) {
          category.projects.forEach((project) => {
            list.push({
              ...project,
              semester: semester.semester,
              category: category.title,
            });
          });
        }
      });
    });
    return list;
  }, [activeCategory]);

  return (
    <section id="works" className="works section">
      <div className="section-heading stagger-item">
        <span className="section-kicker">MY CREATIVE JOURNEY</span>

        <h2>
          Selected <span>works.</span>
        </h2>

        <p className="section-intro">
          Kumpulan proyek dan tugas yang telah saya kerjakan.
        </p>

        <div
          className="filter-bar"
          role="tablist"
          aria-label="Filter kategori karya"
        >
          {categoryTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`filter-pill tactile-press ${activeCategory === tab ? "active" : ""}`}
              onClick={() => setActiveCategory(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {works.map((semester) => {
        const filteredCategories = semester.categories.filter(
          (category) =>
            activeCategory === "All" || category.title === activeCategory
        );

        if (filteredCategories.length === 0) return null;

        return (
          <div className="semester stagger-item" key={semester.semester}>
            <h3 className="semester-title">{semester.semester}</h3>

            {filteredCategories.map((category) => (
              <div className="work-category" key={category.title}>
                <h4>{category.title}</h4>

                <div className="projects-grid">
                  {category.projects.map((project, idx) => {
                    const enriched = {
                      ...project,
                      semester: semester.semester,
                      category: category.title,
                    };
                    const globalIndex = visibleProjects.findIndex(
                      (item) =>
                        item.semester === enriched.semester &&
                        item.category === enriched.category &&
                        item.name === enriched.name &&
                        item.link === enriched.link
                    );

                    return (
                      <article
                        className="project-card spotlight-card tactile-press stagger-item"
                        style={{ "--stagger-delay": `${(idx % 6) * 65}ms` }}
                        key={`${semester.semester}-${category.title}-${project.name}-${idx}`}
                        onMouseMove={handleCardPointerMove}
                        onMouseLeave={handleCardPointerLeave}
                        onClick={() =>
                          onOpenProject({
                            list: visibleProjects,
                            index: Math.max(0, globalIndex),
                          })
                        }
                      >
                        <img
                          src={project.image}
                          alt={project.name}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.style.opacity = "0";
                          }}
                        />

                        <div className="project-overlay">
                          <h5>{project.name}</h5>

                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                          >
                            View project ↗
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </section>
  );
}

// ================= PROJECT MODAL =================

function ProjectModal({ modalState, onClose, onStep }) {
  const project =
    modalState && modalState.list ? modalState.list[modalState.index] : null;
  const total = modalState && modalState.list ? modalState.list.length : 0;

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && total > 1) onStep(-1);
      if (e.key === "ArrowRight" && total > 1) onStep(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, total, onClose, onStep]);

  if (!project) return null;

  const hasValidLink = project.link && project.link !== "#";

  return (
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
      onClick={onClose}
    >
      <div
        className="project-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn tactile-press"
          onClick={onClose}
          aria-label="Tutup pratinjau"
        >
          ✕
        </button>

        <div className="modal-preview-img">
          <img
            key={project.image}
            src={project.image}
            alt={project.name}
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        <div className="modal-body" key={`${project.name}-${modalState.index}`}>
          <span className="section-kicker">
            {project.semester} · {project.category}
          </span>
          <h3>{project.name}</h3>
          <p>Kumpulan proyek dan tugas yang telah saya kerjakan.</p>

          <div className="modal-actions">
            {hasValidLink ? (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="primary-button tactile-press"
              >
                View project <span>→</span>
              </a>
            ) : (
              <span className="modal-badge-note">Dokumentasi internal</span>
            )}

            {total > 1 && (
              <div className="modal-nav-group">
                <button
                  type="button"
                  className="modal-secondary-btn tactile-press"
                  onClick={() => onStep(-1)}
                  aria-label="Proyek sebelumnya"
                >
                  ←
                </button>
                <span className="modal-counter">
                  {modalState.index + 1} / {total}
                </span>
                <button
                  type="button"
                  className="modal-secondary-btn tactile-press"
                  onClick={() => onStep(1)}
                  aria-label="Proyek berikutnya"
                >
                  →
                </button>
              </div>
            )}

            <button
              type="button"
              className="modal-secondary-btn tactile-press"
              onClick={onClose}
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ================= FOOTER =================

function Footer() {
  const [copiedLabel, setCopiedLabel] = useState("");

  const handleCopy = (label, value) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedLabel(label);
    setTimeout(() => setCopiedLabel(""), 1800);
  };

  return (
    <footer id="contact" className="footer">
      <span className="section-kicker">LET'S CONNECT</span>

      <h2>Have an idea in mind?</h2>

      <p>Terima kasih sudah mengunjungi portfolio saya.</p>

      <div className="footer-links">
        <a
          className="tactile-press"
          href="https://www.instagram.com/"
          target="_blank"
          rel="noreferrer"
          onClick={() => handleCopy("Instagram", "https://www.instagram.com/")}
        >
          <i className="fab fa-instagram" /> Instagram
        </a>

        <a
          className="tactile-press"
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          onClick={() => handleCopy("GitHub", "https://github.com/")}
        >
          <i className="fab fa-github" /> GitHub
        </a>

        <a
          className="tactile-press"
          href="https://web.whatsapp.com/"
          target="_blank"
          rel="noreferrer"
          onClick={() => handleCopy("WhatsApp", "https://web.whatsapp.com/")}
        >
          <i className="fab fa-whatsapp" /> WhatsApp
        </a>
      </div>

      {copiedLabel && (
        <div className="copy-toast" role="status">
          {copiedLabel} link copied
        </div>
      )}

      <small>
        © {new Date().getFullYear()} Muhammad Faqih · Built with React
      </small>
    </footer>
  );
}

// ================= MAIN APP =================

export default function App() {
  const [dark, setDark] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);
  const [modalState, setModalState] = useState(null);
  const [activeSection, setActiveSection] = useState("home");
  const mainRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (mainRef.current) {
        mainRef.current.style.setProperty("--scroll-y", `${scrollY}px`);
      }

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        setShowBackTop(false);
        return;
      }
      const progress = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
      setScrollProgress(progress);
      setShowBackTop(scrollY > 420);

      const sectionIds = ["home", "about", "skills", "works"];
      const currentPos = scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= currentPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );

    const targets = document.querySelectorAll(".stagger-item");
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("is-inview");
      }
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleStepProject = (delta) => {
    setModalState((prev) => {
      if (!prev || !prev.list || prev.list.length === 0) return prev;
      const nextIndex =
        (prev.index + delta + prev.list.length) % prev.list.length;
      return { ...prev, index: nextIndex };
    });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={dark ? "app dark" : "app light"}>
      <Navbar
        dark={dark}
        setDark={setDark}
        scrollProgress={scrollProgress}
        activeSection={activeSection}
      />

      <main ref={mainRef} className="body-motion-stage">
        <Hero />
        <WhySection />
        <About />
        <Skills />
        <Works onOpenProject={setModalState} />
      </main>

      <Footer />

      <ProjectModal
        modalState={modalState}
        onClose={() => setModalState(null)}
        onStep={handleStepProject}
      />

      {showBackTop && (
        <button
          type="button"
          className="back-to-top magnetic-btn tactile-press"
          onClick={scrollToTop}
          onMouseMove={handleMagneticMove}
          onMouseLeave={handleMagneticLeave}
          aria-label="Kembali ke atas"
          title="Kembali ke atas"
        >
          ↑
        </button>
      )}
    </div>
  );
}