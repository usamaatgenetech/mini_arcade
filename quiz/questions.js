// IT Quiz Questions Database - 50 Questions
const QUESTIONS = [
    // Easy Questions (1-20)
    {
        id: 1,
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"],
        correct: 0,
        difficulty: "easy"
    },
    {
        id: 2,
        question: "Which programming language is known as the 'language of the web'?",
        options: ["Python", "JavaScript", "Java", "C++"],
        correct: 1,
        difficulty: "easy"
    },
    {
        id: 3,
        question: "What does CSS stand for?",
        options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"],
        correct: 1,
        difficulty: "easy"
    },
    {
        id: 4,
        question: "Which of the following is a NoSQL database?",
        options: ["MySQL", "PostgreSQL", "MongoDB", "Oracle"],
        correct: 2,
        difficulty: "easy"
    },
    {
        id: 5,
        question: "What does API stand for?",
        options: ["Application Programming Interface", "Advanced Programming Interface", "Application Process Interface", "Advanced Process Interface"],
        correct: 0,
        difficulty: "easy"
    },
    {
        id: 6,
        question: "Which company developed Java?",
        options: ["Microsoft", "Apple", "Sun Microsystems", "Google"],
        correct: 2,
        difficulty: "easy"
    },
    {
        id: 7,
        question: "What is the most popular version control system?",
        options: ["SVN", "Git", "Mercurial", "Perforce"],
        correct: 1,
        difficulty: "easy"
    },
    {
        id: 8,
        question: "Which protocol is used for secure web communication?",
        options: ["HTTP", "FTP", "HTTPS", "SMTP"],
        correct: 2,
        difficulty: "easy"
    },
    {
        id: 9,
        question: "What does SQL stand for?",
        options: ["Structured Query Language", "Simple Query Language", "Standard Query Language", "Strong Query Language"],
        correct: 0,
        difficulty: "easy"
    },
    {
        id: 10,
        question: "Which of these is a frontend framework?",
        options: ["Django", "React", "Flask", "Spring"],
        correct: 1,
        difficulty: "easy"
    },
    {
        id: 11,
        question: "What does JSON stand for?",
        options: ["JavaScript Object Notation", "Java Standard Object Notation", "JavaScript Online Notation", "Java Serialized Object Notation"],
        correct: 0,
        difficulty: "easy"
    },
    {
        id: 12,
        question: "Which language is primarily used for data science?",
        options: ["JavaScript", "Ruby", "Python", "Go"],
        correct: 2,
        difficulty: "easy"
    },
    {
        id: 13,
        question: "What is the purpose of a firewall?",
        options: ["Store data", "Protect network from unauthorized access", "Speed up internet", "Manage databases"],
        correct: 1,
        difficulty: "easy"
    },
    {
        id: 14,
        question: "Which of these is a relational database?",
        options: ["MongoDB", "Redis", "MySQL", "Cassandra"],
        correct: 2,
        difficulty: "easy"
    },
    {
        id: 15,
        question: "What does IDE stand for?",
        options: ["Integrated Development Environment", "Internet Development Engine", "Integrated Design Engine", "Internet Design Environment"],
        correct: 0,
        difficulty: "easy"
    },
    {
        id: 16,
        question: "Which company created Python?",
        options: ["Guido van Rossum", "Microsoft", "Google", "Apple"],
        correct: 0,
        difficulty: "easy"
    },
    {
        id: 17,
        question: "What is the default port for HTTP?",
        options: ["8080", "443", "80", "3306"],
        correct: 2,
        difficulty: "easy"
    },
    {
        id: 18,
        question: "Which of these is a backend framework?",
        options: ["React", "Vue", "Django", "Angular"],
        correct: 2,
        difficulty: "easy"
    },
    {
        id: 19,
        question: "What does RAM stand for?",
        options: ["Random Access Memory", "Read Access Memory", "Rapid Access Memory", "Runtime Access Memory"],
        correct: 0,
        difficulty: "easy"
    },
    {
        id: 20,
        question: "Which protocol is used for sending emails?",
        options: ["HTTP", "FTP", "SMTP", "DNS"],
        correct: 2,
        difficulty: "easy"
    },

    // Medium Questions (21-40)
    {
        id: 21,
        question: "What is the time complexity of binary search?",
        options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
        correct: 1,
        difficulty: "medium"
    },
    {
        id: 22,
        question: "Which design pattern is used to create objects without specifying their exact classes?",
        options: ["Singleton", "Factory", "Observer", "Adapter"],
        correct: 1,
        difficulty: "medium"
    },
    {
        id: 23,
        question: "What does REST stand for?",
        options: ["Representational State Transfer", "Remote Execution State Transfer", "Reliable Service Transfer", "Resource Exchange Standard Transfer"],
        correct: 0,
        difficulty: "medium"
    },
    {
        id: 24,
        question: "Which of these is a containerization platform?",
        options: ["Kubernetes", "Docker", "Jenkins", "Git"],
        correct: 1,
        difficulty: "medium"
    },
    {
        id: 25,
        question: "What is the purpose of an index in a database?",
        options: ["Store metadata", "Speed up query performance", "Encrypt data", "Backup data"],
        correct: 1,
        difficulty: "medium"
    },
    {
        id: 26,
        question: "Which sorting algorithm has the best average time complexity?",
        options: ["Bubble Sort", "Quick Sort", "Insertion Sort", "Selection Sort"],
        correct: 1,
        difficulty: "medium"
    },
    {
        id: 27,
        question: "What does CRUD stand for?",
        options: ["Create, Read, Update, Delete", "Code, Run, Use, Deploy", "Compile, Run, Update, Debug", "Create, Retrieve, Update, Destroy"],
        correct: 0,
        difficulty: "medium"
    },
    {
        id: 28,
        question: "Which of these is a NoSQL database management system?",
        options: ["Oracle", "PostgreSQL", "Cassandra", "SQL Server"],
        correct: 2,
        difficulty: "medium"
    },
    {
        id: 29,
        question: "What is the main purpose of middleware in web applications?",
        options: ["Store data", "Process requests between client and server", "Display UI", "Manage databases"],
        correct: 1,
        difficulty: "medium"
    },
    {
        id: 30,
        question: "Which HTTP method is used to retrieve data?",
        options: ["POST", "GET", "PUT", "DELETE"],
        correct: 1,
        difficulty: "medium"
    },
    {
        id: 31,
        question: "What does AJAX stand for?",
        options: ["Asynchronous JavaScript and XML", "Advanced JavaScript and XML", "Asynchronous Java and XML", "Advanced Java and XML"],
        correct: 0,
        difficulty: "medium"
    },
    {
        id: 32,
        question: "Which of these is a machine learning library?",
        options: ["Django", "TensorFlow", "Flask", "FastAPI"],
        correct: 1,
        difficulty: "medium"
    },
    {
        id: 33,
        question: "What is the purpose of a load balancer?",
        options: ["Encrypt data", "Distribute traffic across servers", "Manage databases", "Store backups"],
        correct: 1,
        difficulty: "medium"
    },
    {
        id: 34,
        question: "Which of these is a cloud computing platform?",
        options: ["Docker", "AWS", "Git", "Jenkins"],
        correct: 1,
        difficulty: "medium"
    },
    {
        id: 35,
        question: "What does OAuth stand for?",
        options: ["Open Authentication", "Open Authorization", "Open Access Token", "Open Account Token"],
        correct: 1,
        difficulty: "medium"
    },
    {
        id: 36,
        question: "Which data structure uses LIFO principle?",
        options: ["Queue", "Stack", "Array", "Linked List"],
        correct: 1,
        difficulty: "medium"
    },
    {
        id: 37,
        question: "What is the main advantage of using microservices?",
        options: ["Faster development", "Scalability and flexibility", "Lower cost", "Better security"],
        correct: 1,
        difficulty: "medium"
    },
    {
        id: 38,
        question: "Which of these is a web server software?",
        options: ["Python", "Apache", "JavaScript", "Ruby"],
        correct: 1,
        difficulty: "medium"
    },
    {
        id: 39,
        question: "What does MVC stand for?",
        options: ["Model View Controller", "Model Virtual Component", "Main View Component", "Multiple View Controller"],
        correct: 0,
        difficulty: "medium"
    },
    {
        id: 40,
        question: "Which of these is a testing framework?",
        options: ["React", "Jest", "Vue", "Angular"],
        correct: 1,
        difficulty: "medium"
    },

    // Hard Questions (41-60)
    {
        id: 41,
        question: "What is the time complexity of the worst-case scenario in quicksort?",
        options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"],
        correct: 1,
        difficulty: "hard"
    },
    {
        id: 42,
        question: "Which of these is a consensus algorithm used in blockchain?",
        options: ["Dijkstra", "Proof of Work", "Bubble Sort", "Binary Search"],
        correct: 1,
        difficulty: "hard"
    },
    {
        id: 43,
        question: "What does CAP theorem stand for?",
        options: ["Consistency, Availability, Partition tolerance", "Cache, API, Protocol", "Cluster, Authentication, Performance", "Code, Algorithm, Process"],
        correct: 0,
        difficulty: "hard"
    },
    {
        id: 44,
        question: "Which of these is a message queue system?",
        options: ["Redis", "RabbitMQ", "PostgreSQL", "MongoDB"],
        correct: 1,
        difficulty: "hard"
    },
    {
        id: 45,
        question: "What is the purpose of a CDN?",
        options: ["Encrypt data", "Distribute content globally for faster delivery", "Manage databases", "Monitor system performance"],
        correct: 1,
        difficulty: "hard"
    },
    {
        id: 46,
        question: "Which of these is a container orchestration platform?",
        options: ["Docker", "Kubernetes", "Git", "Jenkins"],
        correct: 1,
        difficulty: "hard"
    },
    {
        id: 47,
        question: "What does SOLID stand for in software design?",
        options: ["Single responsibility, Open/closed, Liskov substitution, Interface segregation, Dependency inversion", "System, Object, Logic, Interface, Design", "Structured, Object, Language, Interface, Data", "Software, Organization, Logic, Integration, Development"],
        correct: 0,
        difficulty: "hard"
    },
    {
        id: 48,
        question: "Which of these is a distributed computing framework?",
        options: ["React", "Apache Spark", "Vue", "Angular"],
        correct: 1,
        difficulty: "hard"
    },
    {
        id: 49,
        question: "What is the main purpose of a reverse proxy?",
        options: ["Store data", "Hide backend servers and improve performance", "Encrypt data", "Manage databases"],
        correct: 1,
        difficulty: "hard"
    },
    {
        id: 50,
        question: "Which of these is a graph database?",
        options: ["MySQL", "Neo4j", "PostgreSQL", "MongoDB"],
        correct: 1,
        difficulty: "hard"
    },
    {
        id: 51,
        question: "What does CORS stand for?",
        options: ["Cross-Origin Resource Sharing", "Cross-Origin Request Security", "Cross-Origin Response System", "Cross-Origin Resource Security"],
        correct: 0,
        difficulty: "hard"
    },
    {
        id: 52,
        question: "Which of these is a service mesh?",
        options: ["Docker", "Istio", "Kubernetes", "Jenkins"],
        correct: 1,
        difficulty: "hard"
    },
    {
        id: 53,
        question: "What is the purpose of database normalization?",
        options: ["Speed up queries", "Reduce data redundancy and improve integrity", "Encrypt data", "Backup data"],
        correct: 1,
        difficulty: "hard"
    },
    {
        id: 54,
        question: "Which of these is a CI/CD tool?",
        options: ["React", "Jenkins", "Vue", "Angular"],
        correct: 1,
        difficulty: "hard"
    },
    {
        id: 55,
        question: "What does JWT stand for?",
        options: ["Java Web Token", "JSON Web Token", "JavaScript Web Token", "Java Web Technology"],
        correct: 1,
        difficulty: "hard"
    },
    {
        id: 56,
        question: "Which of these is a graph traversal algorithm?",
        options: ["Quick Sort", "Depth-First Search", "Bubble Sort", "Linear Search"],
        correct: 1,
        difficulty: "hard"
    },
    {
        id: 57,
        question: "What is the main advantage of using caching?",
        options: ["Reduce database load and improve response time", "Store more data", "Increase security", "Improve UI"],
        correct: 0,
        difficulty: "hard"
    },
    {
        id: 58,
        question: "Which of these is an event-driven architecture pattern?",
        options: ["MVC", "MVVM", "Event Sourcing", "Layered"],
        correct: 2,
        difficulty: "hard"
    },
    {
        id: 59,
        question: "What does ACID stand for in database transactions?",
        options: ["Atomicity, Consistency, Isolation, Durability", "Access, Control, Index, Data", "Asynchronous, Concurrent, Isolated, Distributed", "Availability, Consistency, Integrity, Deployment"],
        correct: 0,
        difficulty: "hard"
    },
    {
        id: 60,
        question: "Which of these is a serverless computing platform?",
        options: ["Docker", "AWS Lambda", "Kubernetes", "Jenkins"],
        correct: 1,
        difficulty: "hard"
    }
];
