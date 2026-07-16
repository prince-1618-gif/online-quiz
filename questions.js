// Quiz Data Object containing questions for different subjects
const quizData = {
    "prog-meth": [
        {
            question: "What is the primary goal of the Requirement Analysis phase in SDLC?",
            options: ["To write code", "To design the system architecture", "To understand and document user needs", "To test the application"],
            answer: 2
        },
        {
            question: "Which model is also called the linear-sequential life cycle model?",
            options: ["Spiral Model", "Waterfall Model", "Agile Model", "V-Model"],
            answer: 1
        },
        {
            question: "Which of these is a diagram that represents a workflow or process?",
            options: ["Flowchart", "Use Case Diagram", "Sequence Diagram", "Class Diagram"],
            answer: 0
        },
        {
            question: "What does SDLC stand for?",
            options: ["Software Development Life Cycle", "System Design Life Cycle", "Software Design Life Cycle", "System Development Life Cycle"],
            answer: 0
        },
        {
            question: "In which phase is the feasibility study conducted?",
            options: ["Design", "Coding", "Planning", "Testing"],
            answer: 2
        },
        {
            question: "Which of the following is a non-functional requirement?",
            options: ["User can log in", "System should be secure", "User can view reports", "User can add items to cart"],
            answer: 1
        },
        {
            question: "Agile Software Development is based on:",
            options: ["Iterative and Incremental development", "Linear development", "Sequential development", "Big Bang model"],
            answer: 0
        },
        {
            question: "What is the main purpose of a Use Case Diagram?",
            options: ["To show the flow of data", "To model the system's behavior from a user's perspective", "To describe the database structure", "To show the deployment of components"],
            answer: 1
        },
        {
            question: "Black box testing focuses on:",
            options: ["The internal logic of the software", "The functionality of the software without looking at the internal code", "The code structure", "Code coverage"],
            answer: 1
        },
        {
            question: "What is 'refactoring'?",
            options: ["Adding new features", "Fixing bugs", "Restructuring existing computer code without changing its external behavior", "Writing documentation"],
            answer: 2
        },
        {
            question: "What is the first step in the software development life cycle?",
            options: ["System Design", "Coding", "System Analysis", "Preliminary Investigation and Planning"],
            answer: 3
        },
        {
            question: "Which of the following is a white box testing technique?",
            options: ["Boundary Value Analysis", "Equivalence Partitioning", "State Transition Testing", "Statement Coverage"],
            answer: 3
        },
        {
            question: "The process of finding and fixing errors in a program is called:",
            options: ["Debugging", "Compiling", "Executing", "Linking"],
            answer: 0
        },
        {
            question: "What is pseudocode?",
            options: ["Machine code", "A compiled language", "An informal high-level description of an algorithm", "A visual diagram"],
            answer: 2
        },
        {
            question: "Which design approach starts from the big picture and breaks it down?",
            options: ["Bottom-Up Design", "Top-Down Design", "Agile Design", "Spiral Design"],
            answer: 1
        },
        {
            question: "A translator that converts a high-level language into machine language line by line is called a(n):",
            options: ["Compiler", "Interpreter", "Assembler", "Linker"],
            answer: 1
        },
        {
            question: "Which symbol is used for decision making in a flowchart?",
            options: ["Oval (Terminator)", "Rectangle (Process)", "Diamond (Decision)", "Parallelogram (Input/Output)"],
            answer: 2
        },
        {
            question: "Structured programming primarily emphasizes:",
            options: ["Using GOTO statements", "Breaking down problems into smaller, manageable modules", "Using global variables extensively", "Object-oriented concepts"],
            answer: 1
        },
        {
            question: "Which of the following is NOT a phase of the Waterfall model?",
            options: ["Requirement Analysis", "Design", "Prototyping", "Maintenance"],
            answer: 2
        },
        {
            question: "What is a 'sprint' in the context of Scrum?",
            options: ["A long-term plan", "A short, time-boxed period during which a specific part of the product is created", "A type of bug", "A daily meeting"],
            answer: 1
        },
        {
            question: "Which diagram shows the interaction between objects over time?",
            options: ["Class Diagram", "Sequence Diagram", "Activity Diagram", "State Diagram"],
            answer: 1
        },
        {
            question: "What is the purpose of integration testing?",
            options: ["To test individual components", "To test the interface between components", "To test the whole system", "To test user acceptance"],
            answer: 1
        },
        {
            question: "A variable that is visible only within the function it is declared in is called a:",
            options: ["Global variable", "Local variable", "Static variable", "Instance variable"],
            answer: 1
        },
        {
            question: "What is a syntax error?",
            options: ["An error in the logic of the program", "An error that occurs during runtime", "An error that violates the rules of the programming language", "An error in the user input"],
            answer: 2
        },
        {
            question: "Which of these is a version control system?",
            options: ["Git", "JIRA", "Docker", "Jenkins"],
            answer: 0
        },
        {
            question: "The 'M' in 'MVC' architecture stands for:",
            options: ["Module", "Model", "Method", "Middleware"],
            answer: 1
        },
        {
            question: "What is the primary characteristic of the Spiral Model?",
            options: ["Linear progression", "Risk-driven approach", "Focus on user feedback", "Lack of documentation"],
            answer: 1
        },
        {
            question: "Which testing level is performed by the end-user?",
            options: ["Unit Testing", "Integration Testing", "System Testing", "Acceptance Testing"],
            answer: 3
        },
        {
            question: "What is a 'bug' in software?",
            options: ["A feature", "A user requirement", "An error, flaw, or fault", "A security measure"],
            answer: 2
        },
        {
            question: "Which of these is a high-level programming language?",
            options: ["Assembly Language", "Machine Code", "Python", "Binary"],
            answer: 2
        },
        {
            question: "What does 'API' stand for?",
            options: ["Application Programming Interface", "Advanced Program Integration", "Application Process Interface", "Automated Programming Interface"],
            answer: 0
        },
        {
            question: "The 'DRY' principle in programming stands for:",
            options: ["Don't Repeat Yourself", "Do Repeat Yourself", "Don't Rush Your-code", "Define, Refine, Yield"],
            answer: 0
        },
        {
            question: "Which of the following is a characteristic of a good algorithm?",
            options: ["Ambiguity", "Infinite loops", "Well-defined inputs and outputs", "Complexity"],
            answer: 2
        },
        {
            question: "What is the purpose of a compiler?",
            options: ["To execute code line by line", "To convert the entire source code into machine code at once", "To find logical errors", "To manage memory"],
            answer: 1
        },
        {
            question: "What is 'alpha' testing?",
            options: ["Testing done by end-users at their own site", "Testing done by the internal development team", "Testing done by a third-party", "The final phase of testing"],
            answer: 1
        },
        {
            question: "Which of the following is NOT a programming paradigm?",
            options: ["Procedural", "Object-Oriented", "Functional", "Relational"],
            answer: 3
        },
        {
            question: "What is a flowchart symbol for a process?",
            options: ["Diamond", "Oval", "Rectangle", "Parallelogram"],
            answer: 2
        },
        {
            question: "What is the main goal of the 'Design' phase in SDLC?",
            options: ["To gather requirements", "To create a blueprint for the system", "To write code", "To deploy the system"],
            answer: 1
        }
    ],
    "oops": [
        {
            question: "Which concept of OOPS exposes only necessary information to the calling object?",
            options: ["Encapsulation", "Abstraction", "Polymorphism", "Inheritance"],
            answer: 0
        },
        {
            question: "Which OOPS concept binds data and methods together?",
            options: ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"],
            answer: 2
        },
        {
            question: "Which of the following is not a feature of OOPS?",
            options: ["Polymorphism", "Inheritance", "Pointers", "Encapsulation"],
            answer: 2
        },
        {
            question: "A class is a?",
            options: ["Primitive datatype", "Derived datatype", "User-defined datatype", "None of these"],
            answer: 2
        },
        {
            question: "What is 'this' pointer in C++?",
            options: ["A pointer to the class", "A pointer to the object itself", "A pointer to the base class", "A null pointer"],
            answer: 1
        },
        {
            question: "Which function is called automatically when an object is created?",
            options: ["Destructor", "Constructor", "Friend function", "Inline function"],
            answer: 1
        },
        {
            question: "Polymorphism allows?",
            options: ["Hiding data", "One interface, multiple methods", "Creating new classes", "Accessing private members"],
            answer: 1
        },
        {
            question: "Which of the following is a type of polymorphism?",
            options: ["Compile-time and Run-time", "Single and Multiple", "Simple and Complex", "Static and Dynamic"],
            answer: 0
        },
        {
            question: "Which access specifier makes members accessible only within the class?",
            options: ["Public", "Private", "Protected", "Default"],
            answer: 1
        },
        {
            question: "The mechanism of deriving a new class from an existing class is called?",
            options: ["Encapsulation", "Inheritance", "Abstraction", "Polymorphism"],
            answer: 1
        },
        {
            question: "Which of these is used to destroy an object?",
            options: ["Constructor", "Destructor", "Delete", "Free"],
            answer: 1
        },
        {
            question: "Function overloading is an example of?",
            options: ["Run-time polymorphism", "Compile-time polymorphism", "Inheritance", "Encapsulation"],
            answer: 1
        },
        {
            question: "A class with at least one pure virtual function is called?",
            options: ["Base Class", "Derived Class", "Abstract Class", "Virtual Class"],
            answer: 2
        },
        {
            question: "An object is an instance of a?",
            options: ["Method", "Class", "Variable", "Array"],
            answer: 1
        },
        {
            question: "Which keyword is used to implement inheritance in C++?",
            options: [": (colon)", "extends", "inherits", "implements"],
            answer: 0
        },
        {
            question: "What is a friend function?",
            options: ["A function that can access private members of a class", "A member function of a class", "A function in a derived class", "A virtual function"],
            answer: 0
        },
        {
            question: "Which operator is used for dynamic memory allocation in C++?",
            options: ["alloc", "new", "malloc", "create"],
            answer: 1
        },
        {
            question: "What is method overriding?",
            options: ["Defining a method in a subclass with the same name as in the superclass", "Having multiple methods with the same name but different parameters", "Hiding a method", "Making a method private"],
            answer: 0
        },
        {
            question: "The 'super' keyword is used to:",
            options: ["Call the constructor of the current class", "Call a method of the current class", "Call the constructor or method of the parent class", "Define a superclass"],
            answer: 2
        },
        {
            question: "Which of these is not a pillar of OOPS?",
            options: ["Encapsulation", "Inheritance", "Compilation", "Polymorphism"],
            answer: 2
        },
        {
            question: "What is a static member?",
            options: ["A member that belongs to the object", "A member that belongs to the class", "A member that cannot be changed", "A member that is created dynamically"],
            answer: 1
        },
        {
            question: "Which type of inheritance involves a class inheriting from more than one base class?",
            options: ["Single", "Multilevel", "Hierarchical", "Multiple"],
            answer: 3
        },
        {
            question: "What is the default access specifier for members of a class in C++?",
            options: ["public", "private", "protected", "default"],
            answer: 1
        },
        {
            question: "Which concept is used to implement late binding?",
            options: ["Static functions", "Virtual functions", "Friend functions", "Const functions"],
            answer: 1
        },
        {
            question: "An interface contains:",
            options: ["Only method definitions", "Only method declarations (abstract methods)", "Both definitions and declarations", "Only data members"],
            answer: 1
        },
        {
            question: "What is the diamond problem in inheritance?",
            options: ["Ambiguity caused by multiple inheritance from a common base class", "A problem with single inheritance", "A problem with memory leaks", "A problem with constructors"],
            answer: 0
        },
        {
            question: "Which of the following is an advantage of OOPS?",
            options: ["Code Reusability", "Slower execution", "Increased complexity", "Procedural approach"],
            answer: 0
        },
        {
            question: "What is an abstract method?",
            options: ["A method with a body", "A method without a body, declared in an abstract class", "A private method", "A static method"],
            answer: 1
        },
        {
            question: "Which OOPS concept is used to represent real-world entities?",
            options: ["Class", "Object", "Method", "Inheritance"],
            answer: 1
        },
        {
            question: "What is the role of a copy constructor?",
            options: ["To copy data from one object to another", "To create a new object", "To destroy an object", "To create a default object"],
            answer: 0
        },
        {
            question: "Which operator is used to deallocate memory in C++?",
            options: ["free", "remove", "delete", "dealloc"],
            answer: 2
        },
        {
            question: "In Java, all classes inherit from which class by default?",
            options: ["Main", "System", "Object", "Class"],
            answer: 2
        },
        {
            question: "What is 'final' keyword in Java used for?",
            options: ["To declare a constant", "To prevent inheritance", "To prevent method overriding", "All of the above"],
            answer: 3
        }
    ],
    "dsa": [
        {
            question: "Which data structure uses LIFO principle?",
            options: ["Queue", "Stack", "Tree", "Graph"],
            answer: 1
        },
        {
            question: "What is the time complexity of binary search?",
            options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"],
            answer: 1
        },
        {
            question: "What is the time complexity for adding an element to a hash table (average case)?",
            options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"],
            answer: 3
        },
        {
            question: "Which data structure uses FIFO principle?",
            options: ["Stack", "Queue", "Tree", "Graph"],
            answer: 1
        },
        {
            question: "Which of the following is a linear data structure?",
            options: ["Tree", "Graph", "Array", "BST"],
            answer: 2
        },
        {
            question: "A node in a doubly linked list has how many pointers?",
            options: ["0", "1", "2", "3"],
            answer: 2
        },
        {
            question: "The operation of inserting an element into a stack is called?",
            options: ["Pop", "Push", "Enqueue", "Dequeue"],
            answer: 1
        },
        {
            question: "Which sorting algorithm has the best average case time complexity?",
            options: ["Bubble Sort", "Insertion Sort", "Merge Sort", "Selection Sort"],
            answer: 2
        },
        {
            question: "Which of the following is a non-linear data structure?",
            options: ["Array", "Stack", "Queue", "Tree"],
            answer: 3
        },
        {
            question: "In a linked list, each node contains data and?",
            options: ["Index", "Pointer to next node", "Key", "Value"],
            answer: 1
        },
        {
            question: "Which data structure is used for recursion?",
            options: ["Queue", "Stack", "Linked List", "Tree"],
            answer: 1
        },
        {
            question: "What is the maximum number of nodes in a binary tree of height 'h'?",
            options: ["2^h - 1", "2^(h+1) - 1", "2^h", "h+1"],
            answer: 1
        },
        {
            question: "The height of a binary tree with 'n' nodes is at least?",
            options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"],
            answer: 1
        },
        {
            question: "Which traversal visits the root node last?",
            options: ["Inorder", "Preorder", "Postorder", "Level order"],
            answer: 2
        },
        {
            question: "The operation of removing an element from a queue is called?",
            options: ["Push", "Pop", "Enqueue", "Dequeue"],
            answer: 3
        },
        {
            question: "Which sorting algorithm is known for its 'divide and conquer' strategy?",
            options: ["Bubble Sort", "Insertion Sort", "Quick Sort", "Selection Sort"],
            answer: 2
        },
        {
            question: "A graph where every edge is directed is called a:",
            options: ["Undirected Graph", "Directed Graph (Digraph)", "Weighted Graph", "Connected Graph"],
            answer: 1
        },
        {
            question: "What is the worst-case time complexity of Bubble Sort?",
            options: ["O(n)", "O(log n)", "O(n^2)", "O(n log n)"],
            answer: 2
        },
        {
            question: "A binary tree where the value of each node is greater than all values in its left subtree and less than all values in its right subtree is called a:",
            options: ["Complete Binary Tree", "Full Binary Tree", "Binary Search Tree (BST)", "Heap"],
            answer: 2
        },
        {
            question: "Which data structure is ideal for implementing a priority queue?",
            options: ["Stack", "Array", "Heap", "Linked List"],
            answer: 2
        },
        {
            question: "What is a 'collision' in a hash table?",
            options: ["When two different keys map to the same index", "When the hash table is full", "When a key is not found", "When a key is deleted"],
            answer: 0
        },
        {
            question: "Which algorithm is used to find the shortest path in a weighted graph?",
            options: ["BFS", "DFS", "Dijkstra's Algorithm", "Prim's Algorithm"],
            answer: 2
        },
        {
            question: "The process of visiting each node in a tree is called:",
            options: ["Traversal", "Searching", "Sorting", "Insertion"],
            answer: 0
        },
        {
            question: "What is the time complexity of searching for an element in a balanced BST?",
            options: ["O(n)", "O(log n)", "O(1)", "O(n^2)"],
            answer: 1
        },
        {
            question: "A data structure where elements can be inserted or deleted at both ends is called a:",
            options: ["Queue", "Stack", "Deque (Double-ended queue)", "Priority Queue"],
            answer: 2
        },
        {
            question: "Which of these is a greedy algorithm?",
            options: ["Dijkstra's Algorithm", "Merge Sort", "Binary Search", "Depth First Search"],
            answer: 0
        },
        {
            question: "The number of edges connected to a vertex in a graph is called its:",
            options: ["Degree", "Path", "Cycle", "Weight"],
            answer: 0
        },
        {
            question: "Which traversal of a BST will produce a sorted list of elements?",
            options: ["Preorder", "Postorder", "Inorder", "Level order"],
            answer: 2
        },
        {
            question: "What is the main disadvantage of an array?",
            options: ["Slow access to elements", "Fixed size", "Difficult to sort", "Non-contiguous memory"],
            answer: 1
        },
        {
            question: "A circular linked list is a linked list where:",
            options: ["All nodes are connected in a circle", "The last node points to the first node", "It has a loop", "Nodes are stored in a circle"],
            answer: 1
        },
        {
            question: "Which data structure is used to implement a file system directory?",
            options: ["Stack", "Queue", "Tree", "Graph"],
            answer: 2
        },
        {
            question: "What is the space complexity of an algorithm?",
            options: ["The amount of time it takes to run", "The number of lines of code", "The amount of memory space it requires", "The number of inputs"],
            answer: 2
        },
        {
            question: "Which of the following is an example of dynamic programming?",
            options: ["Fibonacci sequence calculation", "Binary Search", "Bubble Sort", "Linear Search"],
            answer: 0
        }
    ],
    "java": [
        {
            question: "Which of these is not a Java feature?",
            options: ["Dynamic", "Architecture Neutral", "Use of pointers", "Object-oriented"],
            answer: 2
        },
        {
            question: "Which of these is a valid keyword in Java?",
            options: ["string", "Float", "interface", "unsigned"],
            answer: 2
        },
        {
            question: "What is the extension of compiled java classes?",
            options: [".txt", ".js", ".class", ".java"],
            answer: 2
        },
        {
            question: "Which keyword is used to define a constant in Java?",
            options: ["const", "final", "static", "volatile"],
            answer: 1
        },
        {
            question: "Which of these classes is the superclass of all other classes in Java?",
            options: ["System", "Object", "Main", "String"],
            answer: 1
        },
        {
            question: "Which method is the entry point of a Java program?",
            options: ["start()", "main()", "run()", "init()"],
            answer: 1
        },
        {
            question: "Java is a?",
            options: ["Platform dependent language", "Platform independent language", "Sequence dependent language", "None"],
            answer: 1
        },
        {
            question: "What is the default value of a boolean variable in Java?",
            options: ["true", "false", "0", "null"],
            answer: 1
        },
        {
            question: "Which of these is a primitive data type in Java?",
            options: ["String", "Array", "int", "Class"],
            answer: 2
        },
        {
            question: "Which keyword is used for inheritance in Java?",
            options: ["implements", "extends", "inherits", "super"],
            answer: 1
        },
        {
            question: "Which keyword is used to create an object in Java?",
            options: ["new", "create", "instanceof", "this"],
            answer: 0
        },
        {
            question: "Multiple inheritance in Java is achieved using?",
            options: ["Classes", "Interfaces", "Abstract Classes", "Arrays"],
            answer: 1
        },
        {
            question: "What is the size of int variable in Java?",
            options: ["8 bit", "16 bit", "32 bit", "64 bit"],
            answer: 2
        },
        {
            question: "Which package is imported by default in every Java program?",
            options: ["java.util", "java.io", "java.lang", "java.net"],
            answer: 2
        },
        {
            question: "Which exception is thrown when dividing by zero?",
            options: ["NullPointerException", "ArithmeticException", "NumberFormatException", "ArrayIndexOutOfBoundsException"],
            answer: 1
        },
        {
            question: "What is the use of the 'finally' block?",
            options: ["It is executed only when an exception occurs", "It is always executed whether an exception occurs or not", "It is used to throw an exception", "It is used to define a constant"],
            answer: 1
        },
        {
            question: "Which collection class allows duplicate elements?",
            options: ["HashSet", "ArrayList", "TreeSet", "HashMap"],
            answer: 1
        },
        {
            question: "What is the difference between '==' and '.equals()' for Strings?",
            options: ["There is no difference", "'==' compares object references, '.equals()' compares content", "'==' compares content, '.equals()' compares references", "Both are used for assignment"],
            answer: 1
        },
        {
            question: "Which of these is a checked exception?",
            options: ["ArithmeticException", "NullPointerException", "IOException", "ArrayIndexOutOfBoundsException"],
            answer: 2
        },
        {
            question: "What is a constructor in Java?",
            options: ["A method used to destroy an object", "A special method used to initialize an object", "A method that returns a value", "A static method"],
            answer: 1
        },
        {
            question: "Which of these is NOT a valid access modifier in Java?",
            options: ["public", "private", "protected", "friendly"],
            answer: 3
        },
        {
            question: "What does 'static' keyword mean when applied to a method?",
            options: ["The method can be called without creating an instance of the class", "The method can only be called from static methods", "The method cannot be overridden", "The method is final"],
            answer: 0
        },
        {
            question: "Which of the following is a mutable class in Java?",
            options: ["String", "Integer", "StringBuilder", "Long"],
            answer: 2
        },
        {
            question: "What is the purpose of the 'super' keyword?",
            options: ["To call the constructor of the current class", "To access members of the superclass", "To create a new instance", "To refer to the current object"],
            answer: 1
        },
        {
            question: "Which of these is used to handle exceptions?",
            options: ["try-catch block", "if-else block", "switch block", "for loop"],
            answer: 0
        },
        {
            question: "An interface in Java can contain:",
            options: ["Only abstract methods and constants", "Only concrete methods", "Constructors", "Instance variables"],
            answer: 0
        },
        {
            question: "What is garbage collection in Java?",
            options: ["A way to manually delete objects", "The automatic process of freeing memory by deleting unused objects", "A process to clean the project folder", "A type of exception"],
            answer: 1
        },
        {
            question: "Which method must be implemented by a class that implements the 'Runnable' interface?",
            options: ["start()", "execute()", "run()", "init()"],
            answer: 2
        },
        {
            question: "What is method overloading?",
            options: ["Defining a method in a subclass with the same signature", "Having multiple methods with the same name but different parameters in the same class", "Changing the return type of a method", "Hiding a method"],
            answer: 1
        },
        {
            question: "Which collection stores key-value pairs and does not allow duplicate keys?",
            options: ["ArrayList", "HashSet", "HashMap", "LinkedList"],
            answer: 2
        },
        {
            question: "What is an abstract class?",
            options: ["A class that cannot be instantiated", "A class that has only static methods", "A final class", "A class with a private constructor"],
            answer: 0
        },
        {
            question: "The 'instanceof' operator is used to:",
            options: ["Create an instance of a class", "Check if an object is an instance of a particular class or interface", "Compare two objects", "Delete an instance"],
            answer: 1
        },
        {
            question: "Which of these is a feature of Java 8?",
            options: ["Lambda Expressions", "Generics", "Enums", "Autoboxing"],
            answer: 0
        }
    ],
    "dbms": [
        {
            question: "What is the full form of SQL?",
            options: ["Structured Query List", "Structure Query Language", "Sample Query Language", "None of these"],
            answer: 1
        },
        {
            question: "Which of the following is a DML command?",
            options: ["CREATE", "ALTER", "INSERT", "DROP"],
            answer: 2
        },
        {
            question: "Which key uniquely identifies a record?",
            options: ["Primary Key", "Foreign Key", "Secondary Key", "None"],
            answer: 0
        },
        {
            question: "A collection of related data is called?",
            options: ["Information", "Database", "Metadata", "Field"],
            answer: 1
        },
        {
            question: "What does 'DDL' stand for?",
            options: ["Data Definition Language", "Data Distribution Language", "Data Description Language", "Data Duplication Language"],
            answer: 0
        },
        {
            question: "Which command is used to remove a table from the database?",
            options: ["DELETE", "REMOVE", "DROP", "TRUNCATE"],
            answer: 2
        },
        {
            question: "Which normal form deals with partial dependency?",
            options: ["1NF", "2NF", "3NF", "BCNF"],
            answer: 1
        },
        {
            question: "Which command is used to change data in a table?",
            options: ["UPDATE", "MODIFY", "CHANGE", "ALTER"],
            answer: 0
        },
        {
            question: "The ACID property 'A' stands for?",
            options: ["Atomicity", "Availability", "Accuracy", "Authentication"],
            answer: 0
        },
        {
            question: "Which language is used to define the structure of the database?",
            options: ["DML", "DDL", "DCL", "TCL"],
            answer: 1
        },
        {
            question: "Which clause is used to filter results in a SELECT statement?",
            options: ["FILTER", "WHERE", "HAVING", "GROUP BY"],
            answer: 1
        },
        {
            question: "Rows of a relation are called?",
            options: ["Attributes", "Tuples", "Fields", "Degree"],
            answer: 1
        },
        {
            question: "Which join returns all rows from both tables?",
            options: ["Inner Join", "Left Join", "Right Join", "Full Outer Join"],
            answer: 3
        },
        {
            question: "Which operator is used to select values within a range?",
            options: ["IN", "LIKE", "BETWEEN", "EXISTS"],
            answer: 2
        },
        {
            question: "A virtual table based on the result-set of an SQL statement is called?",
            options: ["Table", "View", "Index", "Trigger"],
            answer: 1
        },
        {
            question: "What is normalization?",
            options: ["The process of organizing data to minimize redundancy", "The process of adding redundant data", "The process of creating tables", "The process of deleting data"],
            answer: 0
        },
        {
            question: "Which join returns only the rows where the joined columns from both tables are equal?",
            options: ["FULL OUTER JOIN", "LEFT JOIN", "RIGHT JOIN", "INNER JOIN"],
            answer: 3
        },
        {
            question: "The 'C' in ACID properties stands for:",
            options: ["Consistency", "Correctness", "Concurrency", "Commit"],
            answer: 0
        },
        {
            question: "Which command removes all rows from a table without logging the individual row deletions?",
            options: ["DELETE", "DROP", "TRUNCATE", "REMOVE"],
            answer: 2
        },
        {
            question: "What is a foreign key?",
            options: ["A key that uniquely identifies a record", "A key used to link two tables together", "A key that is not unique", "A temporary key"],
            answer: 1
        },
        {
            question: "Which normal form deals with transitive dependency?",
            options: ["1NF", "2NF", "3NF", "BCNF"],
            answer: 2
        },
        {
            question: "The 'SELECT' statement is part of which SQL sub-language?",
            options: ["DDL", "DCL", "TCL", "DML"],
            answer: 3
        },
        {
            question: "What is an 'index' in a database?",
            options: ["A summary of the data", "A special lookup table that the database search engine can use to speed up data retrieval", "A backup of the table", "A virtual table"],
            answer: 1
        },
        {
            question: "Which clause is used with aggregate functions to group rows?",
            options: ["WHERE", "ORDER BY", "GROUP BY", "HAVING"],
            answer: 2
        },
        {
            question: "Which of the following is an aggregate function in SQL?",
            options: ["UPPER", "CONCAT", "COUNT", "NOW"],
            answer: 2
        },
        {
            question: "What is a 'schema' in a database?",
            options: ["The actual data", "A collection of database objects like tables, views, etc.", "A query", "A user account"],
            answer: 1
        },
        {
            question: "The 'LIKE' operator is used for:",
            options: ["Comparing two values", "Pattern matching", "Checking for null values", "Selecting a range"],
            answer: 1
        },
        {
            question: "What is a 'trigger'?",
            options: ["A query that runs on a schedule", "A stored procedure that automatically executes in response to certain events on a particular table", "A backup script", "A user-defined function"],
            answer: 1
        },
        {
            question: "Which command is used to provide access rights to users?",
            options: ["GRANT", "REVOKE", "COMMIT", "ALLOW"],
            answer: 0
        },
        {
            question: "What is a 'deadlock'?",
            options: ["A situation where two or more transactions are waiting for each other to release locks", "A database error", "A failed transaction", "A security breach"],
            answer: 0
        },
        {
            question: "Which clause is used to sort the result-set?",
            options: ["SORT BY", "ORDER BY", "GROUP BY", "ARRANGE BY"],
            answer: 1
        },
        {
            question: "What is the purpose of the 'DISTINCT' keyword in a SELECT statement?",
            options: ["To return all values", "To return only unique values", "To sort the results", "To filter the results"],
            answer: 1
        },
        {
            question: "A relationship between two tables is established using:",
            options: ["Primary and Foreign Keys", "Indexes", "Views", "Triggers"],
            answer: 0
        }
    ],
    "data-mining": [
        {
            question: "Data mining is also known as?",
            options: ["KDD", "MDD", "FDD", "SDD"],
            answer: 0
        },
        {
            question: "Which of these is a data mining task?",
            options: ["Data Entry", "Prediction", "Database Design", "Web Hosting"],
            answer: 1
        },
        {
            question: "Which is not a data mining functionality?",
            options: ["Clustering", "Selection", "Classification", "Characterization"],
            answer: 1
        },
        {
            question: "The process of removing noise and inconsistent data is called?",
            options: ["Data Cleaning", "Data Integration", "Data Transformation", "Data Reduction"],
            answer: 0
        },
        {
            question: "What is K-Means?",
            options: ["A classification algorithm", "A clustering algorithm", "A regression algorithm", "An association rule algorithm"],
            answer: 1
        },
        {
            question: "Which algorithm is used for association rule mining?",
            options: ["K-Means", "Apriori", "KNN", "Naive Bayes"],
            answer: 1
        },
        {
            question: "Classification is a?",
            options: ["Supervised learning", "Unsupervised learning", "Reinforcement learning", "None"],
            answer: 0
        },
        {
            question: "Decision Tree is a type of:",
            options: ["Supervised learning", "Unsupervised learning", "Reinforcement learning", "None"],
            answer: 0
        },
        {
            question: "Clustering is a?",
            options: ["Supervised learning", "Unsupervised learning", "Reinforcement learning", "None"],
            answer: 1
        },
        {
            question: "An outlier is?",
            options: ["A data object that deviates significantly", "A missing value", "A duplicate record", "A standard value"],
            answer: 0
        },
        {
            question: "What does 'K' in K-Nearest Neighbors (KNN) represent?",
            options: ["The number of clusters", "The number of nearest neighbors to consider", "The number of attributes", "The number of iterations"],
            answer: 1
        },
        {
            question: "OLAP stands for?",
            options: ["Online Analytical Processing", "Online Analysis Processing", "Offline Analytical Processing", "Online Advanced Processing"],
            answer: 0
        },
        {
            question: "Which step comes before Data Mining in KDD?",
            options: ["Pattern Evaluation", "Knowledge Representation", "Data Transformation", "Data Selection"],
            answer: 2
        },
        {
            question: "Which of the following is a measure of interestingness for association rules?",
            options: ["Support and Confidence", "Mean and Median", "Accuracy and Precision", "Speed and Memory"],
            answer: 0
        },
        {
            question: "Market Basket Analysis is an application of?",
            options: ["Clustering", "Classification", "Association Rule", "Prediction"],
            answer: 2
        },
        {
            question: "What is 'overfitting' in machine learning?",
            options: ["When a model performs well on training data but poorly on new data", "When a model performs poorly on training data", "When a model is too simple", "When a model has too few features"],
            answer: 0
        },
        {
            question: "Which of these is a technique for data reduction?",
            options: ["Data Cleaning", "Principal Component Analysis (PCA)", "Data Integration", "Data Normalization"],
            answer: 1
        },
        {
            question: "Naive Bayes is a classification algorithm based on:",
            options: ["Decision trees", "Bayes' Theorem", "Linear regression", "Neural networks"],
            answer: 1
        },
        {
            question: "What is 'data warehousing'?",
            options: ["The process of cleaning data", "A system used for reporting and data analysis", "The process of mining data", "A type of database"],
            answer: 1
        },
        {
            question: "Which of the following is a type of clustering?",
            options: ["Hierarchical", "Linear", "Symbolic", "Regression"],
            answer: 0
        },
        {
            question: "The 'C' in CRISP-DM methodology stands for:",
            options: ["Cross", "Classification", "Clustering", "Customer"],
            answer: 0
        },
        {
            question: "What is regression in data mining?",
            options: ["Predicting a categorical label", "Predicting a continuous-valued outcome", "Grouping similar data points", "Finding frequent patterns"],
            answer: 1
        },
        {
            question: "Which of these is used to handle missing data?",
            options: ["Imputation", "Binning", "Normalization", "Discretization"],
            answer: 0
        },
        {
            question: "What is the goal of 'feature selection'?",
            options: ["To create new features", "To select a subset of relevant features for model construction", "To transform features", "To delete all features"],
            answer: 1
        },
        {
            question: "A confusion matrix is used to evaluate the performance of a:",
            options: ["Clustering algorithm", "Classification algorithm", "Regression model", "Association rule"],
            answer: 1
        },
        {
            question: "Which of these is a density-based clustering algorithm?",
            options: ["K-Means", "DBSCAN", "Hierarchical Clustering", "Apriori"],
            answer: 1
        },
        {
            question: "What is 'data normalization'?",
            options: ["Scaling data to a specific range, like 0-1", "Removing noise from data", "Combining data from multiple sources", "Summarizing data"],
            answer: 0
        },
        {
            question: "Which of the following is a common application of data mining?",
            options: ["Fraud Detection", "Website Design", "Software Installation", "Data Entry"],
            answer: 0
        },
        {
            question: "What is 'ETL' in the context of data warehousing?",
            options: ["Extract, Transform, Load", "Execute, Test, Launch", "Estimate, Track, Log", "Explore, Tidy, Learn"],
            answer: 0
        },
        {
            question: "Which metric is calculated as (True Positives + True Negatives) / Total Population?",
            options: ["Precision", "Recall", "Accuracy", "F1-Score"],
            answer: 2
        },
        {
            question: "What is a 'data cube' in OLAP?",
            options: ["A multidimensional representation of data", "A 2D table", "A backup file", "A type of chart"],
            answer: 0
        },
        {
            question: "Which of the following is a text mining task?",
            options: ["Sentiment Analysis", "Image Recognition", "Sales Forecasting", "Network Analysis"],
            answer: 0
        },
        {
            question: "The Apriori algorithm is based on which principle?",
            options: ["If an itemset is frequent, then all of its subsets must also be frequent", "If an itemset is infrequent, its supersets might be frequent", "All itemsets are frequent", "The frequency of an itemset is random"],
            answer: 0
        }
    ],
    "analytics": [
        {
            question: "Which of the following is a tool for Data Analytics?",
            options: ["Tableau", "Photoshop", "Premiere Pro", "Blender"],
            answer: 0
        },
        {
            question: "Which type of analytics answers the question 'What happened?'",
            options: ["Descriptive Analytics", "Predictive Analytics", "Prescriptive Analytics", "Diagnostic Analytics"],
            answer: 0
        },
        {
            question: "What is the first step in data analytics?",
            options: ["Data Cleaning", "Data Collection", "Data Visualization", "Data Analysis"],
            answer: 1
        },
        {
            question: "Which of the following is not a type of data analytics?",
            options: ["Descriptive", "Predictive", "Prescriptive", "Decisive"],
            answer: 3
        },
        {
            question: "Which type of analytics answers the question 'Why did it happen?'",
            options: ["Descriptive", "Predictive", "Prescriptive", "Diagnostic"],
            answer: 3
        },
        {
            question: "Big Data is characterized by?",
            options: ["Volume", "Velocity", "Variety", "All of the above"],
            answer: 3
        },
        {
            question: "Which chart is best for showing trends over time?",
            options: ["Pie Chart", "Line Chart", "Bar Chart", "Scatter Plot"],
            answer: 1
        },
        {
            question: "Which chart is best for comparing values across categories?",
            options: ["Pie Chart", "Line Chart", "Bar Chart", "Scatter Plot"],
            answer: 2
        },
        {
            question: "What does KPI stand for?",
            options: ["Key Performance Indicator", "Key Process Index", "Key Product Insight", "Key Performance Index"],
            answer: 0
        },
        {
            question: "Which Python library is primarily used for data manipulation?",
            options: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
            answer: 1
        },
        {
            question: "Which Python library is primarily used for scientific computing and arrays?",
            options: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
            answer: 0
        },
        {
            question: "The middle value in a sorted dataset is called?",
            options: ["Mean", "Median", "Mode", "Range"],
            answer: 1
        },
        {
            question: "Predictive analytics uses?",
            options: ["Historical data to predict future", "Current data to describe present", "Rules to prescribe actions", "None"],
            answer: 0
        },
        {
            question: "Which chart is used to show the relationship between two continuous variables?",
            options: ["Pie Chart", "Line Chart", "Bar Chart", "Scatter Plot"],
            answer: 3
        },
        {
            question: "Data visualization helps in?",
            options: ["Cleaning data", "Storing data", "Understanding patterns", "Collecting data"],
            answer: 2
        },
        {
            question: "What is A/B testing?",
            options: ["A way to compare two versions of something to see which performs better", "A type of data cleaning", "A method for data collection", "A data storage technique"],
            answer: 0
        },
        {
            question: "The most frequent value in a dataset is called?",
            options: ["Mean", "Median", "Mode", "Range"],
            answer: 2
        },
        {
            question: "What is 'data cleaning'?",
            options: ["The process of deleting all data", "The process of detecting and correcting corrupt or inaccurate records", "The process of visualizing data", "The process of collecting data"],
            answer: 1
        },
        {
            question: "Which of the following is a primary source of data?",
            options: ["Surveys", "Government reports", "Published articles", "Books"],
            answer: 0
        },
        {
            question: "Prescriptive analytics aims to:",
            options: ["Describe what happened", "Predict what will happen", "Suggest actions to take", "Analyze why something happened"],
            answer: 2
        },
        {
            question: "What is a 'dashboard' in the context of analytics?",
            options: ["A type of database", "A data visualization tool that displays the current status of metrics and KPIs", "A programming language", "A statistical model"],
            answer: 1
        },
        {
            question: "Which of the following is a qualitative data type?",
            options: ["Age", "Height", "Gender", "Temperature"],
            answer: 2
        },
        {
            question: "What is the 'mean' of a dataset?",
            options: ["The middle value", "The most frequent value", "The average value", "The difference between the highest and lowest value"],
            answer: 2
        },
        {
            question: "Which tool is commonly used for creating interactive dashboards?",
            options: ["Microsoft Word", "Tableau", "Notepad", "Adobe Photoshop"],
            answer: 1
        },
        {
            question: "What is 'ETL'?",
            options: ["Extract, Transform, Load", "Execute, Test, Launch", "Explore, Tidy, Learn", "Estimate, Track, Log"],
            answer: 0
        },
        {
            question: "Which chart is best for showing parts of a whole?",
            options: ["Line Chart", "Bar Chart", "Pie Chart", "Scatter Plot"],
            answer: 2
        },
        {
            question: "What is 'correlation'?",
            options: ["A measure of the strength and direction of a relationship between two variables", "The cause of an event", "The average of a dataset", "A type of chart"],
            answer: 0
        },
        {
            question: "Which of these is NOT one of the 3 V's of Big Data?",
            options: ["Volume", "Velocity", "Variety", "Veracity"],
            answer: 3
        },
        {
            question: "What is a 'cohort analysis'?",
            options: ["Analyzing a group of users with common characteristics over time", "Analyzing real-time data", "Predicting future sales", "Cleaning a dataset"],
            answer: 0
        },
        {
            question: "Which Python library is used for data visualization?",
            options: ["NumPy", "Pandas", "Matplotlib", "Scikit-learn"],
            answer: 2
        },
        {
            question: "The difference between the maximum and minimum value in a dataset is the:",
            options: ["Mean", "Median", "Mode", "Range"],
            answer: 3
        },
        {
            question: "What is 'unstructured data'?",
            options: ["Data in a database", "Data that does not have a pre-defined model, like text or images", "Clean and organized data", "Numerical data"],
            answer: 1
        },
        {
            question: "Which of the following is a business intelligence (BI) tool?",
            options: ["Power BI", "Git", "VS Code", "Docker"],
            answer: 0
        }
    ],
    "python": [
        {
            question: "Which keyword is used to define a function in Python?",
            options: ["func", "def", "function", "define"],
            answer: 1
        },
        {
            question: "What will be the output of `print(type([]))`?",
            options: ["<class 'list'>", "<class 'tuple'>", "<class 'dict'>", "<class 'set'>"],
            answer: 0
        },
        {
            question: "Which of the following is a mutable data type?",
            options: ["Tuple", "String", "List", "Number"],
            answer: 2
        },
        {
            question: "How do you insert comments in Python?",
            options: ["//", "#", "/* */", "<!-- -->"],
            answer: 1
        },
        {
            question: "Which operator is used for floor division?",
            options: ["/", "//", "%", "^"],
            answer: 1
        },
        {
            question: "Which function is used to get the length of a list?",
            options: ["length()", "size()", "len()", "count()"],
            answer: 2
        },
        {
            question: "What is the output of 2 ** 3?",
            options: ["6", "8", "9", "5"],
            answer: 1
        },
        {
            question: "How do you create a dictionary in Python?",
            options: ["{}", "[]", "()", "<>"],
            answer: 0
        },
        {
            question: "Which collection stores data as key-value pairs?",
            options: ["List", "Tuple", "Set", "Dictionary"],
            answer: 3
        },
        {
            question: "Which keyword is used to import a module?",
            options: ["include", "import", "using", "require"],
            answer: 1
        },
        {
            question: "Which statement is used to handle exceptions?",
            options: ["if-else", "try-except", "for", "switch"],
            answer: 1
        },
        {
            question: "What is the correct file extension for Python files?",
            options: [".pt", ".pyt", ".py", ".python"],
            answer: 2
        },
        {
            question: "Which method is used to add an element to the end of a list?",
            options: ["add()", "insert()", "append()", "extend()"],
            answer: 2
        },
        {
            question: "Which of the following is an immutable data type?",
            options: ["List", "Dictionary", "Set", "Tuple"],
            answer: 3
        },
        {
            question: "Python is?",
            options: ["Compiled", "Interpreted", "Assembly", "Machine"],
            answer: 1
        },
        {
            question: "What does `pip` stand for?",
            options: ["Pip Installs Packages", "Python Installer Program", "Preferred Installer Program", "Python Installation Package"],
            answer: 2
        },
        {
            question: "Which keyword is used to create a class in Python?",
            options: ["class", "def", "struct", "object"],
            answer: 0
        },
        {
            question: "What is the output of `'hello'[1]`?",
            options: ["h", "e", "l", "o"],
            answer: 1
        },
        {
            question: "Which method removes the last element from a list and returns it?",
            options: ["remove()", "pop()", "delete()", "discard()"],
            answer: 1
        },
        {
            question: "How do you start a single-line comment in Python?",
            options: ["//", "#", "/*", "<!--"],
            answer: 1
        },
        {
            question: "What is a lambda function?",
            options: ["A normal function defined with `def`", "A small anonymous function", "A recursive function", "A class method"],
            answer: 1
        },
        {
            question: "Which of the following creates a set in Python?",
            options: ["{}", "{1, 2, 3}", "[]", "()"],
            answer: 1
        },
        {
            question: "What is the result of `3 % 2`?",
            options: ["1", "1.5", "0", "2"],
            answer: 0
        },
        {
            question: "Which keyword is used to exit a loop prematurely?",
            options: ["exit", "continue", "break", "pass"],
            answer: 2
        },
        {
            question: "What is `__init__` in a Python class?",
            options: ["A destructor", "A constructor method", "A private method", "A static method"],
            answer: 1
        },
        {
            question: "Which library is commonly used for data analysis in Python?",
            options: ["NumPy", "Pandas", "Tkinter", "Pygame"],
            answer: 1
        },
        {
            question: "How can you convert a string to an integer?",
            options: ["int()", "str()", "float()", "integer()"],
            answer: 0
        },
        {
            question: "Which of the following is used for string formatting?",
            options: ["f-strings", "% operator", ".format() method", "All of the above"],
            answer: 3
        },
        {
            question: "What does the `pass` statement do?",
            options: ["It exits the program", "It skips the current iteration of a loop", "It is a null operation; nothing happens", "It raises an exception"],
            answer: 2
        },
        {
            question: "Which collection does not allow duplicate members?",
            options: ["List", "Tuple", "Dictionary", "Set"],
            answer: 3
        },
        {
            question: "How do you get user input from the console?",
            options: ["input()", "get()", "read()", "console()"],
            answer: 0
        },
        {
            question: "What is the boolean operator for 'logical AND'?",
            options: ["&", "&&", "and", "AND"],
            answer: 2
        },
        {
            question: "Which method is used to join elements of a list into a string?",
            options: ["join()", "concat()", "merge()", "combine()"],
            answer: 0
        }
    ],
    "web-dev": [
        {
            question: "What does HTML stand for?",
            options: ["Hyper Text Markup Language", "High Text Markup Language", "Hyper Tabular Markup Language", "None"],
            answer: 0
        },
        {
            question: "Which HTML element is used to specify a footer for a document or section?",
            options: ["<bottom>", "<footer>", "<section>", "<end>"],
            answer: 1
        },
        {
            question: "Which tag is used for the largest heading?",
            options: ["<h6>", "<h1>", "<head>", "<header>"],
            answer: 1
        },
        {
            question: "What does CSS stand for?",
            options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"],
            answer: 0
        },
        {
            question: "Which CSS property controls the text size?",
            options: ["font-style", "text-size", "font-size", "text-style"],
            answer: 2
        },
        {
            question: "Which HTML tag is used to define an internal style sheet?",
            options: ["<css>", "<script>", "<style>", "<link>"],
            answer: 2
        },
        {
            question: "Which property is used to change the background color?",
            options: ["color", "bgcolor", "background-color", "background"],
            answer: 2
        },
        {
            question: "How do you write 'Hello World' in an alert box using JavaScript?",
            options: ["alertBox('Hello World');", "msg('Hello World');", "alert('Hello World');", "msgBox('Hello World');"],
            answer: 2
        },
        {
            question: "Inside which HTML element do we put the JavaScript?",
            options: ["<js>", "<script>", "<javascript>", "<scripting>"],
            answer: 1
        },
        {
            question: "Which symbol is used to select elements with a specific ID in CSS?",
            options: [".", "#", "*", "@"],
            answer: 1
        },
        {
            question: "How do you select an element with class 'example' in CSS?",
            options: ["#example", ".example", "example", "*example"],
            answer: 1
        },
        {
            question: "What is the correct HTML element for inserting a line break?",
            options: ["<lb>", "<break>", "<br>", "<newline>"],
            answer: 2
        },
        {
            question: "Which protocol is used to transfer web pages?",
            options: ["FTP", "SMTP", "HTTP", "POP3"],
            answer: 2
        },
        {
            question: "Which HTML attribute is used to define inline styles?",
            options: ["style", "class", "styles", "font"],
            answer: 0
        },
        {
            question: "Which of these is a JavaScript framework/library?",
            options: ["Laravel", "Django", "React", "Flask"],
            answer: 2
        },
        {
            question: "What is the default display value for a `<div>` element?",
            options: ["inline", "block", "inline-block", "none"],
            answer: 1
        },
        {
            question: "Which HTML tag is used to create an ordered list?",
            options: ["<ul>", "<ol>", "<li>", "<dl>"],
            answer: 1
        },
        {
            question: "How do you declare a variable in JavaScript?",
            options: ["var, let, const", "variable", "v", "declare"],
            answer: 0
        },
        {
            question: "Which CSS property is used to change the text color of an element?",
            options: ["fgcolor", "text-color", "color", "font-color"],
            answer: 2
        },
        {
            question: "Which HTML tag is used to link to an external CSS file?",
            options: ["<style>", "<script>", "<link>", "<css>"],
            answer: 2
        },
        {
            question: "What does DOM stand for?",
            options: ["Document Object Model", "Data Object Model", "Display Object Management", "Desktop Object Model"],
            answer: 0
        },
        {
            question: "Which operator is used for strict equality (value and type) in JavaScript?",
            options: ["==", "===", "=", "!="],
            answer: 1
        },
        {
            question: "What is the box model in CSS?",
            options: ["A model for 3D shapes", "A box that wraps around every HTML element, consisting of: margins, borders, padding, and the actual content", "A layout for checkboxes", "A type of font"],
            answer: 1
        },
        {
            question: "Which HTML element defines the title of a document?",
            options: ["<head>", "<meta>", "<title>", "<body>"],
            answer: 2
        },
        {
            question: "What is 'responsive web design'?",
            options: ["Making websites that respond quickly", "Making websites that look good on all devices (desktops, tablets, and phones)", "A type of backend design", "A JavaScript library"],
            answer: 1
        },
        {
            question: "How do you add a comment in a CSS file?",
            options: ["// this is a comment", "/* this is a comment */", "<!-- this is a comment -->", "# this is a comment"],
            answer: 1
        },
        {
            question: "Which HTML tag is used to create a hyperlink?",
            options: ["<a>", "<link>", "<href>", "<p>"],
            answer: 0
        },
        {
            question: "What is JSON?",
            options: ["A JavaScript function", "A CSS framework", "A lightweight format for storing and transporting data", "A database language"],
            answer: 2
        },
        {
            question: "Which event occurs when the user clicks on an HTML element?",
            options: ["onchange", "onmouseover", "onclick", "onmouseclick"],
            answer: 2
        },
        {
            question: "Which of the following is a popular CSS preprocessor?",
            options: ["Sass", "TypeScript", "CoffeeScript", "Babel"],
            answer: 0
        },
        {
            question: "What is the purpose of the `alt` attribute in an `<img>` tag?",
            options: ["To specify the alignment of the image", "To provide alternate text for an image if it cannot be displayed", "To set the image source", "To define the image size"],
            answer: 1
        },
        {
            question: "Which CSS layout model is one-dimensional (either in a row or a column)?",
            options: ["Grid", "Flexbox", "Block", "Table"],
            answer: 1
        },
        {
            question: "What is Node.js?",
            options: ["A front-end framework", "A JavaScript runtime environment that executes JavaScript code outside a web browser", "A CSS library", "A database"],
            answer: 1
        }
    ]
};

// Auto-generate placeholder questions to reach 50 per subject for testing
Object.keys(quizData).forEach(subject => {
    const currentCount = quizData[subject].length;
    const needed = 50 - currentCount;
    for(let i = 0; i < needed; i++) {
        quizData[subject].push({
            question: `Practice Question ${currentCount + i + 1} for ${subject.toUpperCase()} (Placeholder)`,
            options: ["Option A", "Option B", "Option C", "Option D"],
            answer: Math.floor(Math.random() * 4)
        });
    }
});