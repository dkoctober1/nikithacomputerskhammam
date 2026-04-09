export const courseCategories = ["All", "Programming", "Database & IT", "Design & Media", "Finance & Office", "Engineering & Professional"];

export const courses = [
  {
    id: 1,
    title: "C",
    category: "Programming",
    icon: "code",
    description: "Learn the fundamentals of procedural programming with C.",
    questions: [
      { q: "What is the extension of a C source file?", options: [".c", ".cpp", ".java", ".py"], answer: ".c" },
      { q: "Which function is the entry point of a C program?", options: ["start()", "main()", "run()", "init()"], answer: "main()" },
      { q: "What is the size of an int in C?", options: ["2 or 4 bytes", "1 byte", "8 bytes", "Depends on OS/compiler"], answer: "Depends on OS/compiler" },
      { q: "Which symbol is used for logical AND?", options: ["&&", "||", "!", "&"], answer: "&&" },
      { q: "What does `printf` do?", options: ["Prints to console", "Reads input", "Exits program", "Clears screen"], answer: "Prints to console" }
    ]
  },
  {
    id: 2,
    title: "C++",
    category: "Programming",
    icon: "braces",
    description: "Master object-oriented programming concepts with C++.",
    questions: [
      { q: "Who created C++?", options: ["Bjarne Stroustrup", "Dennis Ritchie", "James Gosling", "Guido van Rossum"], answer: "Bjarne Stroustrup" },
      { q: "Which operator is used to access object members?", options: [".", "->", "Both", "None"], answer: "Both" },
      { q: "What does OOP stand for?", options: ["Object-Oriented Programming", "Online Operator Protocol", "Overloaded Option Process", "None"], answer: "Object-Oriented Programming" },
      { q: "Which loop guarantees execution at least once?", options: ["for", "while", "do-while", "foreach"], answer: "do-while" },
      { q: "What is a constructor?", options: ["A function to destroy objects", "A function to initialize objects", "A keyword", "A data type"], answer: "A function to initialize objects" }
    ]
  },
  {
    id: 3,
    title: "Java",
    category: "Programming",
    icon: "coffee",
    description: "Write once, run anywhere. Learn enterprise-level Java.",
    questions: [
      { q: "Which keyword is used to inherit a class in Java?", options: ["implements", "extends", "inherits", "super"], answer: "extends" },
      { q: "What is the default value of a boolean variable in Java?", options: ["true", "false", "0", "null"], answer: "false" },
      { q: "Is Java platform-independent?", options: ["Yes", "No", "Only on Windows", "Only on Linux"], answer: "Yes" },
      { q: "Which method is used to find the length of a string?", options: ["getSize()", "length()", "len()", "size()"], answer: "length()" },
      { q: "What does JVM stand for?", options: ["Java Variable Machine", "Java Virtual Machine", "Java Visual Machine", "None"], answer: "Java Virtual Machine" }
    ]
  },
  {
    id: 4,
    title: "Python",
    category: "Programming",
    icon: "terminal",
    description: "Versatile and easy-to-learn language for web, AI, and scripts.",
    questions: [
      { q: "How do you define a function in Python?", options: ["function()", "def my_func():", "func()", "declare()"], answer: "def my_func():" },
      { q: "Which of these is a Python List?", options: ["{1, 2, 3}", "[1, 2, 3]", "(1, 2, 3)", "<1, 2, 3>"], answer: "[1, 2, 3]" },
      { q: "What keyword is used for throwing exceptions?", options: ["throw", "raise", "catch", "try"], answer: "raise" },
      { q: "Is Python dynamically typed?", options: ["Yes", "No", "Depends on OS", "Sometimes"], answer: "Yes" },
      { q: "How to output to console?", options: ["print()", "echo", "console.log()", "System.out"], answer: "print()" }
    ]
  },
  {
    id: 5,
    title: "Dot NET",
    category: "Programming",
    icon: "layers",
    description: "Build robust applications using the Microsoft .NET framework.",
    questions: [
      { q: "Which language is primarily used with .NET?", options: ["Java", "C#", "Python", "C++"], answer: "C#" },
      { q: "What does CLR stand for?", options: ["Common Language Runtime", "C Library Runtime", "Code Link Register", "None"], answer: "Common Language Runtime" },
      { q: "Is .NET Core cross-platform?", options: ["Yes", "No", "Only Web", "Only Desktop"], answer: "Yes" },
      { q: "Which framework is used for web apps in .NET?", options: ["Windows Forms", "WPF", "ASP.NET", "Xamarin"], answer: "ASP.NET" },
      { q: "What is NuGet?", options: ["A compiler", "A package manager", "A database", "An IDE"], answer: "A package manager" }
    ]
  },
  {
    id: 6,
    title: "Oracle SQL",
    category: "Database & IT",
    icon: "database",
    description: "Learn to query, manage, and manipulate relational databases.",
    questions: [
      { q: "What does SQL stand for?", options: ["Structured Query Language", "Simple Query List", "System Query Log", "Structured Question Language"], answer: "Structured Query Language" },
      { q: "Which command is used to retrieve data?", options: ["GET", "EXTRACT", "SELECT", "PULL"], answer: "SELECT" },
      { q: "Which clause filters rows?", options: ["ORDER BY", "WHERE", "GROUP BY", "SELECT"], answer: "WHERE" },
      { q: "What is a Primary Key?", options: ["A non-unique identifier", "A unique identifier for a row", "A foreign key", "A table schema"], answer: "A unique identifier for a row" },
      { q: "Which statement alters a table structure?", options: ["CHANGE TABLE", "MODIFY TABLE", "ALTER TABLE", "UPDATE TABLE"], answer: "ALTER TABLE" }
    ]
  },
  {
    id: 7,
    title: "Oracle DBA",
    category: "Database & IT",
    icon: "server",
    description: "Administrate, backup, and tune Enterprise Oracle Databases.",
    questions: [
      { q: "What does DBA stand for?", options: ["Database Analyst", "Database Administrator", "Data Business Agent", "None"], answer: "Database Administrator" },
      { q: "Which file stores the database configuration at startup?", options: ["pfile/spfile", "control file", "data file", "redo log"], answer: "pfile/spfile" },
      { q: "What is RMAN used for?", options: ["Querying", "Backup and Recovery", "User Management", "Networking"], answer: "Backup and Recovery" },
      { q: "What dictates the memory structure of an Oracle instance?", options: ["SGA", "PGA", "Both SGA and PGA", "CPU"], answer: "Both SGA and PGA" },
      { q: "Which process writes modified buffers to disk?", options: ["PMON", "SMON", "DBWn", "LGWR"], answer: "DBWn" }
    ]
  },
  {
    id: 8,
    title: "CCNA",
    category: "Database & IT",
    icon: "network",
    description: "Cisco Certified Network Associate routing and switching.",
    questions: [
      { q: "What does LAN stand for?", options: ["Local Area Network", "Large Area Network", "Link Address Network", "Logical Area Network"], answer: "Local Area Network" },
      { q: "Which OSI layer does a router operate on?", options: ["Layer 1", "Layer 2", "Layer 3", "Layer 4"], answer: "Layer 3" },
      { q: "What is the standard port for HTTP?", options: ["80", "443", "21", "22"], answer: "80" },
      { q: "What protocol resolves IP addresses to MAC addresses?", options: ["DNS", "DHCP", "ARP", "BGP"], answer: "ARP" },
      { q: "In IPv4, how many bits is an IP address?", options: ["16", "32", "64", "128"], answer: "32" }
    ]
  },
  {
    id: 9,
    title: "Photoshop",
    category: "Design & Media",
    icon: "image",
    description: "Industry-standard raster graphics and photo editing tool.",
    questions: [
      { q: "Who developed Photoshop?", options: ["Corel", "Apple", "Adobe", "Microsoft"], answer: "Adobe" },
      { q: "Which shortcut creates a new layer?", options: ["Ctrl+N", "Ctrl+Shift+N", "Alt+L", "Ctrl+L"], answer: "Ctrl+Shift+N" },
      { q: "What is the native Photoshop file format?", options: [".jpg", ".png", ".psd", ".pdf"], answer: ".psd" },
      { q: "Which tool removes blemishes from photos?", options: ["Eraser Tool", "Spot Healing Brush Tool", "Pen Tool", "Marquee Tool"], answer: "Spot Healing Brush Tool" },
      { q: "What does DPI stand for?", options: ["Dots Per Inch", "Data Per Inch", "Digital Pixels Inside", "Draw Per Inch"], answer: "Dots Per Inch" }
    ]
  },
  {
    id: 10,
    title: "Graphics",
    category: "Design & Media",
    icon: "pen-tool",
    description: "Core graphic design principles and vector illustration.",
    questions: [
      { q: "What does RGB stand for?", options: ["Red, Green, Blue", "Red, Gray, Black", "Row, Grid, Box", "None"], answer: "Red, Green, Blue" },
      { q: "Which software is famous for vector graphics?", options: ["Photoshop", "Premiere", "Illustrator", "After Effects"], answer: "Illustrator" },
      { q: "What is typography?", options: ["Study of maps", "Art of arranging type", "Color theory", "Photography"], answer: "Art of arranging type" },
      { q: "What is a hex code used for?", options: ["Shapes", "Colors", "Fonts", "Layouts"], answer: "Colors" },
      { q: "Which color model is best for print?", options: ["RGB", "CMYK", "HSL", "HEX"], answer: "CMYK" }
    ]
  },
  {
    id: 11,
    title: "Multimedia",
    category: "Design & Media",
    icon: "video",
    description: "Video editing, animation, and comprehensive digital media.",
    questions: [
      { q: "What does an FPS setting control?", options: ["Frames Per Second", "Files Per Second", "Format Per Size", "Flash Player Speed"], answer: "Frames Per Second" },
      { q: "Which term describes moving images in sequence?", options: ["Vector", "Raster", "Animation", "Typography"], answer: "Animation" },
      { q: "Which audio format is uncompressed?", options: ["MP3", "WAV", "AAC", "OGG"], answer: "WAV" },
      { q: "What is the process of generating the final video called?", options: ["Compiling", "Rendering", "Drafting", "Exporting"], answer: "Rendering" },
      { q: "Which software is standard for visual effects?", options: ["Audition", "InDesign", "After Effects", "Word"], answer: "After Effects" }
    ]
  },
  {
    id: 12,
    title: "Tally GST",
    category: "Finance & Office",
    icon: "calculator",
    description: "Accounting software mastery with comprehensive GST integration.",
    questions: [
      { q: "What is Tally primarily used for?", options: ["Video Editing", "Accounting", "Programming", "Networking"], answer: "Accounting" },
      { q: "What does GST stand for?", options: ["Goods and Services Tax", "General Sales Tax", "Global Standard Task", "None"], answer: "Goods and Services Tax" },
      { q: "Which shortcut opens the Company Info menu?", options: ["F1", "Alt+F3", "Ctrl+C", "Esc"], answer: "Alt+F3" },
      { q: "Is Tally ERP 9 capable of payroll management?", options: ["Yes", "No", "Only in old versions", "Only with plugins"], answer: "Yes" },
      { q: "What is a Ledger in Tally?", options: ["A hardware device", "An account head", "A report", "A tax slab"], answer: "An account head" }
    ]
  },
  {
    id: 13,
    title: "Data Entry",
    category: "Finance & Office",
    icon: "keyboard",
    description: "Fast typing, data processing, and spreadsheet management.",
    questions: [
      { q: "Which software is best for spreadsheet data entry?", options: ["MS Word", "MS Excel", "MS Paint", "Notepad"], answer: "MS Excel" },
      { q: "What is the shortcut to save a document?", options: ["Ctrl+S", "Ctrl+V", "Ctrl+C", "Alt+S"], answer: "Ctrl+S" },
      { q: "What is alphanumeric data?", options: ["Only letters", "Only numbers", "Letters and numbers", "Images"], answer: "Letters and numbers" },
      { q: "Which key moves the cursor to the next cell in Excel?", options: ["Space", "Tab", "Shift", "Ctrl"], answer: "Tab" },
      { q: "What is data validation?", options: ["Deleting data", "Checking data accuracy", "Encrypting data", "Printing data"], answer: "Checking data accuracy" }
    ]
  },
  {
    id: 14,
    title: "CATIA",
    category: "Engineering & Professional",
    icon: "box",
    description: "3D CAD design for mechanical engineering and architecture.",
    questions: [
      { q: "What does CAD stand for?", options: ["Computer Aided Design", "Calculated Area Drafting", "Core Architecture Dynamics", "None"], answer: "Computer Aided Design" },
      { q: "Who developed CATIA?", options: ["Autodesk", "Dassault Systèmes", "Siemens", "PTC"], answer: "Dassault Systèmes" },
      { q: "Is CATIA used in the aerospace industry?", options: ["Yes", "No", "Rarely", "Only for 2D"], answer: "Yes" },
      { q: "What is Parametric Modeling?", options: ["Designing with parameters/dimensions", "Designing without software", "Only drawing lines", "None"], answer: "Designing with parameters/dimensions" },
      { q: "Which environment in CATIA is used for 2D drafting?", options: ["Part Design", "Assembly Design", "Drafting", "Generative Shape Design"], answer: "Drafting" }
    ]
  },
  {
    id: 15,
    title: "SAP",
    category: "Engineering & Professional",
    icon: "bar-chart",
    description: "Enterprise Resource Planning system operations and workflows.",
    questions: [
      { q: "What does SAP stand for?", options: ["Systems, Applications, and Products", "Software Analysis Protocol", "Standard Application Process", "None"], answer: "Systems, Applications, and Products" },
      { q: "Which of these is an SAP module?", options: ["SAP FICO", "SAP HTML", "SAP CSS", "SAP HTTP"], answer: "SAP FICO" },
      { q: "What language is SAP primarily written in?", options: ["Java", "ABAP", "Python", "C++"], answer: "ABAP" },
      { q: "What is an ERP?", options: ["Enterprise Resource Planning", "External Router Protocol", "Entity Relationship Process", "None"], answer: "Enterprise Resource Planning" },
      { q: "Is SAP a relational database software?", options: ["Yes, only a database", "No, it's an ERP system", "It is an operating system", "None"], answer: "No, it's an ERP system" }
    ]
  }
];
