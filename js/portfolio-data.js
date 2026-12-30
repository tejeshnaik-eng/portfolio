/* ─────────────────────────────────────────────────────────
   Default Portfolio Data — Final Hosted Content
   Source: https://tirumala-portfolio.vercel.app/
   Generated/updated via Owner Admin Dashboard (admin.html)
   ───────────────────────────────────────────────────────── */
window.DEFAULT_PORTFOLIO_DATA = {
  version: 2,
  profile: {
    name: 'Tirumala Shrinivas Naik',
    first: 'Tirumala',
    initials: 'TN',
    email: 'tirumalnaikofficial@gmail.com',
    github: 'https://github.com/tejeshnaik-eng',
    linkedin: 'https://in.linkedin.com/in/tirumal-naik-019711372',
    resumeUrl: 'assets/docs/Tirumala_Shrinivas_Naik_Resume.pdf',
    pageTitle: 'Tirumala Shrinivas Naik — From logic to silicon',
    metaDescription: 'Second-year Electronics and Communication Engineering student at UVCE Bengaluru. Comfortable with C and C++, and learning Python, Verilog, and SystemVerilog. Focused on digital design fundamentals.',
    footerLeft: '© 2026 Tirumala Shrinivas Naik · UVCE Bengaluru',
    footerRight: 'Electronics & Communication Engineering undergraduate'
  },
  sectionVisibility: {
    hero: true,
    marquee: true,
    skills: true,
    builds: true,
    certificates: true,
    academics: true,
    roadmap: true,
    contact: true
  },
  hero: {
    badge: '2nd-year ECE student · UVCE Bengaluru',
    headlineLine1: 'From logic',
    headlineLine2: 'to silicon.',
    subtitle: "I'm Tirumala Shrinivas Naik. Second-year Electronics and Communication Engineering student at UVCE Bengaluru. Comfortable with C and C++, and learning Python, Verilog, and SystemVerilog. Focused on digital design fundamentals.",
    primaryCtaLabel: 'View Certificates',
    primaryCtaHref: '#certificates',
    secondaryCtaLabel: 'Download Resume',
    terminalTitle: 'illustrative commands · digital design',
    terminalPath: '~/lab',
    terminalCommands: [
      { cmd: 'iverilog -g2012 -o sim alu.v tb_alu.v', out: 'compiled clean' },
      { cmd: 'vvp sim', out: 'run behavioral checks' },
      { cmd: 'gtkwave dump.vcd', out: 'inspect signal timing' },
      { cmd: 'yosys -p "read_verilog alu.v; synth"', out: 'synthesized gate netlist' }
    ],
    learningNowLabel: 'Learning right now',
    learningNowItems: [
      'Digital design · learning',
      'Verilog & SystemVerilog basics',
      'Ubuntu Linux & shell scripting'
    ]
  },
  marquee: [
    'C',
    'C++',
    'Python',
    'Verilog',
    'SystemVerilog',
    'Icarus Verilog',
    'GTKWave',
    'Linux (Ubuntu)',
    'Digital design',
    'Arduino',
    'Xilinx Vivado',
    'Tinkercad',
    'Git & GitHub',
    'DaVinci Resolve'
  ],
  skillsSection: {
    eyebrow: 'Engineering focus',
    titleLine1: 'A growing toolbox.',
    titleLine2: 'Grounded in fundamentals.',
    lede: 'Core languages, digital design tools, and workflows I use across coursework and personal builds.'
  },
  skills: [
    {
      id: 'skill-cpp',
      title: 'C & C++',
      tier: 'Comfortable',
      description: 'Comfortable with pointers, control flow, and memory management. Knowing what the machine executes beneath the code.',
      icon: 'i-chip',
      span: 'b-7',
      viz: 'mem'
    },
    {
      id: 'skill-verilog',
      title: 'Verilog & SystemVerilog',
      tier: 'Basics (Learning)',
      description: 'Learning the basics of writing synthesizable RTL and simple testbenches to observe signal transitions and timing. Using Icarus Verilog to compile and simulate my code and GTKWave to view waveforms.',
      icon: 'i-wave',
      span: 'b-5',
      viz: 'wave'
    },
    {
      id: 'skill-python',
      title: 'Python',
      tier: 'Basics (Learning)',
      description: 'Learning the basics of Python scripting and simple data structures through coursework and practice.',
      icon: 'i-code',
      span: 'b-4',
      viz: 'bars'
    },
    {
      id: 'skill-linux',
      title: 'Linux (Ubuntu)',
      tier: 'Basics (Learning)',
      description: 'Using Ubuntu Linux. Learning shell commands, navigation, file permissions and simple shell scripts.',
      icon: 'i-terminal',
      span: 'b-4',
      viz: 'htop'
    },
    {
      id: 'skill-digital',
      title: 'Digital logic & state',
      tier: 'Studying',
      description: 'Studying the basics of combinational logic, FSMs, and sequential circuits as part of my coursework.',
      icon: 'i-cpu',
      span: 'b-4',
      viz: 'fsm'
    },
    {
      id: 'skill-git',
      title: 'Git & GitHub',
      tier: 'Using',
      description: 'Using Git and GitHub for version control and keeping my projects in repositories.',
      icon: 'i-branch',
      span: 'b-5',
      viz: 'git'
    },
    {
      id: 'skill-resolve',
      title: 'DaVinci Resolve',
      tier: 'Proficient',
      description: 'Video editing: cutting, colour grading and sound. I edit the way I code: structure first, then polish.',
      icon: 'i-film',
      span: 'b-7',
      viz: 'timeline'
    },
    {
      id: 'skill-tools',
      title: 'Arduino, Vivado, Tinkercad, Icarus Verilog & GTKWave',
      tier: 'Tools',
      description: 'Using Xilinx Vivado, Icarus Verilog and GTKWave for digital design and simulation. Arduino projects and Tinkercad simulation.',
      icon: 'i-sparkle',
      span: 'b-12',
      viz: 'tools',
      extraNote: 'Hardware & simulation tools: Arduino, Vivado, Tinkercad, Icarus Verilog & GTKWave.',
      toolTags: ['Arduino', 'Vivado', 'Tinkercad', 'Icarus', 'GTKWave']
    }
  ],
  buildsSection: {
    eyebrow: 'Builds',
    titleLine1: "Things I've built",
    titleLine2: "and what I'm building next.",
    lede: 'Hands-on prototypes and software tools built with peers and for everyday engineering study.',
    benchTitle: 'On the bench',
    benchSubtitle: 'Planned, not started'
  },
  projects: [
    {
      id: 'proj-study-notes',
      kicker: 'Personal project',
      title: 'AI-Assisted Study Notes App',
      description: 'An app that turns lecture transcripts into clean, organised notes. Built with AI-assisted coding in the Antigravity IDE and used daily for my own studies.',
      tags: ['Antigravity IDE', 'AI-assisted coding'],
      linkLabel: 'GitHub',
      linkUrl: 'https://github.com/tejeshnaik-eng/studytool',
      image: 'assets/lumina.webp',
      imageCaption: 'Lumina · Study Notes UI'
    }
  ],
  bench: [
    {
      id: 'bench-tang-nano',
      status: 'Planned (not started)',
      title: 'Planned: simple CPU on a Tang Nano 20K FPGA (board ordered)',
      description: 'Planning to build a simple CPU on a Tang Nano 20K FPGA board. The board has been ordered.',
      tags: ['Tang Nano 20K FPGA', 'Board ordered', 'Planned']
    }
  ],
  certificatesSection: {
    eyebrow: 'Certificates',
    titleLine1: 'Coursework',
    titleLine2: 'and hackathon',
    lede: 'Online coursework and hackathon participation. Kept compact in collapsible dropdowns.'
  },
  certificates: [
    {
      id: 'cert-vlsi',
      title: 'Fundamentals of Digital Design for VLSI Chip Design',
      issuer: 'L&T EduTech · Coursera',
      date: 'Aug 20, 2026',
      credentialId: 'DRTU9KIQR8JG',
      description: 'An introductory online course authorized by L&T EduTech on Coursera covering foundational digital design concepts.',
      topics: ['Digital Logic', 'CMOS Transistor Gates', 'Combinational & Sequential Logic'],
      verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/DRTU9KIQR8JG',
      pdfUrl: 'assets/certificates/digital-design-vlsi-coursera.pdf'
    },
    {
      id: 'cert-linux',
      title: 'Hands-on Introduction to Linux Commands and Shell Scripting',
      issuer: 'IBM Skills Network · Coursera',
      date: 'Aug 3, 2026',
      credentialId: '4KEVOGN4HCJV',
      description: 'An introductory online course authorized by IBM Skills Network on Coursera covering basic Linux commands and shell scripting.',
      topics: ['Linux CLI', 'Basic Shell Scripting', 'Pipes & Redirection'],
      verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/4KEVOGN4HCJV',
      pdfUrl: 'assets/certificates/linux-commands-coursera.pdf'
    },
    {
      id: 'cert-git',
      title: 'Getting Started with Git and GitHub',
      issuer: 'IBM · Coursera',
      date: 'Aug 5, 2026',
      credentialId: 'RSDQ9BWCON0D',
      description: 'An introductory online course authorized by IBM on Coursera covering basic Git version control and GitHub workflows.',
      topics: ['Git CLI', 'GitHub Workflows', 'Branching & Merging'],
      verifyUrl: 'https://www.coursera.org/account/accomplishments/verify/RSDQ9BWCON0D',
      pdfUrl: 'assets/certificates/git-github-coursera.pdf'
    },
    {
      id: 'cert-codefury',
      title: 'Participant, CodeFury hackathon, organised by IEEE UVCE',
      issuer: 'IEEE UVCE · UVCE, Bengaluru',
      date: '2nd Year, B.E. · Aug 21–23, 2026',
      credentialId: 'CodeFury 9.0 · Participant',
      description: 'Participant in the CodeFury 9.0 9th Annual National-Level Hackathon, organised by IEEE UVCE.',
      topics: ['Hackathon', 'Team Participation'],
      verifyUrl: '',
      pdfUrl: 'assets/certificates/codefury-9-participation.pdf'
    }
  ],
  academics: {
    eyebrow: 'Education & Background',
    titleLine1: 'UVCE',
    titleLine2: 'Bengaluru',
    lede: 'Formal education metrics, scholarship honors, and access to my one-page resume.',
    student: 'Tirumala Shrinivas Naik',
    degree: 'B.E. in Electronics & Communication Engineering',
    institution: 'University Visvesvaraya College of Engineering (UVCE), Bengaluru',
    expectedGrad: 'Expected 2029',
    bio: 'Second-year undergraduate at UVCE focused on VLSI design, with interests in digital logic and computer architecture. Looking to join a college tech club to learn by building with a team.',
    metrics: [
      { value: '8.14', label: 'UVCE CGPA (B.E. ECE)' },
      { value: '97.0%', label: 'Class 12 (Pre-University)' },
      { value: '94.72%', label: 'Class 10 (Secondary)' }
    ],
    honorsTitle: 'Honors & Resume',
    honorsSubtitle: 'Recognitions and verified details from my resume.',
    honors: [
      'Jio Scholarship awardee',
      'Participant, CodeFury hackathon'
    ],
    toolsUsed: [
      'Arduino',
      'Xilinx Vivado',
      'Tinkercad',
      'Icarus Verilog',
      'GTKWave',
      'Ubuntu Linux command line',
      'Git and GitHub',
      'DaVinci Resolve'
    ]
  },
  roadmapSection: {
    eyebrow: 'Roadmap (not started)',
    titleLine1: 'Learning roadmap.',
    titleLine2: 'Planned, not started.',
    lede: 'Topics and concepts I plan to learn as I advance through my engineering degree.'
  },
  roadmap: [
    {
      id: 'col-foundations',
      title: '01 · Planned foundations',
      subtitle: 'roadmap (not started)',
      highlight: true,
      items: [
        {
          title: 'CMOS & digital logic (Planned)',
          description: 'Transistors, logic delay, power, and basic timing concepts.'
        },
        {
          title: 'RTL design habits (Planned)',
          description: 'Reset strategies, synchronous FIFOs, and pipelining concepts.'
        }
      ]
    },
    {
      id: 'col-practice',
      title: '02 · Planned practice',
      subtitle: 'roadmap (not started)',
      highlight: false,
      items: [
        {
          title: 'SystemVerilog & verification (Planned)',
          description: 'Planning to study testbenches, assertions, and verification concepts.'
        },
        {
          title: 'Small CPU on Tang Nano 20K FPGA (Planned)',
          description: 'Board ordered; planning to build a simple CPU core.'
        }
      ]
    },
    {
      id: 'col-implementation',
      title: '03 · Planned implementation',
      subtitle: 'roadmap (not started)',
      highlight: false,
      items: [
        {
          title: 'STA & physical design (Planned)',
          description: 'Timing constraints, clock tree synthesis, and placement concepts.'
        },
        {
          title: 'RTL to GDS flow (Planned)',
          description: 'Exploring open-source OpenLane and OpenROAD flows, studying power-performance-area trade-offs.'
        }
      ]
    }
  ],
  contact: {
    headingLine1: "Let's",
    headingLine2: 'connect.',
    subtitle: 'Open to conversations about digital design, student projects, and collaborative college tech club builds.'
  },
  customWidgets: []
};
