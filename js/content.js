/**
 * Rohit Joshi — Personal Portfolio
 * Single Source of Truth
 * 
 * CORE FACTUAL FOUNDATION:
 * - Rohit Joshi, First-year B.Tech at Newton School of Technology, Pune.
 * - Non-technical background, started learning HTML in 8th grade.
 * - Learning software engineering: Python, problem-solving, DSA, hashing, Git, CLI, web basics.
 * - TeamForge is strictly an idea under investigation (unbuilt, student collaboration concept).
 * - VyaparMitra AI is strictly an entry in preparation for Construct Product × AI Ideathon.
 * - Strictly factual: only approved entries and verified facts.
 */

window.PORTFOLIO_CONTENT = {
  brand: {
    author: "Rohit Joshi",
    monogram: "RJ",
    location: "Pune, India",
    institution: "Newton School of Technology, Pune",
    batch: "Hopper Batch",
    statusBadge: "FIRST-YEAR B.TECH / PUNE, INDIA / SOFTWARE ENGINEERING LEARNER",
    edition: "2026"
  },

  navigation: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "learning", label: "Learning" },
    { id: "journey", label: "Journey" },
    { id: "projects", label: "Projects" },
    { id: "connect", label: "Connect" }
  ],

  // 1. Home Page Content
  home: {
    heroName: "Rohit Joshi",
    headline: "Learning to build. Building to learn.",
    supportingCopy: "I'm a first-year B.Tech student at Newton School of Technology, Pune. Coming from a non-technical background, I started coding with HTML in eighth grade and am now building a grounded foundation in Python, problem-solving, data structures, and software engineering.",
    metadataChips: [
      "FIRST-YEAR B.TECH",
      "PUNE, INDIA",
      "SOFTWARE ENGINEERING LEARNER"
    ],
    ctas: [
      { label: "Explore my journey", href: "journey", primary: true },
      { label: "Browse selected projects", href: "projects", primary: false }
    ],
    heroSlides: [
      {
        label: "01 / CURRENTLY LEARNING",
        title: "Python, DSA & Hashing",
        text: "Building fundamentals through daily practice: functions, recursion, arrays, and frequency dictionaries.",
        tags: ["Python", "Problem Solving", "Hashing"]
      },
      {
        label: "02 / STUDY JOURNEY",
        title: "From HTML to algorithms",
        text: "Started with HTML in 8th grade. Now moving through Python, recursion, the call stack, and complexity.",
        tags: ["8th Grade HTML", "Python", "Recursion"]
      },
      {
        label: "03 / SELECTED WORK",
        title: "Code, ideas & ideathon notes",
        text: "A public practice repository, TeamForge (an idea under investigation), and VyaparMitra AI (entry in preparation).",
        tags: ["GitHub", "TeamForge", "VyaparMitra AI"]
      }
    ],
    currentlyExploring: [
      {
        topic: "Python Core",
        desc: "Variables, control flow, functions, recursion, and loops."
      },
      {
        topic: "Problem Solving",
        desc: "Translating real-world problem statements into algorithmic logic."
      },
      {
        topic: "DSA Foundations",
        desc: "Arrays, search algorithms, and computational complexity."
      },
      {
        topic: "Hashing Techniques",
        desc: "Frequency dictionaries, constant-time lookups, and space trade-offs."
      },
      {
        topic: "Git & Terminal",
        desc: "Command-line fluency, version control, and branching workflows."
      },
      {
        topic: "Software Development",
        desc: "Learning how real systems are organized and built."
      }
    ],
    previews: [
      {
        id: "about",
        number: "01",
        label: "BIOGRAPHY",
        title: "About Me",
        summary: "A first-year engineering student from a non-technical background learning to build software with curiosity, discipline, and honest progress.",
        href: "about",
        linkText: "Read personal background"
      },
      {
        id: "learning",
        number: "02",
        label: "CURRICULUM",
        title: "What I'm Learning",
        summary: "A structured map of my active technical focus, from Python syntax fundamentals to hashing and data structures.",
        href: "learning",
        linkText: "Explore learning map"
      },
      {
        id: "journey",
        number: "03",
        label: "LOGBOOK",
        title: "Study Journey",
        summary: "A chronological record documenting how my understanding develops over time through practice, mistakes, and iteration.",
        href: "journey",
        linkText: "View study journey"
      },
      {
        id: "projects",
        number: "04",
        label: "ARCHIVE",
        title: "Selected Projects",
        summary: "Accurate records of product inquiries, ideation entries, and open code exercises under active exploration.",
        href: "projects",
        linkText: "Browse project archive"
      }
    ]
  },

  // 2. About Page Content
  about: {
    title: "About Me",
    subtitle: "A first-year engineering student learning to build useful software with discipline, curiosity, and honest progress.",
    lead: "I'm Rohit, a first-year B.Tech student at Newton School of Technology, Pune. Coming from a non-technical background, I began learning programming on my own and am now working to build strong software engineering fundamentals through consistent daily practice.",
    paragraphs: [
      "I'm particularly interested in the connection between engineering and product thinking: understanding what problem needs solving, choosing what to build first, testing assumptions, and improving through feedback.",
      "I'm working toward becoming a thoughtful, reliable engineer by mastering core programming concepts, building useful applications, and learning from every bug and mistake."
    ],
    originNote: "Started learning programming independently in eighth grade with HTML.",
    currentStage: {
      title: "Current Learning Stage",
      desc: "First-year foundational studies. Concentrating on writing clean, readable code, tracing logic on paper, mastering debugging workflows, and building an intuitive grasp of core algorithmic patterns."
    },
    technicalInterests: [
      "Software Engineering & System Fundamentals",
      "Algorithmic Problem-Solving & Data Structures",
      "Product Thinking & User Problem Discovery",
      "Open-Source Software & Collaborative Development",
      "Command-Line Productivity & Developer Tools"
    ],
    studyApproach: {
      title: "How I Approach Problem-Solving",
      points: [
        "Deconstruct problems into smallest testable steps before writing code.",
        "Trace state changes on paper to clarify logic and detect edge cases early.",
        "Emphasize code readability, sensible naming, and clear functional boundaries.",
        "Document mistakes and root causes to build durable long-term understanding."
      ]
    },
    growthDirection: [
      "Becoming a disciplined, thorough software engineer",
      "Building complete, useful web applications",
      "Participating in collaborative hackathons",
      "Preparing thoroughly for engineering internships",
      "Contributing meaningfully to open-source projects",
      "Learning to rigorously test and validate product assumptions"
    ]
  },

  // 3. Learning Page Content
  learning: {
    title: "What I'm Learning",
    subtitle: "An editorial map of an evolving technical education. Grouped by stage of practice without fabricated ratings or mastery scores.",
    categories: [
      {
        id: "practicing",
        label: "ACTIVE FOCUS",
        title: "Practicing",
        description: "Concepts and tools actively practiced through code exercises, syntax drills, and daily implementation.",
        topics: [
          {
            name: "Python fundamentals",
            notes: "Variables, data types, input, operators, and explicit type casting."
          },
          {
            name: "Conditional logic",
            notes: "Boolean expressions, compound logical operators, and branch handling."
          },
          {
            name: "Functions and recursion",
            notes: "Function signatures, parameter passing, return values, call stack tracing, and base cases."
          },
          {
            name: "Loop constructs",
            notes: "Definite and indefinite iteration, while loops, for loops, and boundary control."
          },
          {
            name: "Problem-solving workflow",
            notes: "Translating human requirements into precise, executable algorithmic logic."
          },
          {
            name: "Git & command-line workflows",
            notes: "Terminal navigation, atomic commits, branch creation, and GitHub repository management."
          }
        ]
      },
      {
        id: "strengthening",
        label: "EXPANDING PERIMETER",
        title: "Learning and strengthening",
        description: "Core areas being studied to deepen analytical reasoning, algorithmic efficiency, and code quality.",
        topics: [
          {
            name: "Data structures and algorithms",
            notes: "Array manipulation, linear search, binary search foundations, and spatial memory concepts."
          },
          {
            name: "Hashing & frequency dictionaries",
            notes: "Constant-time key lookups, hash mapping patterns, and frequency counting techniques."
          },
          {
            name: "Debugging and execution tracing",
            notes: "Systematic step-through debugging, print assertions, and stack trace interpretation."
          },
          {
            name: "Code reliability and clarity",
            notes: "Refactoring convoluted blocks into concise helper functions with clear responsibilities."
          },
          {
            name: "Computational complexity",
            notes: "Understanding Big-O time and space trade-offs in loops and recursive calls."
          },
          {
            name: "Project application",
            notes: "Connecting standalone language fundamentals into cohesive, multi-step scripts."
          }
        ]
      },
      {
        id: "building-toward",
        label: "TARGET HORIZON",
        title: "Building toward",
        description: "Long-term engineering milestones and competencies shaping my ongoing growth.",
        topics: [
          {
            name: "Stronger software engineering fundamentals",
            notes: "Clean architecture, testing habits, and modular software organization."
          },
          {
            name: "Independent problem-solving",
            notes: "Tackling unfamiliar technical requirements without relying on immediate tutorials."
          },
          {
            name: "Useful web applications",
            notes: "Building reliable frontend interfaces backed by sensible backend logic."
          },
          {
            name: "Hackathon participation",
            notes: "Collaborating with peers under tight constraints to prototype functional tools."
          },
          {
            name: "Open-source contributions",
            notes: "Reading production codebases and submitting well-tested, documented pull requests."
          },
          {
            name: "Internship readiness",
            notes: "Demonstrating solid programming fundamentals, problem-solving habits, and curiosity."
          }
        ]
      }
    ]
  },

  // 4. Study Journey Page Content (Authentic Learning Story)
  journey: {
    title: "My Study Journey",
    subtitle: "A personal record of how my programming understanding develops over time through practice, mistakes, and persistence.",
    story: {
      headline: "How I started and where I am today",
      lead: "I come from a non-technical background. I started learning HTML in 8th grade because I was curious: writing plain text in an editor could become something visible on a screen. I did not have a plan for a career in software then. I was simply interested in how it worked.",
      body: [
        "From that point, progress has come from learning, practising, building small projects, making mistakes, and trying again. I read, write code, run into errors, and work through them until the logic is clearer than it was the day before.",
        "I am still developing my technical and programming skills. I am a first-year B.Tech student at Newton School of Technology, Pune, and I treat this as the beginning of the work, not the result. I am not an expert, and I do not claim to have mastered software engineering.",
        "What I can stand behind is a long-term habit: stay curious, practise consistently, be honest about what I do not know yet, and keep improving through effort rather than shortcuts. This page is a record of that process."
      ]
    },
    entries: [
      {
        period: "8TH GRADE DISCOVERY",
        topic: "Early Curiosity & HTML Foundations",
        understanding: "Discovering how text files and tag structures translate into rendered pages in a web browser.",
        difficult: "Grasping nesting rules and debugging syntax without developer tools or guidance.",
        practiced: "Building basic static markup pages from scratch and experimenting with layout tags.",
        learned: "Computers execute exactly what you write, not what you intend. Precision matters from the very first tag.",
        next: "Moving from markup to programming languages with logic and state."
      },
      {
        period: "FOUNDATION STAGE",
        topic: "Python Fundamentals & Syntax Logic",
        understanding: "Translating problem descriptions into clean, functioning Python statements with variables, operators, and conditionals.",
        difficult: "Developing a reliable intuition for variable scope, nested conditionals, and type coercion nuances.",
        practiced: "CLI input scripts, mathematical calculation drills, and compound conditional evaluation problems.",
        learned: "Breaking complex boolean statements into clearly named intermediate variables eliminates hidden logical bugs.",
        next: "Functions, recursive thinking, and iteration mechanics."
      },
      {
        period: "CORE MECHANICS",
        topic: "Functions, Recursion & The Call Stack",
        understanding: "Grasping how the interpreter manages function frames in memory during recursive calls.",
        difficult: "Visualizing the unwinding phase of recursion and ensuring base cases are complete.",
        practiced: "Recursive mathematical functions, manual stack tracing on paper, and while-loop conversions.",
        learned: "Drawing the call stack tree by hand makes recursion completely predictable rather than abstract.",
        next: "Hashing, frequency maps, and dictionary-based lookups."
      },
      {
        period: "CURRENT FOCUS",
        topic: "Hashing, Frequency Dictionaries & Complexity",
        understanding: "How hash tables provide average O(1) key lookups and simplify frequency-based problems.",
        difficult: "Spotting opportunities where an O(n²) nested loop can be converted into an O(n) hash map pass.",
        practiced: "Character frequency counting, two-sum problem variants, and dictionary key-value transformations.",
        learned: "Space-time trade-off: using a small amount of extra memory for a hash map drastically cuts execution time.",
        next: "Algorithm analysis, sorting foundations, and building small, useful software tools."
      },
      {
        period: "ONGOING DISCIPLINE",
        topic: "Git Workflows & Terminal Fluency",
        understanding: "Adopting version control as a daily engineering habit rather than an afterthought.",
        difficult: "Resolving merge conflicts and maintaining clean branch histories directly from the terminal.",
        practiced: "CLI file manipulation, atomic git commits, branch management, and remote repository syncing.",
        learned: "Small, descriptive commits with meaningful commit messages turn your Git log into an architectural notebook.",
        next: "Multi-branch collaborative practices and open-source contribution workflows."
      }
    ]
  },

  // 5. Projects Page Content
  projects: {
    title: "Selected Projects & Inquiries",
    subtitle: "A focused record of technical ideas, ideation entries, and practice repositories. Every status is stated honestly.",
    items: [
      {
        id: "open-code-experiments",
        title: "Code Exercises & Problem Solving",
        type: "code",
        status: "Active practice",
        tag: "GITHUB REPOSITORY",
        summary: "Public repository containing coding exercises, algorithmic problem solutions, and learning experiments.",
        description: "A growing collection of code written while learning Python syntax, recursion, loops, hashing, and problem-solving patterns.",
        examples: "Includes beginner programs such as an age calculator, a banking program, a Rock Paper Scissors game, and algorithmic problem drills.",
        link: {
          url: "https://github.com/rohitjoshi28/projects",
          label: "View Repository on GitHub"
        }
      },
      {
        id: "teamforge",
        title: "TeamForge",
        type: "idea",
        status: "Idea under investigation",
        tag: "CONCEPT PROPOSAL",
        summary: "A concept for helping students discover projects and potential collaborators beyond their existing circles.",
        description: "Conceived to explore how peer discovery, interest matching, and project teams can form more easily across academic batches. Investigating the challenge students face when searching for collaborators outside their immediate friend groups.",
        problemHypothesis: "Students may struggle to find suitable collaborators and discover projects beyond their existing circles.",
        approach: "Understand the problem first, gather evidence through student surveys, identify the smallest useful MVP, and test assumptions before building.",
        proposedMvpDirection: [
          "Student profiles with learning interests",
          "Project posting with required skills",
          "Project browsing by topic or domain",
          "Simple join requests and team formation"
        ],
        researchStatement: "Early research: a student survey has been conducted; findings not yet published.",
        nextStep: "Decide the smallest MVP worth testing.",
        explicitNotice: "Unbuilt concept. No interface, code, or application has been launched."
      },
      {
        id: "vyaparmitra-ai",
        title: "VyaparMitra AI",
        type: "ideathon",
        status: "Entry in preparation",
        tag: "IDEATHON NOTE",
        summary: "Part of the Construct Product × AI Ideathon. A concept focused on small vendors.",
        description: "An early-stage concept exploring how lightweight AI tools could assist local vendors with inventory tracking and customer communication.",
        explicitNotice: "Ideation entry in preparation. Early concept exploration only; not submitted, shortlisted, or built."
      }
    ]
  },

  // 6. Connect Page Content
  connect: {
    title: "Connect",
    headline: "Let's learn, build, and exchange ideas.",
    copy: "I'm interested in connecting with people who enjoy software engineering, thoughtful projects, problem-solving, and learning together.",
    profiles: [
      {
        platform: "GitHub",
        url: "https://github.com/rohitjoshi28/projects",
        handle: "rohitjoshi28/projects",
        description: "Public repository containing coding exercises, algorithmic problem solutions, and learning experiments."
      },
      {
        platform: "LinkedIn",
        url: "https://www.linkedin.com/in/rohit-joshi-9087963b2/",
        handle: "Rohit Joshi",
        description: "Connect for academic, engineering, and collaborative conversations."
      },
      {
        platform: "Email",
        // No url on purpose: shown as plain text, never opens a mail app.
        handle: "rohitjoshi28102008@gmail.com",
        description: "Write for academic, project, or collaboration conversations."
      }
    ],
    social: {
      github: "https://github.com/rohitjoshi28/projects",
      linkedin: "https://www.linkedin.com/in/rohit-joshi-9087963b2/",
      email: "rohitjoshi28102008@gmail.com"
    }
  }
};
