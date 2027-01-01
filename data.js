/* ==========================================================================
   Bilingual site data (EN / PT) for Camila Kleinschmitt Krause
   Edit entries here to update research, projects, playground items, or CV.
   ========================================================================== */

window.SITE_DATA = {
  profile: {
    name: "Camila Kleinschmitt Krause",
    github: "https://github.com/camilakkrause",
    githubRepos: "https://github.com/camilakkrause?tab=repositories",
    orcid: "https://orcid.org/0000-0003-3952-6117",
    lattes: "http://lattes.cnpq.br/4891315567806456",
    links: [
      { label: "GitHub", url: "https://github.com/camilakkrause" },
      { label: "ORCID", url: "https://orcid.org/0000-0003-3952-6117" },
      { label: "Lattes", url: "http://lattes.cnpq.br/4891315567806456" }
    ]
  },

  en: {
    metaTitle: "Camila Kleinschmitt Krause — Physics & Photonics",
    footerLoc: "São Carlos, Brazil",
    nav: [
      { id: "home", label: "Home" },
      { id: "research", label: "Research" },
      { id: "projects", label: "Projects" },
      { id: "playground", label: "Playground" },
      { id: "cv", label: "CV" }
    ],

    home: {
      bio1: "I am a Physics B.Sc. researcher at the São Carlos Institute of Physics, University of São Paulo (IFSC–USP), working with the Photonics Group on experimental and nonlinear optics, ultrafast spectroscopy, molecular photophysics, and lab automation.",
      bio2: "Alongside preparing my upcoming M.Sc. research, I enjoy developing scientific tools, simulations, and computational projects in Python.",
      highlightsTitle: "Selected Highlights",
      highlights: [
        {
          category: "Research",
          year: "2026",
          title: "Molecular probes for solvent thermal expansion",
          description: "Undergraduate thesis developing a passive UV–Vis spectroscopic method to measure liquid thermal expansion using perylene.",
          footer: "UV–Vis · Thermo-optics",
          targetTab: "research"
        },
        {
          category: "Research",
          year: "2023–2025",
          title: "Real-time element detection with fs-LIBS",
          description: "Automated femtosecond LIBS setup with a Python/NI-DAQmx interface, NIST-based identification, and lock-in detection.",
          footer: "fs-LIBS · Python",
          targetTab: "research"
        },
        {
          category: "GitHub",
          year: "Python",
          title: "Physics Sandbox",
          description: "Minimal Newtonian particle–spring engine where precession, nutation, and the Dzhanibekov effect emerge naturally.",
          footer: "NumPy · VPython",
          targetTab: "projects"
        }
      ]
    },

    research: {
      title: "Research &amp; <em>Events</em>",
      subtitle: "Experimental optics, molecular spectroscopy, laser-induced plasma instrumentation, and the conferences where this work was shared.",
      projectsTitle: "Research Projects",
      advisorLabel: "Advisor",
      projects: [
        {
          status: "Upcoming",
          upcoming: true,
          period: "Upcoming · 2027",
          title: "Ultrafast Excited-State Dynamics &amp; Multiphoton Absorption in Benzazole Derivatives",
          meta: "M.Sc. Research · Photonics Group (IFSC–USP) · Collaboration: ICPEES (CNRS / University of Strasbourg) · Advisor: Prof. Dr. Leonardo De Boni",
          description: "Investigating ultrafast excited-state dynamics (ESIPT/ICT) and multiphoton absorption in structurally modulated benzazole derivatives using nonlinear and time-resolved spectroscopy.",
          tags: ["ESIPT / ICT", "Multiphoton Absorption", "Pump–Probe", "Z-Scan"]
        },
        {
          status: "B.Sc. Thesis (TCC)",
          upcoming: false,
          period: "2026",
          title: "Molecular Probes for the Characterization of Solvent Thermal Expansion",
          meta: "Undergraduate Thesis · IFSC–USP · Advisor: Prof. Dr. Leonardo De Boni",
          description: "Developed a passive UV–Vis spectroscopic method to determine the volumetric thermal expansion coefficient (α) of organic liquids using perylene as a rigid molecular probe. Achieved 0.7%–2.3% agreement with literature across hexane, cyclohexane, toluene, and THF under constant oscillator strength, and evaluated Lorentz and Onsager spherical-cavity local-field correction models.",
          tags: ["UV–Vis Spectroscopy", "Perylene", "Thermo-optics", "Local-field Models"]
        },
        {
          status: "FAPESP IC · Proc. 25/17543-4",
          upcoming: false,
          period: "2025 — 2026",
          title: "Spectroscopic, Thermo-Optic &amp; Nonlinear Optical Study of Azoaromatic Compounds",
          meta: "Photonics Group (IFSC–USP) · Collaboration: CEISAM (University of Nantes) · Advisor: Prof. Dr. Leonardo De Boni",
          description: "Characterized a family of three phenylazothiazole (PAT) push–pull compounds with varying electron-withdrawing groups. Measured molar absorptivity spectra, intramolecular charge transfer (ICT), temperature-dependent oscillator strength and optical thermometry potential, alongside femtosecond Z-Scan two-photon absorption measurements.",
          tags: ["Azoaromatics", "Z-Scan (2PA)", "Thermo-optics", "ICT"]
        },
        {
          status: "FAPESP IC · Proc. 24/13934-6 &amp; PIBIC CNPq",
          upcoming: false,
          period: "2023 — 2025",
          title: "Automation &amp; Real-Time Element Detection via Femtosecond LIBS",
          meta: "Photonics Group (IFSC–USP) · Advisor: Prof. Dr. Leonardo De Boni",
          description: "Automated and expanded the Photonics Group's femtosecond LIBS system. Built a Python GUI (CustomTkinter + NI-DAQmx) controlling 3-axis stepper-motor scanning and spectrometer acquisition; implemented real-time qualitative element identification using NIST spectral lines, Gaussian-kernel smoothing, and Pearson correlation (validated on brass, bronze, Fe, and Pb); integrated a monochromator with photodetector and lock-in amplification for low-amplitude signals.",
          tags: ["fs-LIBS", "Python / NI-DAQmx", "Lock-in Detection", "Instrumentation"]
        }
      ],
      conferencesTitle: "Conferences &amp; Presentations",
      conferences: [
        {
          year: "2026",
          title: "Optics Exchange 2026",
          detail: "Analysis of photophysical and electronic transition parameters of perylene and azo compounds via temperature-dependent spectroscopy",
          type: "Poster"
        },
        {
          year: "2026",
          title: "34º SIICUSP (USP)",
          detail: "Parâmetros fotofísicos moleculares e a sua termodinâmica: determinando a expansão volumétrica",
          type: "Presentation"
        },
        {
          year: "2026",
          title: "XV SIFSC (IFSC–USP)",
          detail: "Parâmetros fotofísicos moleculares e a sua termodinâmica: determinando a expansão volumétrica",
          type: "Presentation"
        },
        {
          year: "2024",
          title: "32nd Annual Laser Physics Workshop",
          detail: "Real-Time Element Detection with Femtosecond Laser Induced Breakdown Spectroscopy",
          type: "Poster"
        },
        {
          year: "2024",
          title: "32º SIICUSP (USP)",
          detail: "Espectroscopia de Plasma Induzido por Laser (LIBS) no regime de femtossegundos",
          type: "Presentation"
        },
        {
          year: "2024",
          title: "I International Symposium for Undergraduate Students in Photonics (ISUSP)",
          detail: "Element identification with femtosecond Laser Induced Breakdown Spectroscopy",
          type: "Poster"
        }
      ],
      preUni: {
        title: "Pre-University Foundations (2018–2022)",
        subtitle: "Separately grouped earlier scientific projects, science fairs, and outreach activities conducted prior to starting university at USP.",
        cards: [
          {
            meta: "Publication · 2021",
            title: "Zeer Pot Evaporative Cooling Project",
            text: "Diagnostic analysis of low-cost evaporative refrigeration systems and their thermodynamics. Published as <em>Análise Diagnóstica do Sistema Zeer Pot para o Aprimoramento da Eficácia de Evaporação</em> (Krause, C. K. &amp; Martins, W. S.) in <em>Scientia Prima</em>, v. 7, p. 90, 2021. Awarded 3rd Place in Exact Sciences at both FEBIC and FETECMS (2020)."
          },
          {
            meta: "UFMS · 2019 — 2022 · CNPq Junior IC",
            title: "Grupo Minerva",
            text: "Junior scientific research, science communication, and event organization group linked to UFMS. Worked on research projects, media production, and logistics, co-organizing outreach initiatives including <em>Cunhantaí: Meninas na Ciência e Tecnologia</em> (2021) and <em>IV &amp; V Expedição Científica ao Pantanal</em> (2020–2021)."
          },
          {
            meta: "2018 — 2020",
            title: "Science Fairs &amp; Exhibitions",
            text: "Presented applied physics and sustainability projects at national and regional fairs including <strong>FEBIC</strong> (3rd Place Exact Sciences &amp; FEICTIN credential, 2020; 2019), <strong>FETECMS</strong> (3rd Place Exact Sciences, 2020; 2018–2019), <strong>FBJC</strong> &amp; <strong>FECINTEC</strong> (finalist), <strong>71ª SBPC</strong> (2019), <strong>16ª SNCT</strong> (2019), <strong>MOCC</strong> (4th Place 2018; monitor 2019), and <strong>MCTEA/MOCINN</strong> (2nd Place Engineering, 2018). Also served as a science fair evaluator at <strong>FECIT-REME</strong> (2019).",
            full: true
          }
        ]
      }
    },

    projects: {
      title: "GitHub <em>Projects</em>",
      subtitle: "Repositories in physics simulation, computational astronomy, combinatorial game solving, and more.",
      viewRepo: "View on GitHub ↗",
      allReposLink: "All repositories ↗",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      items: [
        {
          name: "Physics Sandbox",
          url: "https://github.com/camilakkrause/physics_sandbox",
          summary: "A minimal, extensible Python engine that simulates classical mechanics strictly from Newton's laws on point masses and springs—letting precession, nutation, wave propagation, and the intermediate-axis (Dzhanibekov) effect emerge naturally without explicit rigid-body equations.",
          highlights: [
            "Pure Newtonian point-mass &amp; spring core",
            "Custom force fields via Python functions",
            "Headless mode for batch runs &amp; energy tracking",
            "Real-time 3D VPython viewer &amp; example demos"
          ],
          tags: ["Python", "NumPy", "VPython", "Classical Mechanics"]
        },
        {
          name: "Fourier Ephemeris",
          url: "https://github.com/camilakkrause/fourierEphem",
          summary: "A compact Sun and Moon ephemeris built from a Fourier sum-of-sines and least-squares fit to NASA SSC GSE data (1959–2040). Simple enough to run anywhere, yet accurate enough to predict and animate solar eclipses across centuries.",
          install: "pip install fourier-ephem",
          highlights: [
            "20 / 8 / 9 Fourier terms for lunar lon, lat &amp; distance",
            "Observer alt/az with simple atmospheric correction",
            "Eclipse search &amp; animation helper scripts",
            "RMS fit residuals: 40″ lat, 51″ lon, 165 km dist"
          ],
          tags: ["Python", "PyPI", "Fourier Analysis", "Astronomy"]
        },
        {
          name: "Minesweeper Probability Calculator",
          url: "https://github.com/camilakkrause/Minesweeper-probability-calculator",
          summary: "A PyGame Minesweeper implementation equipped with an exact constraint-solving mine probability engine that combines logical deduction with parametric linear algebra in SymPy.",
          highlights: [
            "Deterministic &amp; set-based deduction passes",
            "Border cells modeled as a SymPy linear system",
            "Splits independent parameter groups for speed",
            "Exact probabilities for border &amp; interior tiles"
          ],
          tags: ["Python", "PyGame", "SymPy", "Linear Algebra"]
        }
      ],
      ctaTitle: "See more on GitHub",
      ctaText: "Browse additional scripts, lab utilities, and works in progress at github.com/camilakkrause.",
      ctaBtn: "Visit GitHub ↗"
    },

    playground: {
      title: "Ideas &amp; <em>Playground</em>",
      subtitle: "A collection of interactive explanations, visual intuition games, and small browser utilities — adaptations of personal Python projects to HTML with the help of AI.",
      fredPopup: "This is Fred, our spherical cow mascot.",
      fredAria: "Mysterious white circle",
      filters: [
        { id: "all", label: "All" },
        { id: "explanations", label: "Explanations" },
        { id: "tools", label: "Tools" },
        { id: "interactive", label: "Interactive & Intuition" }
      ],
      catLabels: {
        explanations: "Explanation",
        tools: "Tool",
        interactive: "Interactive"
      },
      items: [
        {
          emoji: "⚡",
          title: "Pump-Probe Spectroscopy",
          url: "transient_absorption/",
          category: "explanations",
          lang: "PT-BR",
          description: "Interactive explanation for pump-probe transient absorption spectroscopy."
        },
        {
          emoji: "🌡️",
          title: "Global Temperature",
          url: "global_temperature/",
          category: "explanations",
          description: "Interactive 485-million-year reconstruction of Earth's global mean surface temperature and atmospheric CO₂, contrasting paleoclimate shifts with the speed of modern warming."
        },
        {
          emoji: "📈",
          title: "Graph Reverse Engineer",
          url: "graphreverse/",
          category: "tools",
          description: "Reverse-engineer graphs from images by calibrating linear, log10, or tilted axes, auto-tracing curves, and exporting the underlying data."
        },
        {
          emoji: "🌙",
          title: "Lunar Calendar",
          url: "lunarCalendar/",
          category: "interactive",
          description: "A custom 17-month calendar synced to the Moon's cycle, showing today's date in that system."
        },
        {
          emoji: "🎛️",
          title: "Derivative Control",
          url: "derivativecontrol/",
          category: "interactive",
          description: "Steer a ball by its position, velocity, acceleration, or jerk and feel the difference."
        },
        {
          emoji: "📐",
          title: "Angle Intuition Tester",
          url: "angle_intuition/",
          category: "interactive",
          description: "Train your eye by estimating angles and track your error over time."
        },
        {
          emoji: "📏",
          title: "Guess the Length",
          url: "guess_length/",
          category: "interactive",
          description: "Estimate the physical length of segments in centimeters and track your accuracy over time."
        },
        {
          emoji: "🎨",
          title: "Guess the RGB",
          url: "guessRGB/",
          category: "interactive",
          description: "Look at a color and try to guess its R, G, and B values."
        },
        {
          emoji: "🌈",
          title: "Guess the Wavelength",
          url: "guess_wavelength/",
          category: "interactive",
          description: "Estimate the wavelength of laser light in nanometers and track your perceptual calibration across the visible spectrum."
        },
        {
          emoji: "🔢",
          title: "Vibe Counting",
          url: "vibecount/",
          category: "interactive",
          description: "Guess how many circles are on screen without counting them one by one."
        },
        {
          emoji: "⚖️",
          title: "Find the Barycenter",
          url: "barycenter/",
          category: "interactive",
          description: "Find the center of mass of a set of bodies."
        },
        {
          emoji: "⭕",
          title: "Circle Aberrations",
          url: "circle/",
          category: "interactive",
          description: "Draw a circle freehand and quantify its deviations using optical-style harmonic aberrations."
        },
        {
          emoji: "🗺️",
          title: "DDDs do Brasil",
          url: "ddds/",
          category: "interactive",
          lang: "PT-BR",
          description: "Interactive map quiz for learning Brazilian area codes (DDDs)."
        }
      ]
    },

    cv: {
      affil: "B.Sc. in Physics (IFSC–USP) · Photonics Group · São Carlos, Brazil",
      langs: "Portuguese — Native · English — Fluent",
      educationTitle: "Education",
      education: [
        {
          year: "2027 — 2029",
          title: "M.Sc. in Physics (Upcoming)",
          desc: "Instituto de Física de São Carlos, University of São Paulo (IFSC–USP). Photonics Group · Advisor: Prof. Dr. Leonardo De Boni.",
          tag: "Upcoming"
        },
        {
          year: "2023 — 2027",
          title: "B.Sc. in Physics — Theoretical &amp; Experimental",
          desc: "Instituto de Física de São Carlos, University of São Paulo (IFSC–USP). Expected completion: January 2027.",
          tag: "IFSC–USP"
        }
      ],
      experienceTitle: "Research Experience &amp; Fellowships",
      experience: [
        {
          year: "2025 — 2026",
          title: "FAPESP Undergraduate Research Fellow (Proc. 25/17543-4)",
          desc: "Spectroscopic, thermo-optic, and Z-Scan nonlinear optical characterization of azoaromatic compounds (PATs) in solution. Collaboration with CEISAM / University of Nantes. Advisor: Prof. Dr. Leonardo De Boni.",
          tag: "FAPESP"
        },
        {
          year: "2024 — 2025",
          title: "FAPESP Undergraduate Research Fellow (Proc. 24/13934-6)",
          desc: "Automation of femtosecond LIBS setup with Python/NI-DAQmx GUI, real-time NIST element identification algorithm, and lock-in monochromator integration. Advisor: Prof. Dr. Leonardo De Boni.",
          tag: "FAPESP"
        },
        {
          year: "2023 — 2024",
          title: "PIBIC CNPq Undergraduate Research Fellow",
          desc: "Femtosecond Laser-Induced Breakdown Spectroscopy (fs-LIBS) experimental setup and initial spectral characterization. Advisor: Prof. Dr. Leonardo De Boni.",
          tag: "CNPq"
        }
      ],
      publicationsTitle: "Theses &amp; Publications",
      publications: [
        {
          year: "2026",
          title: "Molecular probes for the characterization of solvent thermal expansion",
          desc: "Krause, C. K.; De Boni, L. (Advisor). Undergraduate Thesis (B.Sc. in Physics) — Instituto de Física de São Carlos, University of São Paulo.",
          tag: "B.Sc. Thesis"
        },
        {
          year: "2021",
          title: "Análise Diagnóstica do Sistema Zeer Pot para o Aprimoramento da Eficácia de Evaporação",
          desc: "Krause, C. K.; Martins, W. S. <em>Scientia Prima</em>, v. 7, p. 90, 2021. (Pre-university research publication.)",
          tag: "Journal"
        }
      ],
      presentationsTitle: "Conference Presentations &amp; Symposia",
      skillsTitle: "Technical &amp; Experimental Skills",
      skills: [
        {
          title: "Experimental Optics &amp; Spectroscopy",
          items: [
            "Femtosecond pulsed lasers",
            "UV–Vis temperature-dependent spectroscopy",
            "Z-Scan (nonlinear absorption)",
            "fs-LIBS",
            "Monochromator &amp; lock-in detection",
            "Optical alignment &amp; instrumentation"
          ]
        },
        {
          title: "Software &amp; Computing",
          items: [
            "Python",
            "NumPy &amp; SciPy",
            "SymPy",
            "Matplotlib",
            "CustomTkinter",
            "VPython",
            "NI-DAQmx",
            "PyGame",
            "LaTeX"
          ]
        }
      ],
      outreachTitle: "Complementary Training &amp; Outreach",
      outreach: [
        { year: "2026", text: "<strong>Advanced Optical Spectroscopy: Theory and Practice</strong> — Summer course (40h, IFSC–USP)." },
        { year: "2024", text: "<strong>Short courses</strong> — Pulsed Laser Applications (I ISUSP); Mathematical Physics &amp; Introduction to Quantum Computing with Qiskit (14ª SIFSC, IFSC–USP)." },
        { year: "2024 — 2026", text: "<strong>USP Winter Clothing Drive (Campanha USP do Agasalho)</strong> — Community outreach and logistics volunteer (EESC &amp; ICMC editions)." }
      ],
      preUni: {
        title: "Pre-University Foundations (2018–2022)",
        subtitle: "High school education, early scientific initiation, outreach, science fairs, and academic olympiads prior to entering IFSC–USP.",
        highSchoolTitle: "Education",
        highSchoolText: "<strong>Colégio Novaescola</strong> — High School, Campo Grande, MS (2019–2021).",
        commTitle: "Research, Communication &amp; Leadership",
        commItems: [
          "<strong>Grupo Minerva (UFMS, 2019–2022):</strong> Junior research (CNPq Junior Scientific Initiation fellowship, X FETECMS, 2020–2021), science communication, media production, and event logistics. Co-organized <em>Cunhantaí: Meninas na Ciência e Tecnologia</em> (2021), <em>IV &amp; V Expedição Científica ao Pantanal</em> (2020–2021), and <em>1º Encontro de Iniciação Científica Júnior e Clubes de Ciências</em> (2019).",
          "<strong>Zeer Pot Project (2020–2021):</strong> Diagnostic study of low-cost evaporative refrigeration thermodynamics; led to the 2021 publication in <em>Scientia Prima</em>.",
          "<strong>Interact Club de Campo Grande Universidade (Rotary International, 2019–2022):</strong> Vice-Presidency &amp; Projects Committee — social projects, volunteering, public speaking, and leadership."
        ],
        fairsTitle: "Science Fairs",
        fairsItems: [
          "<strong>FEBIC (2020):</strong> 3rd Place in Exact Sciences · FEICTIN International Fair credential (also participated in 2019).",
          "<strong>FETECMS (2020):</strong> 3rd Place in Exact Sciences (also 2018–2019).",
          "<strong>FBJC &amp; FECINTEC:</strong> Finalist in national and regional science fairs.",
          "<strong>FECIT-REME (2019):</strong> Science fair evaluator.",
          "<strong>71ª Reunião Anual da SBPC &amp; 16ª SNCT (2019):</strong> Exhibited research projects.",
          "<strong>MOCC (2018–2019):</strong> 4th Place &amp; FEBIC credential (2018); event monitor &amp; coordination support (2019).",
          "<strong>MCTEA / MOCINN (2018):</strong> 2nd Place — Middle School Engineering."
        ],
        olympiadsTitle: "Scientific &amp; Math Olympiads",
        olympiadsIntlTitle: "International",
        olympiadsIntl: [
          "<strong>IAAC</strong> (Astronomy &amp; Astrophysics): Gold Honour (2021), Silver Honour (2020).",
          "<strong>IYMC</strong> (Mathematics): Gold Honour (2020)."
        ],
        olympiadsNatTitle: "National &amp; State",
        olympiadsNat: [
          "<strong>ONC</strong> (National Science): 2× Gold (2019, 2021), 1× Silver (2020).",
          "<strong>OBA</strong> (Astronomy &amp; Astronautics): 3× Gold (2018, 2020, 2021).",
          "<strong>OBMEP</strong> (Mathematics): 1st Place State Honorable Mention (2022).",
          "<strong>OBQ</strong> (Chemistry): Honorable Mention (2021).",
          "<strong>Canguru de Matemática Brasil:</strong> Bronze (2021); Hon. Mention (2018, 2020)."
        ]
      }
    }
  },

  pt: {
    metaTitle: "Camila Kleinschmitt Krause — Física & Fotônica",
    footerLoc: "São Carlos, Brasil",
    nav: [
      { id: "home", label: "Início" },
      { id: "research", label: "Pesquisa" },
      { id: "projects", label: "Projetos" },
      { id: "playground", label: "Playground" },
      { id: "cv", label: "Currículo" }
    ],

    home: {
      bio1: "Sou pesquisadora graduanda em Física pelo Instituto de Física de São Carlos da Universidade de São Paulo (IFSC–USP), atuando no Grupo de Fotônica com óptica experimental e não linear, espectroscopia ultrarrápida, fotofísica molecular e automação de laboratório.",
      bio2: "Enquanto preparo meu futuro mestrado, gosto de desenvolver ferramentas científicas, simulações e projetos computacionais em Python.",
      highlightsTitle: "Destaques",
      highlights: [
        {
          category: "Pesquisa",
          year: "2026",
          title: "Sondas moleculares para expansão térmica de solventes",
          description: "TCC desenvolvendo um método espectroscópico UV–Vis passivo para medir a expansão térmica de líquidos usando perileno.",
          footer: "UV–Vis · Termo-óptica",
          targetTab: "research"
        },
        {
          category: "Pesquisa",
          year: "2023–2025",
          title: "Detecção de elementos em tempo real por fs-LIBS",
          description: "Sistema fs-LIBS automatizado com interface Python/NI-DAQmx, identificação baseada no NIST e detecção lock-in.",
          footer: "fs-LIBS · Python",
          targetTab: "research"
        },
        {
          category: "GitHub",
          year: "Python",
          title: "Physics Sandbox",
          description: "Motor newtoniano minimalista de partículas e molas onde precessão, nutação e o efeito Dzhanibekov emergem naturalmente.",
          footer: "NumPy · VPython",
          targetTab: "projects"
        }
      ]
    },

    research: {
      title: "Pesquisa &amp; <em>Eventos</em>",
      subtitle: "Óptica experimental, espectroscopia molecular, instrumentação para plasma induzido por laser e os eventos onde esses resultados foram apresentados.",
      projectsTitle: "Projetos de Pesquisa",
      advisorLabel: "Orientação",
      projects: [
        {
          status: "Futuro",
          upcoming: true,
          period: "Início previsto · 2027",
          title: "Dinâmica Ultrarrápida de Estados Excitados e Absorção Multifotônica em Derivados de Benzazóis",
          meta: "Mestrado (futuro) · Grupo de Fotônica (IFSC–USP) · Colaboração: ICPEES (CNRS / Universidade de Estrasburgo) · Orientador: Prof. Dr. Leonardo De Boni",
          description: "Investigação da dinâmica ultrarrápida de estados excitados (ESIPT/ICT) e da absorção multifotônica em derivados de benzazol com modulação estrutural via espectroscopia não linear e resolvida no tempo.",
          tags: ["ESIPT / ICT", "Absorção Multifotônica", "Pump–Probe", "Varredura-Z"]
        },
        {
          status: "TCC · Bacharelado",
          upcoming: false,
          period: "2026",
          title: "Sondas Moleculares para a Caracterização da Expansão Térmica de Solventes",
          meta: "Trabalho de Conclusão de Curso · IFSC–USP · Orientador: Prof. Dr. Leonardo De Boni",
          description: "Desenvolvimento de um método espectroscópico UV–Vis passivo para determinar o coeficiente de expansão térmica volumétrica (α) de líquidos orgânicos usando perileno como sonda molecular rígida. Obteve concordância de 0,7%–2,3% frente à literatura em hexano, ciclo-hexano, tolueno e THF sob força de oscilador constante, além de comparar os modelos de campo local de Lorentz e Onsager.",
          tags: ["Espectroscopia UV–Vis", "Perileno", "Termo-óptica", "Campo Local"]
        },
        {
          status: "IC FAPESP · Proc. 25/17543-4",
          upcoming: false,
          period: "2025 — 2026",
          title: "Estudo Espectroscópico, Termo-Óptico e Óptico Não Linear de Compostos Azoaromáticos",
          meta: "Grupo de Fotônica (IFSC–USP) · Colaboração: CEISAM (Universidade de Nantes) · Orientador: Prof. Dr. Leonardo De Boni",
          description: "Caracterização de uma família de três fenilazotiazóis (PATs) com diferentes grupos aceitadores de elétrons. Medição de espectros de absortividade molar, transferência intramolecular de carga (ICT), dependência térmica da força de oscilador e potencial em termometria óptica, além de absorção de dois fótons via varredura-Z em femtossegundos.",
          tags: ["Azoaromáticos", "Varredura-Z (2PA)", "Termo-óptica", "ICT"]
        },
        {
          status: "IC FAPESP · Proc. 24/13934-6 &amp; PIBIC CNPq",
          upcoming: false,
          period: "2023 — 2025",
          title: "Automatização e Detecção de Elementos em Tempo Real por LIBS de Femtossegundos",
          meta: "Grupo de Fotônica (IFSC–USP) · Orientador: Prof. Dr. Leonardo De Boni",
          description: "Automatização e ampliação do sistema fs-LIBS do Grupo de Fotônica. Desenvolvimento de interface gráfica em Python (CustomTkinter + NI-DAQmx) para controle dos motores de passo em 3 eixos e aquisição espectral; algoritmo de identificação qualitativa de elementos em tempo real usando dados do NIST, suavização gaussiana e correlação de Pearson (validado em latão, bronze, Fe e Pb); integração de monocromador com fotodetector e amplificador lock-in.",
          tags: ["fs-LIBS", "Python / NI-DAQmx", "Detecção Lock-in", "Instrumentação"]
        }
      ],
      conferencesTitle: "Congressos &amp; Apresentações",
      conferences: [
        {
          year: "2026",
          title: "Optics Exchange 2026",
          detail: "Analysis of photophysical and electronic transition parameters of perylene and azo compounds via temperature-dependent spectroscopy",
          type: "Pôster"
        },
        {
          year: "2026",
          title: "34º SIICUSP (USP)",
          detail: "Parâmetros fotofísicos moleculares e a sua termodinâmica: determinando a expansão volumétrica",
          type: "Apresentação"
        },
        {
          year: "2026",
          title: "XV SIFSC (IFSC–USP)",
          detail: "Parâmetros fotofísicos moleculares e a sua termodinâmica: determinando a expansão volumétrica",
          type: "Apresentação"
        },
        {
          year: "2024",
          title: "32nd Annual Laser Physics Workshop",
          detail: "Real-Time Element Detection with Femtosecond Laser Induced Breakdown Spectroscopy",
          type: "Pôster"
        },
        {
          year: "2024",
          title: "32º SIICUSP (USP)",
          detail: "Espectroscopia de Plasma Induzido por Laser (LIBS) no regime de femtossegundos",
          type: "Apresentação"
        },
        {
          year: "2024",
          title: "I International Symposium for Undergraduate Students in Photonics (ISUSP)",
          detail: "Element identification with femtosecond Laser Induced Breakdown Spectroscopy",
          type: "Pôster"
        }
      ],
      preUni: {
        title: "Formação Pré-Universitária (2018–2022)",
        subtitle: "Projetos científicos, feiras de ciências e atividades de divulgação realizados antes do ingresso na graduação na USP, mantidos visualmente separados do período universitário.",
        cards: [
          {
            meta: "Publicação · 2021",
            title: "Projeto Zeer Pot de Refrigeração Evaporativa",
            text: "Análise diagnóstica de sistemas de refrigeração evaporativa de baixo custo e sua termodinâmica. Publicado como <em>Análise Diagnóstica do Sistema Zeer Pot para o Aprimoramento da Eficácia de Evaporação</em> (Krause, C. K. &amp; Martins, W. S.) na revista <em>Scientia Prima</em>, v. 7, p. 90, 2021. Premiado com 3º Lugar em Ciências Exatas na FEBIC e na FETECMS (2020)."
          },
          {
            meta: "UFMS · 2019 — 2022 · IC Júnior CNPq",
            title: "Grupo Minerva",
            text: "Grupo de iniciação científica júnior, divulgação científica e organização de eventos vinculado à UFMS. Atuação em pesquisa, comunicação e logística, co-organizando iniciativas como <em>Cunhantaí: Meninas na Ciência e Tecnologia</em> (2021) e <em>IV e V Expedição Científica ao Pantanal</em> (2020–2021)."
          },
          {
            meta: "2018 — 2020",
            title: "Feiras &amp; Mostras Científicas",
            text: "Apresentação de projetos de física aplicada e sustentabilidade em feiras nacionais e regionais, incluindo <strong>FEBIC</strong> (3º Lugar em Ciências Exatas e credencial FEICTIN, 2020; 2019), <strong>FETECMS</strong> (3º Lugar em Ciências Exatas, 2020; 2018–2019), <strong>FBJC</strong> e <strong>FECINTEC</strong> (finalista), <strong>71ª SBPC</strong> (2019), <strong>16ª SNCT</strong> (2019), <strong>MOCC</strong> (4º Lugar em 2018; monitoria em 2019) e <strong>MCTEA/MOCINN</strong> (2º Lugar em Engenharia, 2018). Também atuou como avaliadora na <strong>FECIT-REME</strong> (2019).",
            full: true
          }
        ]
      }
    },

    projects: {
      title: "Projetos no <em>GitHub</em>",
      subtitle: "Repositórios em simulação de física, astronomia computacional, resolução combinatória e mais.",
      viewRepo: "Ver no GitHub ↗",
      allReposLink: "Todos os repositórios ↗",
      copyLabel: "Copiar",
      copiedLabel: "Copiado",
      items: [
        {
          name: "Physics Sandbox",
          url: "https://github.com/camilakkrause/physics_sandbox",
          summary: "Motor Python minimalista e extensível que simula mecânica clássica apenas a partir das leis de Newton em massas pontuais e molas — deixando precessão, nutação, propagação de ondas e o efeito Dzhanibekov emergirem naturalmente sem equações de corpo rígido.",
          highlights: [
            "Núcleo newtoniano puro de partículas e molas",
            "Campos de força customizáveis via Python",
            "Modo headless para lotes e análise de energia",
            "Visualizador 3D em VPython e demos prontas"
          ],
          tags: ["Python", "NumPy", "VPython", "Mecânica Clássica"]
        },
        {
          name: "Fourier Ephemeris",
          url: "https://github.com/camilakkrause/fourierEphem",
          summary: "Efeméride compacta do Sol e da Lua construída com soma de senos de Fourier e ajuste por mínimos quadrados a partir de dados GSE da NASA SSC (1959–2040). Simples o suficiente para rodar em qualquer lugar e precisa para prever e animar eclipses solares por séculos.",
          install: "pip install fourier-ephem",
          highlights: [
            "20 / 8 / 9 termos de Fourier (lon, lat e distância lunar)",
            "Altitude e azimute com correção atmosférica simples",
            "Scripts para busca e animação de eclipses",
            "Erro RMS: 40″ lat, 51″ lon e 165 km na distância"
          ],
          tags: ["Python", "PyPI", "Análise de Fourier", "Astronomia"]
        },
        {
          name: "Minesweeper Probability Calculator",
          url: "https://github.com/camilakkrause/Minesweeper-probability-calculator",
          summary: "Implementação de Campo Minado em PyGame equipada com um motor exato de probabilidade de minas que combina dedução lógica com álgebra linear paramétrica em SymPy.",
          highlights: [
            "Regras determinísticas e lógica de conjuntos",
            "Células de borda modeladas como sistema no SymPy",
            "Separação de grupos independentes de parâmetros",
            "Probabilidades exatas na borda e no interior"
          ],
          tags: ["Python", "PyGame", "SymPy", "Álgebra Linear"]
        }
      ],
      ctaTitle: "Ver mais no GitHub",
      ctaText: "Explore outros scripts, utilitários de laboratório e projetos em andamento em github.com/camilakkrause.",
      ctaBtn: "Abrir GitHub ↗"
    },

    playground: {
      title: "Ideias &amp; <em>Experimentos</em>",
      subtitle: "Uma coleção de explicações interativas, jogos de intuição visual e pequenos utilitários no navegador — adaptações de projetos pessoais em Python para HTML com auxílio de IA.",
      fredPopup: "Este é o Fred, nosso mascote vaca esférica.",
      fredAria: "Círculo branco misterioso",
      filters: [
        { id: "all", label: "Todos" },
        { id: "explanations", label: "Explicações" },
        { id: "tools", label: "Ferramentas" },
        { id: "interactive", label: "Interativos & Intuição" }
      ],
      catLabels: {
        explanations: "Explicação",
        tools: "Ferramenta",
        interactive: "Interativo"
      },
      items: [
        {
          emoji: "⚡",
          title: "Pump-Probe Spectroscopy",
          url: "transient_absorption/",
          category: "explanations",
          lang: "PT-BR",
          description: "Explicação interativa de espectroscopia de absorção transiente (pump–probe)."
        },
        {
          emoji: "🌡️",
          title: "Global Temperature",
          url: "global_temperature/",
          category: "explanations",
          description: "Reconstrução interativa de 485 milhões de anos da temperatura global e CO₂ atmosférico, comparando eras paleoclimáticas com o aquecimento moderno."
        },
        {
          emoji: "📈",
          title: "Graph Reverse Engineer",
          url: "graphreverse/",
          category: "tools",
          description: "Engenharia reversa de gráficos em imagens calibrando eixos lineares, log10 ou inclinados, com traçado automático e exportação dos dados."
        },
        {
          emoji: "🌙",
          title: "Lunar Calendar",
          url: "lunarCalendar/",
          category: "interactive",
          description: "Calendário alternativo de 17 meses sincronizado ao ciclo lunar, exibindo a data de hoje nesse sistema."
        },
        {
          emoji: "🎛️",
          title: "Derivative Control",
          url: "derivativecontrol/",
          category: "interactive",
          description: "Controle uma bola por posição, velocidade, aceleração ou arrancada (jerk) e sinta a diferença."
        },
        {
          emoji: "📐",
          title: "Angle Intuition Tester",
          url: "angle_intuition/",
          category: "interactive",
          description: "Treine seu olhar estimando ângulos e acompanhe sua margem de erro ao longo do tempo."
        },
        {
          emoji: "📏",
          title: "Guess the Length",
          url: "guess_length/",
          category: "interactive",
          description: "Estime o comprimento físico de segmentos em centímetros e acompanhe sua precisão."
        },
        {
          emoji: "🎨",
          title: "Guess the RGB",
          url: "guessRGB/",
          category: "interactive",
          description: "Observe uma cor e tente adivinhar seus valores de R, G e B."
        },
        {
          emoji: "🌈",
          title: "Guess the Wavelength",
          url: "guess_wavelength/",
          category: "interactive",
          description: "Estime o comprimento de onda de luz laser em nanômetros e acompanhe sua calibração perceptual no espectro visível."
        },
        {
          emoji: "🔢",
          title: "Vibe Counting",
          url: "vibecount/",
          category: "interactive",
          description: "Estime quantos círculos estão na tela sem contá-los um por um."
        },
        {
          emoji: "⚖️",
          title: "Find the Barycenter",
          url: "barycenter/",
          category: "interactive",
          description: "Encontre o centro de massa de um conjunto de corpos."
        },
        {
          emoji: "⭕",
          title: "Circle Aberrations",
          url: "circle/",
          category: "interactive",
          description: "Desenhe um círculo à mão livre e quantifique seus desvios usando aberrações harmônicas inspiradas em óptica."
        },
        {
          emoji: "🗺️",
          title: "DDDs do Brasil",
          url: "ddds/",
          category: "interactive",
          lang: "PT-BR",
          description: "Quiz interativo de mapa para aprender os códigos de área brasileiros (DDDs)."
        }
      ]
    },

    cv: {
      affil: "Bacharelado em Física (IFSC–USP) · Grupo de Fotônica · São Carlos, Brasil",
      langs: "Português — Nativo · Inglês — Fluente",
      educationTitle: "Formação Acadêmica",
      education: [
        {
          year: "2027 — 2029",
          title: "Mestrado em Física (Futuro)",
          desc: "Instituto de Física de São Carlos, Universidade de São Paulo (IFSC–USP). Grupo de Fotônica · Orientador: Prof. Dr. Leonardo De Boni.",
          tag: "Futuro"
        },
        {
          year: "2023 — 2027",
          title: "Bacharelado em Física — Teórica e Experimental",
          desc: "Instituto de Física de São Carlos, Universidade de São Paulo (IFSC–USP). Conclusão prevista: janeiro de 2027.",
          tag: "IFSC–USP"
        }
      ],
      experienceTitle: "Experiência em Pesquisa &amp; Bolsas",
      experience: [
        {
          year: "2025 — 2026",
          title: "Bolsista de Iniciação Científica FAPESP (Proc. 25/17543-4)",
          desc: "Caracterização espectroscópica, termo-óptica e óptica não linear (varredura-Z) de compostos azoaromáticos (PATs) em solução. Colaboração com CEISAM / Universidade de Nantes. Orientador: Prof. Dr. Leonardo De Boni.",
          tag: "FAPESP"
        },
        {
          year: "2024 — 2025",
          title: "Bolsista de Iniciação Científica FAPESP (Proc. 24/13934-6)",
          desc: "Automatização do sistema fs-LIBS com interface Python/NI-DAQmx, algoritmo de identificação elemental em tempo real (NIST) e integração de monocromador com amplificação lock-in. Orientador: Prof. Dr. Leonardo De Boni.",
          tag: "FAPESP"
        },
        {
          year: "2023 — 2024",
          title: "Bolsista de Iniciação Científica PIBIC CNPq",
          desc: "Espectroscopia de Plasma Induzido por Laser (LIBS) no regime de femtossegundos e caracterização espectral inicial. Orientador: Prof. Dr. Leonardo De Boni.",
          tag: "CNPq"
        }
      ],
      publicationsTitle: "TCC &amp; Publicações",
      publications: [
        {
          year: "2026",
          title: "Molecular probes for the characterization of solvent thermal expansion",
          desc: "Krause, C. K.; De Boni, L. (Orientador). Trabalho de Conclusão de Curso (Bacharelado em Física) — Instituto de Física de São Carlos, Universidade de São Paulo.",
          tag: "TCC"
        },
        {
          year: "2021",
          title: "Análise Diagnóstica do Sistema Zeer Pot para o Aprimoramento da Eficácia de Evaporação",
          desc: "Krause, C. K.; Martins, W. S. <em>Scientia Prima</em>, v. 7, p. 90, 2021. (Publicação de pesquisa pré-universitária.)",
          tag: "Artigo"
        }
      ],
      presentationsTitle: "Apresentações em Congressos &amp; Simpósios",
      skillsTitle: "Habilidades Técnicas &amp; Experimentais",
      skills: [
        {
          title: "Óptica Experimental &amp; Espectroscopia",
          items: [
            "Lasers pulsados de femtossegundos",
            "Espectroscopia UV–Vis com controle térmico",
            "Varredura-Z (absorção não linear)",
            "fs-LIBS",
            "Monocromador e detecção lock-in",
            "Alinhamento óptico e instrumentação"
          ]
        },
        {
          title: "Software &amp; Computação",
          items: [
            "Python",
            "NumPy &amp; SciPy",
            "SymPy",
            "Matplotlib",
            "CustomTkinter",
            "VPython",
            "NI-DAQmx",
            "PyGame",
            "LaTeX"
          ]
        }
      ],
      outreachTitle: "Formação Complementar &amp; Extensão",
      outreach: [
        { year: "2026", text: "<strong>Espectroscopia Óptica Avançada: Teoria e Prática</strong> — Curso de férias (40h, IFSC–USP)." },
        { year: "2024", text: "<strong>Minicursos</strong> — Aplicações em Laser Pulsado (I ISUSP); Física Matemática e Introdução à Computação Quântica com Qiskit (14ª SIFSC, IFSC–USP)." },
        { year: "2024 — 2026", text: "<strong>Campanha USP do Agasalho</strong> — Atuação voluntária em extensão e logística (edições EESC e ICMC)." }
      ],
      preUni: {
        title: "Formação Pré-Universitária (2018–2022)",
        subtitle: "Ensino médio, iniciação científica júnior, divulgação científica, feiras de ciências e olimpíadas acadêmicas anteriores ao ingresso no IFSC–USP.",
        highSchoolTitle: "Ensino Médio",
        highSchoolText: "<strong>Colégio Novaescola</strong> — Ensino Médio, Campo Grande, MS (2019–2021).",
        commTitle: "Pesquisa, Divulgação &amp; Liderança",
        commItems: [
          "<strong>Grupo Minerva (UFMS, 2019–2022):</strong> Iniciação científica júnior (bolsa de IC Júnior pelo CNPq, X FETECMS, 2020–2021), comunicação científica, produção de mídia e logística de eventos. Co-organizou <em>Cunhantaí: Meninas na Ciência e Tecnologia</em> (2021), <em>IV e V Expedição Científica ao Pantanal</em> (2020–2021) e <em>1º Encontro de Iniciação Científica Júnior e Clubes de Ciências</em> (2019).",
          "<strong>Projeto Zeer Pot (2020–2021):</strong> Estudo diagnóstico da termodinâmica de refrigeração evaporativa de baixo custo; resultou na publicação de 2021 na revista <em>Scientia Prima</em>.",
          "<strong>Interact Club de Campo Grande Universidade (Rotary International, 2019–2022):</strong> Vice-presidência e Comissão de Projetos — projetos sociais, voluntariado, oratória e liderança."
        ],
        fairsTitle: "Feiras de Ciências",
        fairsItems: [
          "<strong>FEBIC (2020):</strong> 3º Lugar em Ciências Exatas · Credencial para a FEICTIN (participação também em 2019).",
          "<strong>FETECMS (2020):</strong> 3º Lugar em Ciências Exatas (também 2018–2019).",
          "<strong>FBJC e FECINTEC:</strong> Finalista em feiras científicas nacional e regional.",
          "<strong>FECIT-REME (2019):</strong> Avaliadora de projetos científicos.",
          "<strong>71ª Reunião Anual da SBPC e 16ª SNCT (2019):</strong> Exposição de projetos científicos.",
          "<strong>MOCC (2018–2019):</strong> 4º Lugar e credencial FEBIC (2018); monitoria e apoio à coordenação (2019).",
          "<strong>MCTEA / MOCINN (2018):</strong> 2º Lugar — Fundamental, Engenharia."
        ],
        olympiadsTitle: "Olimpíadas Científicas &amp; de Matemática",
        olympiadsIntlTitle: "Internacionais",
        olympiadsIntl: [
          "<strong>IAAC</strong> (Astronomia e Astrofísica): Gold Honour (2021), Silver Honour (2020).",
          "<strong>IYMC</strong> (Matemática): Gold Honour (2020)."
        ],
        olympiadsNatTitle: "Nacionais &amp; Estaduais",
        olympiadsNat: [
          "<strong>ONC</strong> (Ciências): 2× Ouro (2019, 2021), 1× Prata (2020).",
          "<strong>OBA</strong> (Astronomia e Astronáutica): 3× Ouro (2018, 2020, 2021).",
          "<strong>OBMEP</strong> (Matemática): Menção Honrosa — 1º Lugar Estadual (2022).",
          "<strong>OBQ</strong> (Química): Menção Honrosa (2021).",
          "<strong>Canguru de Matemática Brasil:</strong> Bronze (2021); Honra ao Mérito (2018, 2020)."
        ]
      }
    }
  }
};
