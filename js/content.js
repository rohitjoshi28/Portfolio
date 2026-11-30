/**
 * Rohit Joshi — Personal Portfolio
 * Single Source of Truth
 *
 * All site text lives here. Keep entries accurate and up to date.
 * Pages: home, about (includes Education & Achievements), projects, contributions, learning (Learning & Skills), connect (Contact).
 */

window.PORTFOLIO_CONTENT = {
  brand: {
    author: "Rohit Joshi",
    monogram: "RJ",
    institution: "Newton School of Technology, Pune"
  },

  navigation: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "contributions", label: "Contributions" },
    { id: "learning", label: "Learning & Skills" },
    { id: "connect", label: "Contact" }
  ],

  // 1. Home: hero (with the interactive challenge), current focus, featured work, short background, closing CTA
  home: {
    heroName: "Rohit Joshi",
    headline: "Learning to build. Building to learn.",
    supportingCopy: "First-year B.Tech student on the AI & ML track at Newton School of Technology, Pune. I'm building my foundations in Python and problem-solving, exploring machine learning from the engineering side, and learning how open-source work happens: ten pull requests so far, all waiting on review.",
    metadataChips: [
      "FIRST-YEAR B.TECH",
      "PUNE, INDIA",
      "AI & ML TRACK"
    ],
    ctas: [
      { label: "View projects", href: "projects", primary: true },
      { label: "View contributions", href: "contributions", primary: false }
    ],

    // Interactive feature: "Trace the output" (js/challenge.js). Every answer below was verified by running the code in Python.
    // Each round draws roundSize random questions from this bank and shuffles the answer order.
    challenge: {
      title: "Trace the output",
      intro: "Six random Python snippets from a bank of 20. Read the code, pick what it prints. A new set every visit.",
      roundSize: 6,
      questions: [
          {
                "id": "set-size",
                "topic": "Sets",
                "code": "x = {1, 2, 2, 3}\nprint(len(x))",
                "options": [
                      "4",
                      "3",
                      "2",
                      "Error"
                ],
                "answer": "3",
                "why": "A set keeps only unique values, so the duplicate 2 is dropped and three items remain."
          },
          {
                "id": "str-vs-int",
                "topic": "Input types",
                "code": "choice = \"1\"      # input() always returns a string\nprint(choice == 1)",
                "options": [
                      "True",
                      "False",
                      "1",
                      "Error"
                ],
                "answer": "False",
                "why": "The string \"1\" and the integer 1 are different types, so == is False. Convert with int() or compare with \"1\"."
          },
          {
                "id": "recursion-sum",
                "topic": "Recursion",
                "code": "def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)\n\nprint(f(4))",
                "options": [
                      "4",
                      "6",
                      "10",
                      "24"
                ],
                "answer": "10",
                "why": "f(4) = 4 + f(3) = 4 + 3 + f(2) and so on down to f(0) = 0, giving 4 + 3 + 2 + 1 = 10."
          },
          {
                "id": "remove-while-looping",
                "topic": "Mutating a list",
                "code": "nums = [1, 2, 3, 4]\nfor n in nums:\n    if n % 2 == 0:\n        nums.remove(n)\nprint(nums)",
                "options": [
                      "[1, 3]",
                      "[1, 3, 4]",
                      "[1, 2, 3, 4]",
                      "[]"
                ],
                "answer": "[1, 3]",
                "why": "Removing items while looping shifts the remaining ones left, so the loop skips elements. Here it happens to end at [1, 3]; building a new list is safer."
          },
          {
                "id": "frequency-dict",
                "topic": "Hashing",
                "code": "word = \"banana\"\ncount = {}\nfor ch in word:\n    count[ch] = count.get(ch, 0) + 1\nprint(count[\"a\"])",
                "options": [
                      "1",
                      "2",
                      "3",
                      "6"
                ],
                "answer": "3",
                "why": "count.get(ch, 0) returns the current tally (or 0), and +1 updates it. \"banana\" contains three a's."
          },
          {
                "id": "return-in-loop",
                "topic": "Loops and return",
                "code": "def has_even(nums):\n    for n in nums:\n        if n % 2 == 0:\n            return True\n        return False\n\nprint(has_even([1, 2]))",
                "options": [
                      "True",
                      "False",
                      "None",
                      "Error"
                ],
                "answer": "False",
                "why": "The return False is inside the loop, so the function exits after checking only the first item (1). It belongs after the loop."
          },
          {
                "id": "slice",
                "topic": "Slicing",
                "code": "s = \"python\"\nprint(s[1:4])",
                "options": [
                      "pyt",
                      "yth",
                      "ytho",
                      "yt"
                ],
                "answer": "yth",
                "why": "Slicing includes the start index and stops before the end index: positions 1, 2 and 3 give \"yth\"."
          },
          {
                "id": "alias",
                "topic": "Lists and references",
                "code": "a = [1, 2]\nb = a\nb.append(3)\nprint(a)",
                "options": [
                      "[1, 2]",
                      "[1, 2, 3]",
                      "[3]",
                      "Error"
                ],
                "answer": "[1, 2, 3]",
                "why": "b = a does not copy the list. Both names point to the same list, so changing it through b changes a too."
          },
          {
                "id": "divmod",
                "topic": "Operators",
                "code": "print(7 // 2, 7 % 2)",
                "options": [
                      "3 1",
                      "3.5 1",
                      "3 3",
                      "4 1"
                ],
                "answer": "3 1",
                "why": "// is floor division (7 // 2 = 3) and % is the remainder (7 % 2 = 1)."
          },
          {
                "id": "tuple",
                "topic": "Tuples",
                "code": "t = (1, 2, 3)\ntry:\n    t[0] = 9\nexcept TypeError:\n    print(\"error\")\nelse:\n    print(t)",
                "options": [
                      "error",
                      "(9, 2, 3)",
                      "(1, 2, 3)",
                      "None"
                ],
                "answer": "error",
                "why": "Tuples are immutable, so assigning to an item raises TypeError and the except branch runs."
          },
          {
                "id": "dict-get",
                "topic": "Dictionaries",
                "code": "d = {\"a\": 1}\nprint(d.get(\"b\", 0))",
                "options": [
                      "None",
                      "0",
                      "1",
                      "KeyError"
                ],
                "answer": "0",
                "why": "get() returns the default (0) when the key is missing instead of raising a KeyError."
          },
          {
                "id": "range-step",
                "topic": "Loops",
                "code": "print(list(range(2, 10, 3)))",
                "options": [
                      "[2, 5, 8]",
                      "[2, 5, 8, 11]",
                      "[3, 6, 9]",
                      "[2, 4, 6, 8]"
                ],
                "answer": "[2, 5, 8]",
                "why": "range(start, stop, step) counts 2, 5, 8 and stops before reaching 10 (the next value would be 11)."
          },
          {
                "id": "str-mult",
                "topic": "Strings",
                "code": "print(\"ab\" * 3)",
                "options": [
                      "ab3",
                      "ababab",
                      "ab ab ab",
                      "Error"
                ],
                "answer": "ababab",
                "why": "Multiplying a string repeats it, so \"ab\" * 3 is \"ababab\"."
          },
          {
                "id": "continue-break",
                "topic": "Loop control",
                "code": "for i in range(5):\n    if i == 2:\n        continue\n    if i == 4:\n        break\n    print(i, end=\" \")",
                "options": [
                      "0 1 3",
                      "0 1 2 3",
                      "0 1 3 4",
                      "1 3"
                ],
                "answer": "0 1 3",
                "why": "continue skips 2, break stops the loop at 4 before it prints, so only 0, 1 and 3 are printed."
          },
          {
                "id": "truthiness",
                "topic": "Truthiness",
                "code": "print(bool([]), bool(\"0\"))",
                "options": [
                      "False False",
                      "True True",
                      "False True",
                      "True False"
                ],
                "answer": "False True",
                "why": "An empty list is falsy, but the string \"0\" is a non-empty string, so it is truthy."
          },
          {
                "id": "fib",
                "topic": "Recursion",
                "code": "def fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(6))",
                "options": [
                      "5",
                      "8",
                      "13",
                      "6"
                ],
                "answer": "8",
                "why": "The sequence is 0, 1, 1, 2, 3, 5, 8, so fib(6) is 8."
          },
          {
                "id": "set-and",
                "topic": "Sets",
                "code": "print({1, 2, 3} & {2, 3, 4})",
                "options": [
                      "{1, 2, 3, 4}",
                      "{2, 3}",
                      "{1, 4}",
                      "{2, 3, 4}"
                ],
                "answer": "{2, 3}",
                "why": "& is set intersection: only the values present in both sets remain."
          },
          {
                "id": "comprehension",
                "topic": "Comprehensions",
                "code": "print([x * x for x in range(4)])",
                "options": [
                      "[1, 4, 9, 16]",
                      "[0, 1, 4, 9]",
                      "[0, 2, 4, 6]",
                      "[0, 1, 2, 3]"
                ],
                "answer": "[0, 1, 4, 9]",
                "why": "range(4) gives 0, 1, 2, 3, and each value is squared."
          },
          {
                "id": "sort-none",
                "topic": "Return values",
                "code": "nums = [3, 1, 2]\nr = nums.sort()\nprint(r)",
                "options": [
                      "[1, 2, 3]",
                      "[3, 1, 2]",
                      "None",
                      "Error"
                ],
                "answer": "None",
                "why": "list.sort() sorts in place and returns None. Use sorted(nums) if you want a new sorted list."
          },
          {
                "id": "float",
                "topic": "Floats",
                "code": "print(0.1 + 0.2 == 0.3)",
                "options": [
                      "True",
                      "False",
                      "0.3",
                      "Error"
                ],
                "answer": "False",
                "why": "Floating-point numbers are stored in binary, so 0.1 + 0.2 is 0.30000000000000004, not exactly 0.3."
          }
    ]
    },

    focus: {
      label: "Right now",
      title: "Current focus",
      items: [
        { title: "Programming fundamentals", text: "Python, recursion, and hashing. I trace code by hand before I run it." },
        { title: "Open source", text: "Ten S&AI pull requests are waiting on review. I'm learning to write tests and READMEs a reviewer can check." },
        { title: "AI/ML, engineering first", text: "Data validation, splits, metrics, and reproducibility, on small synthetic examples. Machine-learning courses come later in my track." }
      ]
    },

    featured: {
      label: "Selected work",
      title: "Featured work",
      items: [
        {
          title: "S&AI open-source contributions",
          status: "10 PRs open",
          text: "Ten tested, offline Python components for ML workflows: validation, splits, metrics, preprocessing, and model serialization.",
          tech: ["Python", "unittest", "Git & GitHub"],
          href: "contributions",
          linkText: "Read the contributions"
        },
        {
          title: "Personal portfolio website",
          status: "Built",
          text: "A static site where all page text is data in one file and a small renderer builds each page.",
          tech: ["HTML", "CSS", "JavaScript"],
          href: "projects",
          hash: "project-portfolio-website",
          linkText: "See the project"
        },
        {
          title: "Python practice programs",
          status: "Built, beginner exercises",
          text: "Five console programs: a menu-driven bank, age calculator, Rock Paper Scissors, marks checker, and multiplication tables.",
          tech: ["Python"],
          href: "projects",
          hash: "project-open-code-experiments",
          linkText: "See the programs"
        }
      ]
    },

    background: {
      label: "Background",
      title: "How I got here",
      text: "I come from a non-technical background. I started with HTML in 8th grade, curious that plain text in an editor could become a page on screen, and kept learning on my own. Now I'm studying computer science and building the fundamentals properly: Python, data structures, Git, and code that has tests.",
      link: { label: "More about me", href: "about" }
    },

    closing: {
      title: "Questions, feedback, or something to build together?",
      text: "I'd like to hear from you."
    }
  },

  // 2. About Me (rubric: 3-5 sentences covering degree, year, technical focus, objectives; background included).
  // TODO(user): confirm the exact degree/track name and the internship direction in the last sentence.
  // TODO(user): add education.expectedGraduation once verified (left blank on purpose).
  // TODO(user): add more achievements only if each can be verified (title, organisation, date, description, link).
  about: {
    title: "About Me",
    lead: "I'm a first-year B.Tech student in Computer Science, on the AI & ML track at Newton School of Technology, Pune. I come from a non-technical background, started with HTML in 8th grade, and am now learning Python, data structures, and problem-solving. My technical focus is the engineering around machine learning, and my first open-source work reflects that: I have opened ten pull requests to the S&AI ML-CaPsule repository, each adding a small, tested component such as a data validator, a deterministic split, or a metric check. I'm working toward internships in AI/ML and software engineering, and I know I'm still early on that path.",
    education: {
      // TODO(user): official wording NOT established. Public sources use "Computer Science & AI", "CSE (Artificial Intelligence)" and "CSE (AI & ML)".
      //             Replace with the exact program name on your admission letter, ID card or marksheet.
      degree: "B.Tech in Computer Science, AI & ML track",
      institution: "Newton School of Technology, Pune (ADYPU campus)",
      year: "First year (Semester 1)",
      // TODO(user): NOT VERIFIED, so left blank (the page hides it while empty). Public NST pages say the program is four years, which would
      //             suggest 2030 for a 2026 start, but that is an inference. Enter the year from your admission letter or ID card, e.g. expectedGraduation: "2030".
      expectedGraduation: "",
      achievements: [
        {
          title: "Ten pull requests opened to the S&AI ML-CaPsule repository",
          category: "Open-source contributions",
          organization: "S&AI (S-AI-Projects on GitHub)",
          date: "November 2026",
          description: "Ten tested, offline ML-workflow components. All are open and awaiting review; none are merged yet.",
          link: { label: "View my pull requests", url: "https://github.com/S-AI-Projects/ML-CaPsule/pulls?q=is%3Apr+author%3Arohitjoshi28" }
        }
      ]
    }
  },

  // 3. Learning & Skills (one page: skills used, currently learning, next direction)
  // status "used" skills must have evidence links. Learning topics carry no evidence on purpose.
  // TODO(user): JavaScript is not listed as a used skill because I could not verify what you wrote yourself in this site's JS.
  learning: {
    title: "Learning & Skills",
    subtitle: "What I have used, what I am learning, and where I am heading.",
    usedIntro: "Every skill here links to code, a repository, or a pull request.",
    used: [
      {
        title: "Languages",
        skills: [
          { name: "Python", note: "Classes, dataclasses, type hints, exceptions, JSON I/O.", evidence: [
            { label: "PR #81", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/81" },
            { label: "PR #120", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/120" },
            { label: "Practice programs", url: "https://github.com/rohitjoshi28/projects" }
          ] },
          { name: "HTML & CSS", note: "Semantic markup, custom properties, responsive layout.", evidence: [
            { label: "Portfolio repo", url: "https://github.com/rohitjoshi28/Portfolio" }
          ] }
        ]
      },
      {
        title: "Developer tools",
        skills: [
          { name: "Git & GitHub", note: "Fork, branch per task, commit, pull request.", evidence: [
            { label: "PR #81", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/81" },
            { label: "All my PRs", url: "https://github.com/S-AI-Projects/ML-CaPsule/pulls?q=is%3Apr+author%3Arohitjoshi28" }
          ] },
          { name: "Python unittest", note: "9 to 30 tests per component.", evidence: [
            { label: "PR #81", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/81" },
            { label: "PR #114", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/114" }
          ] },
          { name: "Command line", note: "Running tests and Git from the terminal.", evidence: [
            { label: "Test command, PR #81", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/81" }
          ] }
        ]
      },
      {
        title: "Technical concepts (applied on small synthetic fixtures)",
        skills: [
          { name: "Data validation", note: "Schema contracts; every failure reported.", evidence: [
            { label: "PR #81", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/81" }
          ] },
          { name: "Splits and leakage prevention", note: "Group-isolated seeded splits; fit on training rows only.", evidence: [
            { label: "PR #82", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/82" },
            { label: "PR #115", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/115" }
          ] },
          { name: "Metrics and baselines", note: "Accuracy, precision, recall, F1, MAE; majority-class baseline.", evidence: [
            { label: "PR #113", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/113" },
            { label: "PR #114", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/114" }
          ] },
          { name: "Regression from scratch", note: "Gradient-descent linear and logistic regression, no ML libraries.", evidence: [
            { label: "PR #116", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/116" },
            { label: "PR #117", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/117" },
            { label: "PR #120", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/120" }
          ] },
          { name: "Reproducibility", note: "Fixed seeds, versioned JSON configs.", evidence: [
            { label: "PR #82", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/82" },
            { label: "PR #117", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/117" }
          ] },
          { name: "Error analysis and robustness", note: "Per-record error reports; order-invariance tests.", evidence: [
            { label: "PR #118", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/118" },
            { label: "PR #119", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/119" }
          ] },
          { name: "Safe model serialization", note: "Versioned JSON instead of pickle.", evidence: [
            { label: "PR #120", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/120" }
          ] }
        ]
      }
    ],
    learningIntro: "Studying now. No public evidence yet, so I do not claim these as skills.",
    currentlyLearning: [
      { name: "Arrays and hashing", note: "frequency dictionaries, constant-time lookups" },
      { name: "Recursion", note: "base cases, tracing the call stack by hand" },
      { name: "Computational complexity", note: "Big-O time and space trade-offs" },
      { name: "Debugging", note: "step-through tracing and reading stack traces" }
    ],
    // TODO(user): confirm this paragraph reflects your real next steps.
    nextDirection: "Strengthening data structures and problem-solving this semester, then building a small web application and continuing open-source contributions. Machine-learning topics come later in my AI & ML track."
  },

  // 4. Projects
  // status is one of: "Built", "In Progress", "Concept". Concepts (kind: "concept") are NOT built.
  // TODO(user): add more built projects once each has a GitHub repo link as evidence (e.g. the hand-tracking AR effect).
  // NOTE: the two README links below go live only after you push README.md to each repo
  //       (Portfolio: README.md is in this folder; projects: commit projects-repo-README.md as README.md).
  projects: {
    title: "Projects",
    subtitle: "Built projects first, then concepts that are not built.",
    items: [
      {
        id: "portfolio-website",
        kind: "built",
        title: "Personal Portfolio Website",
        status: "Built",
        problem: "A CV only makes claims. This site documents my learning and links each claim to code or a pull request.",
        solution: "A static multi-page site where all page text is data in one file and a small renderer builds each page.",
        architecture: "js/content.js holds the content. js/render.js reads each page's data-page attribute and generates its HTML, escaping text before inserting it. One stylesheet built on CSS custom properties, with a responsive layout and a collapsing mobile menu.",
        techStack: ["HTML5", "CSS3", "Vanilla JavaScript", "Vercel"],
        // TODO(user): describe in your own words which parts you wrote, and any tools or AI assistance used, as your course rules require.
        contribution: "Sole contributor on the GitHub repository.",
        evidence: {
          repo: { url: "https://github.com/rohitjoshi28/Portfolio", label: "Repository" },
          docs: { url: "https://github.com/rohitjoshi28/Portfolio#readme", label: "README" },
          demo: { url: "https://portfolio-rohit-joshi1.vercel.app", label: "Live site" }
        }
      },
      {
        id: "open-code-experiments",
        kind: "built",
        title: "Python Practice Programs",
        status: "Built, beginner exercises",
        problem: "Practice combining variables, branching, loops, and functions into programs that work.",
        solution: "Five console programs: a menu-driven bank (create, deposit, withdraw, check), an age calculator, Rock Paper Scissors, a marks checker, and a multiplication-table generator.",
        architecture: "One script each, run from the terminal. The bank keeps accounts in a dictionary keyed by account number with one function per operation. Data lives in memory only.",
        techStack: ["Python 3", "random", "datetime"],
        // TODO(user): confirm this wording.
        contribution: "Common beginner exercises, not original products. Written and committed by me.",
        evidence: {
          repo: { url: "https://github.com/rohitjoshi28/projects", label: "Repository" },
          docs: { url: "https://github.com/rohitjoshi28/projects#readme", label: "README" }
        }
      },
      {
        id: "teamforge",
        kind: "concept",
        title: "TeamForge",
        status: "Concept",
        summary: "An idea for helping students find project collaborators beyond their existing circles. Early research: a student survey has been run; findings are not published.",
        explicitNotice: "Unbuilt concept. No interface, code, or application exists.",
        nextStep: "Decide the smallest MVP worth testing."
      },
      {
        id: "vyaparmitra-ai",
        kind: "concept",
        title: "VyaparMitra AI",
        status: "Concept",
        summary: "An idea for lightweight AI tools that help small vendors with inventory tracking and customer communication, for the Construct Product × AI Ideathon.",
        explicitNotice: "Entry in preparation. Not submitted, shortlisted, or built."
      }
    ]
  },

  // Contributions Page Content
  // To add a contribution: append one object to `items` (same fields) and it renders automatically.
  // pr.status is "Open", "Merged" or "Closed". All ten were Open (not merged), with titles matching, when checked live on GitHub on 2026-11-28.
  // TODO(user): when a PR is reviewed or merged, update pr.status and optionally add `reviewNote: "..."`.
  contributions: {
    title: "S&AI Open-Source Contributions",
    subtitle: "Pull requests I opened to the S&AI ML-CaPsule repository. Each one adds a small, tested, offline component of a machine-learning workflow.",
    repo: { name: "S-AI-Projects/ML-CaPsule", url: "https://github.com/S-AI-Projects/ML-CaPsule" },
    prListUrl: "https://github.com/S-AI-Projects/ML-CaPsule/pulls?q=is%3Apr+author%3Arohitjoshi28",
    statusCheckedOn: "28 Nov 2026",
    intro: "Each task is a bounded, offline Python component with its own tests and README. All fixtures are synthetic, so nothing here claims real-world model performance.",
    items: [
      {
        id: "r41-t001",
        taskId: "R41-T001",
        title: "Data contract validator for IPL win-predictor inputs",
        pr: { number: 81, title: "Add R41-T001 Data Contract Validator for IPL Win Predictor", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/81", status: "Open", opened: "15 Nov 2026" },
        summary: "Added a schema validator for the input records of an IPL match win predictor, with an eight-row synthetic fixture, a fixed stratified train/test split, and 30 unit tests.",
        implementation: [
          "`validate_single_record` checks one record against the contract: required fields `record_id`, `group_id`, `x1`, `x2` and `label`; non-empty string IDs; finite numeric features (booleans, NaN, infinity, and lists or tensors are rejected); and a label that is exactly the integer 0 or 1.",
          "`validate_dataset` runs that check on every record, also finds duplicate `record_id` values, and returns a `DatasetValidationResult` with counts and a list of `ValidationFailure(record_id, field, reason)` entries.",
          "Failures are collected instead of raised one at a time, so a bad record is reported in full and never silently dropped.",
          "Tests cover valid input, each failure type, and the stratified split (6 train rows, 2 test rows, both classes in each)."
        ],
        rationale: "Bad input should stop at the door, before feature engineering or training. A validator that lists every problem lets the data owner fix a file in one pass instead of one error at a time. Synthetic data keeps the component runnable offline and avoids implying real-world results.",
        concepts: ["Data contracts", "Schema validation", "Dataclasses", "Stratified split", "unittest"],
        tests: 30,
        testCommand: "python3 -m unittest discover -s course-labs/r41-t001 -p \"test_*.py\""
      },
      {
        id: "r41-t002",
        taskId: "R41-T002",
        title: "Deterministic, group-isolated split manifest",
        pr: { number: 82, title: "Add deterministic split manifest for R41-T002", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/82", status: "Open", opened: "15 Nov 2026" },
        summary: "Added a function that builds a reproducible train/validation/test split in which whole groups, never single records, go to one split. The fixture is 8 synthetic records in 4 groups, with 12 tests.",
        implementation: [
          "`build_split_manifest` sorts the group IDs, shuffles them with `random.Random(42)`, and assigns whole groups to train, validation and test, so the same seed always gives the same manifest.",
          "It first rejects data that cannot be split safely: fewer than three groups, or a group that does not contain every class.",
          "`validate_manifest` then checks the result: every record is in exactly one split, no record or group appears in two splits, and no unknown record IDs appear. Tests feed it deliberately broken manifests to confirm each case is rejected.",
          "With seed 42 on the fixture, train gets grp_02 and grp_03 (4 records), validation gets grp_04 (2), and test gets grp_01 (2), each split holding both classes."
        ],
        rationale: "If records from the same group (for example the same patient or user) land in both train and test, the model is scored on data it has effectively seen. Splitting by group with a fixed seed prevents that leakage and makes the evaluation repeatable.",
        concepts: ["Data leakage", "Group isolation", "Seeded randomness", "Reproducibility", "Manifest validation"],
        tests: 12,
        testCommand: "python3 -m unittest discover -s course-labs/r41-t002 -p \"test_*.py\""
      },
      {
        id: "r41-t003",
        taskId: "R41-T003",
        title: "Majority-class baseline for SMS spam classification",
        pr: { number: 113, title: "Add majority-class baseline for R41-T003", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/113", status: "Open", opened: "22 Nov 2026" },
        summary: "Implemented the simplest honest baseline, which always predicts the most common training label, and evaluated it on separate validation and test sets of a six-record synthetic fixture. 28 tests.",
        implementation: [
          "`MajorityClassBaseline.fit` counts labels in the training records only and stores the most frequent class. Ties are broken deterministically by choosing the lowest class.",
          "`predict` returns that constant label for any held-out record and raises an error if it is called before `fit`.",
          "`calculate_metrics` computes accuracy and error rate, and `run_baseline_pipeline` ties together record validation, split-manifest validation, fitting and scoring.",
          "Validation rejects duplicate or empty IDs, boolean or float labels, overlapping splits and unassigned records. A test confirms held-out labels cannot influence the fit.",
          "On the fixture the baseline scores 50% on test and 33.3% across all held-out records."
        ],
        rationale: "A baseline sets the minimum a real model has to beat. Without one, an accuracy number means nothing. Fitting on training labels alone keeps validation and test data out of the model.",
        concepts: ["Baseline models", "Majority-class classifier", "Train/validation/test separation", "Accuracy and error rate", "Deterministic tie-breaking"],
        tests: 28,
        testCommand: "python3 -m unittest discover -s course-labs/r41-t003 -p \"test_*.py\""
      },
      {
        id: "r41-t004",
        taskId: "R41-T004",
        title: "Evaluation metrics implemented from scratch and cross-checked",
        pr: { number: 114, title: "Verify evaluation metrics for R41-T004", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/114", status: "Open", opened: "22 Nov 2026" },
        summary: "Implemented precision, recall, F1, accuracy and mean absolute error by hand, checked them against worked examples, and defined how zero denominators are handled. 22 tests.",
        implementation: [
          "A confusion matrix (`ConfusionMatrix`: TP, FP, FN, TN) feeds `calculate_precision`, `calculate_recall`, `calculate_f1_score` and `calculate_accuracy`. `calculate_mae` covers regression.",
          "A hand-worked benchmark, truth [1, 1, 0, 0] against prediction [1, 0, 1, 0], gives TP = FP = FN = TN = 1, so every classification metric must equal 0.5. MAE for [1, 2, 3] against [1, 3, 2] must equal 2/3. The tests assert these values.",
          "Zero-denominator cases (no positive predictions, or no positive examples) return a configurable `zero_division` value, 0.0 by default, instead of crashing.",
          "Input validators check the shape and values of the inputs before any metric is computed."
        ],
        rationale: "Metric code is easy to get subtly wrong: which class counts as positive, what happens at zero. Checking against hand-computed numbers and writing down the conventions makes reported scores trustworthy.",
        concepts: ["Precision, recall, F1", "Confusion matrix", "Mean absolute error", "Zero-division handling", "Averaging conventions"],
        tests: 22,
        testCommand: "python3 -m unittest discover -s course-labs/r41-t004 -p \"test_*.py\""
      },
      {
        id: "r41-t005",
        taskId: "R41-T005",
        title: "Leakage-free preprocessing with explicit fit and transform",
        pr: { number: 115, title: "Make preprocessing explicit for R41-T005 student performance regression", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/115", status: "Open", opened: "23 Nov 2026" },
        summary: "Built a preprocessor that learns its imputation and scaling values from training rows only, with a transform step that cannot refit, plus checks for contaminated inputs. 15 tests.",
        implementation: [
          "`ExplicitPreprocessor.fit` computes the mean (used to fill missing values) and the population standard deviation of each feature from the training records, and remembers which record IDs it fitted on.",
          "`transform` works from a snapshot of those fitted values and never updates them. It keeps the feature order `['x1', 'x2']` and returns floats. A constant feature is centred rather than divided by zero.",
          "Calling `transform` before `fit` raises an error, and deliberately contaminated inputs are rejected: held-out IDs in the training set, corrupted schemas, and non-numeric values.",
          "The synthetic target is `2 * x1 + 1`, so the expected fitted values (x1 mean 1.5, standard deviation the square root of 1.25) can be computed by hand and asserted."
        ],
        rationale: "Computing a mean or a scale from validation or test data leaks information the model is supposed not to have. Keeping fit and transform separate, and refusing to refit inside transform, builds that rule into the interface.",
        concepts: ["Data leakage", "Imputation", "Standardization", "Fit/transform interface", "Custom exceptions"],
        tests: 15,
        testCommand: "python3 -m unittest discover -s course-labs/r41-t005 -p \"test_*.py\""
      },
      {
        id: "r41-t006",
        taskId: "R41-T006",
        title: "Bounded CPU smoke run for a regression pipeline",
        pr: { number: 116, title: "Add bounded CPU smoke run for R41-T006 forest fires regression", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/116", status: "Open", opened: "23 Nov 2026" },
        summary: "Wrote a tiny, strictly bounded regression run (at most 32 samples, one epoch, 20 update steps) with a labelled constant-mean baseline, to check interfaces and output shapes on a CPU. 13 tests.",
        implementation: [
          "`CPURegressionSmokeModel` is a linear regression trained with stochastic gradient descent and a fixed seed of 42. It raises `PipelineBoundaryError` if asked to exceed the epoch or step limits.",
          "`validate_records` enforces the sample limit and the schema before training.",
          "`ConstantBaselineModel`, which predicts the training mean, is evaluated alongside and named as the baseline in the output.",
          "Tests assert a finite training loss, correct prediction shapes for the validation and test rows (one each), and that the step count stays within bounds (4 steps on the 4 training rows)."
        ],
        rationale: "A smoke run answers whether the whole pipeline runs end to end in a fraction of a second, with no GPU, credentials or dataset download. The bounds make that guarantee explicit and testable, and the baseline gives the model something to be compared with.",
        concepts: ["Smoke testing", "Stochastic gradient descent", "Linear regression", "Baselines", "Execution bounds"],
        tests: 13,
        testCommand: "python3 -m unittest discover -s course-labs/r41-t006 -p \"test_*.py\""
      },
      {
        id: "r41-t007",
        taskId: "R41-T007",
        title: "Reproducible, serializable pipeline configuration",
        pr: { number: 117, title: "Record reproducible configuration for R41-T007 Spotify genre classification", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/117", status: "Open", opened: "23 Nov 2026" },
        summary: "Made a classifier's full setup (schema version, seed, feature order, split IDs and hyperparameters) a JSON-serializable configuration that rebuilds the same splits and predictions. 12 tests.",
        implementation: [
          "`PipelineConfig` holds the settings and converts to and from a dictionary and JSON. Loading rejects unknown fields and contradictory values: overlapping splits, record IDs that do not exist, and out-of-range hyperparameters.",
          "`ConfigurableClassifier` takes a config, partitions the records by the configured split IDs, and trains a logistic regression by per-sample gradient descent, with weights initialised from `random.Random(seed)`.",
          "Tests reload the JSON configuration and check that the same split and the same predictions result, and that records with an incompatible shape are refused."
        ],
        rationale: "A result is only useful if someone else, or I next month, can reproduce it. Writing every setting into one validated file removes hidden state such as an unrecorded seed or a different split.",
        concepts: ["Reproducibility", "Configuration management", "JSON serialization", "Logistic regression", "Input validation"],
        tests: 12,
        testCommand: "python3 -m unittest discover -s course-labs/r41-t007 -p \"test_*.py\""
      },
      {
        id: "r41-t008",
        taskId: "R41-T008",
        title: "Error-analysis report for a moving-average forecast",
        pr: { number: 118, title: "Add error-analysis example for R41-T008 air passengers moving-average forecast", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/118", status: "Open", opened: "23 Nov 2026" },
        summary: "Built a structured error report for a time-series forecast. Each wrong prediction is listed with its ID, expected and predicted values, residual and a reason category. 9 tests.",
        implementation: [
          "`MovingAverageForecaster` predicts the next value as the mean of the last k observations (k = 3 by default) and is updated one step at a time, so no future data is used. The 10-day fixture is split in time order (6 train, 2 validation, 2 test) without shuffling.",
          "`generate_error_analysis_report` compares predictions with expected values within a tolerance and returns only the errors, each with `record_id`, `expected`, `predicted`, `residual` and a `reason_category` from `categorize_error` (overestimation, underestimation, or injected anomaly for very large residuals).",
          "A deliberately wrong prediction (99 instead of 19 for day 10) is injected. A test checks that it appears under its exact ID and that the total, error and correct counts match the detailed rows."
        ],
        rationale: "An accuracy figure does not say where or why a model fails. Listing each error with its residual and a category makes failures inspectable, and the consistency check keeps the summary honest.",
        concepts: ["Error analysis", "Residuals", "Time-series splitting without shuffling", "Moving average", "Fault injection in tests"],
        tests: 9,
        testCommand: "python3 -m unittest discover -s course-labs/r41-t008 -p \"test_*.py\""
      },
      {
        id: "r41-t009",
        taskId: "R41-T009",
        title: "Input-perturbation robustness tests for a regression interface",
        pr: { number: 119, title: "Test input perturbation robustness for R41-T009 Kaggle house prices", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/119", status: "Open", opened: "23 Nov 2026" },
        summary: "Tested that a simple regression pipeline gives identical predictions when records are reordered (matched by ID) and fails clearly on malformed input. 9 tests.",
        implementation: [
          "`RobustRegressionPipeline` fits a linear model by ordinary least squares (slope = covariance of x1 and the target divided by the variance of x1) and `predict_by_id` returns predictions keyed by `record_id`.",
          "`permute_records` changes the presentation order, and tests assert the predictions are exactly equal once matched by ID.",
          "Records with a missing feature, a boolean, a non-numeric value, or NaN or infinity raise `IncompatibleInputError`, or return a documented fallback value when fallback is allowed.",
          "The README limits its own claim on purpose: order invariance with stable IDs is verified, while adversarial robustness and distribution shift are not."
        ],
        rationale: "Real systems receive reordered and malformed data. The tests show what is guaranteed (order does not matter when IDs are used) and what happens otherwise, and stating the limits prevents overclaiming.",
        concepts: ["Robustness testing", "Permutation invariance", "Ordinary least squares", "Custom exceptions", "Explicit fallback behaviour"],
        tests: 9,
        testCommand: "python3 -m unittest discover -s course-labs/r41-t009 -p \"test_*.py\""
      },
      {
        id: "r41-t010",
        taskId: "R41-T010",
        title: "Safe save and load interface for a trained classifier",
        pr: { number: 120, title: "Define saved-pipeline interface for R41-T010 stroke prediction", url: "https://github.com/S-AI-Projects/ML-CaPsule/pull/120", status: "Open", opened: "23 Nov 2026" },
        summary: "Defined a JSON format for saving and loading a trained logistic-regression pipeline so that predictions after loading match predictions before saving, with no training data needed. 12 tests.",
        implementation: [
          "`SavedClassificationPipeline` trains a logistic regression and serializes its format version, model type, feature schema, weights, bias and threshold with `to_json` and `save_model`. `from_json` and `load_model` rebuild it.",
          "JSON is used deliberately instead of pickle, because loading a pickle from an untrusted source can run arbitrary code.",
          "`verify_predictions_agreement` checks that probabilities before and after reloading agree within 1e-7 and that predicted classes are identical.",
          "Loading rejects a mismatched `format_version` (`SchemaVersionMismatchError`) and malformed records (`SchemaValidationError`). The loaded model predicts with no training data and no credentials."
        ],
        rationale: "A model has to be saved and reloaded safely for anyone else to use it. A versioned, readable format with an explicit agreement check catches silent changes, and avoiding pickle removes a code-execution risk.",
        concepts: ["Model serialization", "Format versioning", "Logistic regression", "Numerical tolerance", "Safe deserialization"],
        tests: 12,
        testCommand: "python3 -m unittest discover -s course-labs/r41-t010 -p \"test_*.py\""
      }
    ]
  },

  // 6. Contact
  connect: {
    title: "Contact",
    // Contact card (js/idcard.js). The photo is a native-resolution crop, saved near-lossless with metadata removed.
    // Text shown beside the card. Keep it consistent with the About page (goals) and the Contributions page.
    intro: {
      title: "Let's talk.",
      lead: "I'm a first-year student and I'm happy to hear from you about:",
      reasons: [
        "Feedback on my S&AI pull requests",
        "Open-source and project collaboration",
        "Internships in AI/ML and software engineering"
      ],
      closing: "Email, GitHub, or LinkedIn all reach me."
    },
    idCard: {
      photo: "assets/rohit-portrait.jpg",
      photoAlt: "Portrait of Rohit Joshi",
      name: "Rohit Joshi",
      role: "First-year B.Tech",
      institution: "Newton School of Technology",
      city: "Pune, India",
      github: { url: "https://github.com/rohitjoshi28", label: "github.com/rohitjoshi28" },
      email: "rohitjoshi28102008@gmail.com",
      linkedin: { url: "https://www.linkedin.com/in/rohit-joshi-9087963b2/", label: "linkedin.com/in/rohit-joshi-9087963b2" }
    },
    profiles: [
      {
        platform: "Email",
        url: "mailto:rohitjoshi28102008@gmail.com",
        handle: "rohitjoshi28102008@gmail.com"
      },
      {
        platform: "GitHub",
        url: "https://github.com/rohitjoshi28",
        handle: "github.com/rohitjoshi28"
      },
      {
        platform: "LinkedIn",
        url: "https://www.linkedin.com/in/rohit-joshi-9087963b2/",
        handle: "Rohit Joshi"
      }
    ],
    social: {
      github: "https://github.com/rohitjoshi28",
      linkedin: "https://www.linkedin.com/in/rohit-joshi-9087963b2/",
      email: "rohitjoshi28102008@gmail.com"
    }
  }
};
