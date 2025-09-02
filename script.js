// Quiz Data for Week 1
const week1Data = {
    title: "Data Science & AI Fundamentals",
    sections: [
        {
            title: "Data Science & AI Introduction",
            file: "Data_AI_Intro.pptx",
            multipleChoice: [
                {
                    question: "What is Data Science mainly about?",
                    options: ["Graphic design", "Extracting insights from data using statistics and programming", "Building mobile apps", "Computer maintenance"],
                    correct: 1,
                    explanation: "Data Science focuses on extracting meaningful insights from data using statistical methods and programming techniques."
                },
                {
                    question: "Which of the following is an example of AI application?",
                    options: ["Word", "Self-driving car", "PowerPoint", "Notepad"],
                    correct: 1,
                    explanation: "Self-driving cars use AI algorithms to navigate roads, recognize objects, and make driving decisions."
                },
                {
                    question: "What does WSL allow you to do?",
                    options: ["Install a new OS", "Run Linux inside Windows", "Edit photos", "Search the internet"],
                    correct: 1,
                    explanation: "WSL (Windows Subsystem for Linux) allows you to run a Linux environment directly on Windows."
                },
                {
                    question: "Which of these are CLI tools?",
                    options: ["Photoshop", "CMD and PowerShell", "Excel", "Gmail"],
                    correct: 1,
                    explanation: "CMD (Command Prompt) and PowerShell are command-line interface tools in Windows."
                },
                {
                    question: "Where can AI be used?",
                    options: ["Only in medicine", "Only in transportation", "In many fields (medicine, transport, e-commerce, smart cities)", "Nowhere in real life"],
                    correct: 2,
                    explanation: "AI has applications across many fields including healthcare, transportation, e-commerce, smart cities, and more."
                },
                {
                    question: "What is the difference between CLI and GUI?",
                    options: ["CLI uses fewer resources and is good for automation", "CLI uses more resources", "GUI is always faster", "CLI cannot manage the system"],
                    correct: 0,
                    explanation: "CLI (Command Line Interface) uses fewer system resources and is excellent for automation and scripting."
                },
                {
                    question: "Git and GitHub are mainly used for:",
                    options: ["Managing office documents", "Web design", "Version control and project collaboration", "Photo editing"],
                    correct: 2,
                    explanation: "Git is a version control system, and GitHub is a platform for hosting and collaborating on Git repositories."
                }
            ],
            trueFalse: [
                {
                    question: "Data Science depends only on programming.",
                    correct: false,
                    explanation: "Data Science combines programming, statistics, mathematics, and domain knowledge."
                },
                {
                    question: "AI includes systems that learn and simulate human behavior.",
                    correct: true,
                    explanation: "AI systems can learn from data and simulate human-like behavior and decision-making."
                },
                {
                    question: "WSL requires a separate Linux device.",
                    correct: false,
                    explanation: "WSL runs Linux directly on your Windows machine, no separate device needed."
                },
                {
                    question: "PowerShell is stronger than CMD and has more commands.",
                    correct: true,
                    explanation: "PowerShell is more powerful than CMD with additional commands and scripting capabilities."
                },
                {
                    question: "CLI uses fewer resources than GUI.",
                    correct: true,
                    explanation: "Command-line interfaces use fewer system resources compared to graphical user interfaces."
                },
                {
                    question: "AI cannot be used in e-commerce.",
                    correct: false,
                    explanation: "AI is widely used in e-commerce for recommendations, chatbots, fraud detection, and more."
                },
                {
                    question: "GitHub helps share projects with others.",
                    correct: true,
                    explanation: "GitHub is a platform for hosting code repositories and collaborating with other developers."
                }
            ]
        },
        {
            title: "Google Colab Introduction",
            file: "intro_to_collab.ipynb",
            multipleChoice: [
                {
                    question: "What does print(name) do in Python?",
                    options: ["Define a variable", "Print the value of the variable", "Delete the variable", "Change the variable type"],
                    correct: 1,
                    explanation: "print(name) displays the value stored in the variable 'name'."
                },
                {
                    question: "What is PyDrive used for in Google Colab?",
                    options: ["Creating graphs", "Working with Google Drive (upload/download)", "Data analysis", "Running AI models"],
                    correct: 1,
                    explanation: "PyDrive is a library that allows you to interact with Google Drive from Colab."
                },
                {
                    question: "What does auth.authenticate_user() do?",
                    options: ["Automatically upload files", "Authenticate the user account", "Modify file content", "Import Python library"],
                    correct: 1,
                    explanation: "auth.authenticate_user() authenticates your Google account for accessing Drive."
                },
                {
                    question: "When uploading a file to Google Drive using PyDrive, what happens?",
                    options: ["File stored temporarily in RAM", "File gets a unique ID in Drive", "File deleted after upload", "File converted to PDF"],
                    correct: 1,
                    explanation: "Each uploaded file gets a unique identifier in Google Drive."
                },
                {
                    question: "userdata.get('open_ai_key') is used to:",
                    options: ["Retrieve an API key stored in Colab", "Delete an API key", "Create a new Drive file", "Import PyDrive"],
                    correct: 0,
                    explanation: "This retrieves an API key that was previously stored in the Colab environment."
                },
                {
                    question: "After uploading a file to Drive, the code prints:",
                    options: ["File content", "Author name", "File ID", "Nothing"],
                    correct: 2,
                    explanation: "The file ID is printed after successful upload to Drive."
                },
                {
                    question: "GoogleAuth and GoogleDrive libraries are used for:",
                    options: ["System management", "GitHub integration", "Authentication and Google Drive access", "Running games"],
                    correct: 2,
                    explanation: "These libraries handle authentication and provide access to Google Drive functionality."
                }
            ],
            trueFalse: [
                {
                    question: "Google Colab can access Google Drive.",
                    correct: true,
                    explanation: "Colab has built-in integration with Google Drive."
                },
                {
                    question: "print(name) creates a new file.",
                    correct: false,
                    explanation: "print(name) only displays output, it doesn't create files."
                },
                {
                    question: "PyDrive can upload and download files from Drive.",
                    correct: true,
                    explanation: "PyDrive provides both upload and download capabilities."
                },
                {
                    question: "Every uploaded file on Drive has a unique ID.",
                    correct: true,
                    explanation: "Google Drive assigns a unique identifier to each file."
                },
                {
                    question: "auth.authenticate_user() is not necessary for Drive connection.",
                    correct: false,
                    explanation: "Authentication is required to access Google Drive from Colab."
                },
                {
                    question: "You can write text into a file and then upload it to Drive with PyDrive.",
                    correct: true,
                    explanation: "PyDrive allows you to create files with content and upload them to Drive."
                },
                {
                    question: "Google Colab has no way to work with Google Drive.",
                    correct: false,
                    explanation: "Colab has multiple ways to work with Google Drive, including PyDrive."
                }
            ]
        },
        {
            title: "Command Line Interface (CLI)",
            file: "CLI",
            multipleChoice: [
                {
                    question: "What is CLI?",
                    options: ["A programming language", "A command-line interface to interact with the system", "A graphic design tool", "A cloud storage system"],
                    correct: 1,
                    explanation: "CLI stands for Command Line Interface, which allows users to interact with the system through text commands."
                },
                {
                    question: "Which command creates a new empty file in Linux?",
                    options: ["mkdir", "touch", "rm", "cat"],
                    correct: 1,
                    explanation: "The 'touch' command creates a new empty file in Linux."
                },
                {
                    question: "Which command shows the content of a file in Windows?",
                    options: ["cat file", "type file", "echo file", "ls file"],
                    correct: 1,
                    explanation: "In Windows CMD, 'type' is used to display file contents."
                },
                {
                    question: "Which CLI environment is used in Windows by default?",
                    options: ["Bash", "CMD / PowerShell", "Zsh", "Git Bash"],
                    correct: 1,
                    explanation: "Windows comes with CMD and PowerShell as default command-line interfaces."
                },
                {
                    question: "What does the command grep -r 'text' dir do in Linux?",
                    options: ["Deletes a directory", "Searches for text inside files recursively", "Copies files recursively", "Creates a file with text"],
                    correct: 1,
                    explanation: "grep -r searches recursively through directories for the specified text."
                }
            ],
            trueFalse: [
                {
                    question: "CLI uses less system resources compared to GUI.",
                    correct: true,
                    explanation: "Command-line interfaces are more resource-efficient than graphical interfaces."
                },
                {
                    question: "mkdir is used to delete a directory.",
                    correct: false,
                    explanation: "mkdir creates directories, 'rmdir' or 'rm -r' deletes them."
                },
                {
                    question: "PowerShell is more powerful than CMD.",
                    correct: true,
                    explanation: "PowerShell offers more advanced scripting and command capabilities than CMD."
                },
                {
                    question: "The command echo 'hi' > file.txt overwrites file content.",
                    correct: true,
                    explanation: "The '>' operator overwrites existing file content."
                },
                {
                    question: "cat in Linux can be used to view multiple files at once.",
                    correct: true,
                    explanation: "cat can concatenate and display multiple files: cat file1.txt file2.txt"
                }
            ]
        },
        {
            title: "GitHub & Version Control",
            file: "GitHub",
            multipleChoice: [
                {
                    question: "What is GitHub mainly used for?",
                    options: ["Video editing", "Cloud storage of photos", "Version control and collaboration", "Running AI models"],
                    correct: 2,
                    explanation: "GitHub is primarily a platform for version control and collaborative software development."
                },
                {
                    question: "What does git init do?",
                    options: ["Initializes a new repository", "Pushes code to GitHub", "Merges branches", "Deletes a repository"],
                    correct: 0,
                    explanation: "git init creates a new Git repository in the current directory."
                },
                {
                    question: "Which command is used to upload commits to GitHub?",
                    options: ["git merge", "git push", "git fetch", "git branch"],
                    correct: 1,
                    explanation: "git push uploads your local commits to the remote repository on GitHub."
                },
                {
                    question: "What does git pull actually do?",
                    options: ["Only fetches changes", "Only merges changes", "Fetch + Merge in one step", "Deletes local repo"],
                    correct: 2,
                    explanation: "git pull combines git fetch and git merge in one command."
                },
                {
                    question: "Which command shows the difference between your local repo and remote repo?",
                    options: ["git fetch", "git diff origin/main", "git push", "git commit"],
                    correct: 1,
                    explanation: "git diff origin/main shows differences between your local branch and the remote main branch."
                }
            ],
            trueFalse: [
                {
                    question: "GitHub can be used without installing Git.",
                    correct: false,
                    explanation: "You need Git installed locally to interact with GitHub repositories."
                },
                {
                    question: "git fetch gets updates but does not merge them.",
                    correct: true,
                    explanation: "git fetch downloads changes but doesn't automatically merge them into your working directory."
                },
                {
                    question: "git merge is used to combine changes from branches.",
                    correct: true,
                    explanation: "git merge combines changes from different branches into your current branch."
                },
                {
                    question: "git push uploads changes from local to GitHub.",
                    correct: true,
                    explanation: "git push sends your local commits to the remote repository on GitHub."
                },
                {
                    question: "git pull is the same as git fetch only.",
                    correct: false,
                    explanation: "git pull does both fetch and merge, while git fetch only downloads changes."
                }
            ]
        },
        {
            title: "UV Environment",
            file: "UV Environment",
            multipleChoice: [
                {
                    question: "What is uv in Python?",
                    options: ["A machine learning library", "An ultra-fast package manager and environment tool", "A text editor", "A database system"],
                    correct: 1,
                    explanation: "uv is a fast Python package installer and resolver, written in Rust."
                },
                {
                    question: "Which command creates a new virtual environment using uv?",
                    options: ["uv add env", "uv venv my_env", "uv create my_env", "uv new venv"],
                    correct: 1,
                    explanation: "uv venv my_env creates a new virtual environment named 'my_env'."
                },
                {
                    question: "How do you activate a uv virtual environment in Linux/macOS?",
                    options: ["run my_env/activate.sh", "activate my_env", "source my_env/bin/activate", "uv activate"],
                    correct: 2,
                    explanation: "source my_env/bin/activate activates the virtual environment on Unix-like systems."
                },
                {
                    question: "Which command installs Jupyter Notebook using uv?",
                    options: ["uv add notebook", "uv notebook install", "uv create jupyter", "uv pip notebook"],
                    correct: 0,
                    explanation: "uv add notebook installs the Jupyter Notebook package."
                },
                {
                    question: "Which command lists installed packages in uv?",
                    options: ["uv list", "uv show", "uv pip list", "uv pkg"],
                    correct: 2,
                    explanation: "uv pip list shows all installed packages in the current environment."
                }
            ],
            trueFalse: [
                {
                    question: "uv can replace both pip and venv.",
                    correct: true,
                    explanation: "uv provides both package management and virtual environment functionality."
                },
                {
                    question: "deactivate is used to exit from a uv virtual environment.",
                    correct: true,
                    explanation: "deactivate exits the currently active virtual environment."
                },
                {
                    question: "uv pip uninstall removes a package.",
                    correct: true,
                    explanation: "uv pip uninstall removes the specified package from the environment."
                },
                {
                    question: "To install all packages from requirements.txt you use uv add.",
                    correct: false,
                    explanation: "You use 'uv pip install -r requirements.txt' to install from requirements.txt."
                },
                {
                    question: "uv cache clean removes cached files.",
                    correct: true,
                    explanation: "uv cache clean removes cached package files to free up disk space."
                }
            ]
        },
        {
            title: "Python Basics",
            file: "Python",
            multipleChoice: [
                {
                    question: "What is Python best known for?",
                    options: ["Complicated syntax", "Readable syntax and versatility", "Only web development", "Only mobile apps"],
                    correct: 1,
                    explanation: "Python is famous for its clean, readable syntax and versatility across many domains."
                },
                {
                    question: "Which of the following is a Python package manager?",
                    options: ["Excel", "pip", "Word", "Paint"],
                    correct: 1,
                    explanation: "pip is Python's standard package installer and manager."
                },
                {
                    question: "Which of these is NOT a Python data type?",
                    options: ["int", "string", "list", "folder"],
                    correct: 3,
                    explanation: "'folder' is not a Python data type. Python has int, string, list, tuple, dict, set, etc."
                },
                {
                    question: "What does = mean in Python?",
                    options: ["Comparison", "Assignment", "Error", "Print"],
                    correct: 1,
                    explanation: "= is the assignment operator in Python, used to assign values to variables."
                },
                {
                    question: "What will '5' + '5' output in Python?",
                    options: ["10", "'55'", "Error", "None"],
                    correct: 1,
                    explanation: "String concatenation results in '55', not mathematical addition."
                },
                {
                    question: "Which operator is used for logical negation?",
                    options: ["not", "and", "or", "!"],
                    correct: 0,
                    explanation: "Python uses 'not' for logical negation, not '!' like some other languages."
                },
                {
                    question: "Which collection type does not allow duplicates?",
                    options: ["List", "Tuple", "Set", "Dict"],
                    correct: 2,
                    explanation: "Sets automatically remove duplicates and only store unique values."
                },
                {
                    question: "Which of these is immutable?",
                    options: ["List", "Tuple", "Set", "Dict"],
                    correct: 1,
                    explanation: "Tuples are immutable - once created, their contents cannot be changed."
                },
                {
                    question: "What does print(type(5)) return?",
                    options: ["<class 'string'>", "<class 'int'>", "<class 'float'>", "<class 'bool'>"],
                    correct: 1,
                    explanation: "type(5) returns the class type of the integer 5."
                },
                {
                    question: "Which of these is the correct naming convention in Python?",
                    options: ["myVariableName", "my_variable_name", "MYVARIABLE", "My-Var"],
                    correct: 1,
                    explanation: "Python uses snake_case convention for variable and function names."
                }
            ],
            trueFalse: [
                {
                    question: "Python was created by Guido van Rossum.",
                    correct: true,
                    explanation: "Guido van Rossum created Python in 1991."
                },
                {
                    question: "Python supports only object-oriented programming.",
                    correct: false,
                    explanation: "Python supports multiple paradigms including procedural, functional, and object-oriented programming."
                },
                {
                    question: "PyPI hosts more than 450,000 packages.",
                    correct: true,
                    explanation: "PyPI (Python Package Index) is the official repository with hundreds of thousands of packages."
                },
                {
                    question: "In Python, 200 + 300 evaluates to an int value.",
                    correct: true,
                    explanation: "Adding two integers results in an integer value."
                },
                {
                    question: "'5' + 5 will output '55'.",
                    correct: false,
                    explanation: "This raises a TypeError - you cannot concatenate string and integer directly."
                },
                {
                    question: "Lists in Python can contain different types of data.",
                    correct: true,
                    explanation: "Python lists are flexible and can store mixed data types."
                },
                {
                    question: "Tuples are mutable.",
                    correct: false,
                    explanation: "Tuples are immutable - their contents cannot be changed after creation."
                },
                {
                    question: "not True returns False.",
                    correct: true,
                    explanation: "The logical negation of True is False."
                },
                {
                    question: "Dictionaries store data as key-value pairs.",
                    correct: true,
                    explanation: "Dictionaries use key-value pairs for data storage and retrieval."
                },
                {
                    question: "Python constants should follow snake_case naming style.",
                    correct: false,
                    explanation: "Constants are typically written in UPPER_CASE in Python."
                }
            ]
        }
    ]
};

// Quiz Data for Week 2
const week2Data = {
    title: "Control Flow, Errors, Linear Algebra & NumPy",
    sections: [
        {
            title: "Control Flow",
            file: "10_control_flow.ipynb",
            multipleChoice: [
                {
                    question: "What is the result of not (5 > 2 and 3 == 4)?",
                    options: ["True", "False"],
                    correct: 0,
                    explanation: "5 > 2 is True, 3 == 4 is False. True and False = False. not False = True."
                },
                {
                    question: "Which block executes when no previous condition is satisfied?",
                    options: ["if", "elif", "else"],
                    correct: 2,
                    explanation: "The else block executes when none of the previous if/elif conditions are met."
                },
                {
                    question: "Which statement about execution order is correct?",
                    options: ["Python executes lines randomly", "Python executes line by line from top to bottom", "Python starts in the middle of the file"],
                    correct: 1,
                    explanation: "Python executes code sequentially from top to bottom, line by line."
                },
                {
                    question: "x=10\nif x>10: y='A'\nelif x==10: y='B'\nelse: y='C'\nWhat is the value of y?",
                    options: ["A", "B", "C"],
                    correct: 1,
                    explanation: "Since x=10, the condition x==10 is True, so y gets the value 'B'."
                }
            ],
            trueFalse: [
                {
                    question: "The expression len('aa') >= len('bbb') returns True.",
                    correct: false,
                    explanation: "len('aa') = 2, len('bbb') = 3. 2 >= 3 is False."
                },
                {
                    question: "You can combine conditions using both and and or.",
                    correct: true,
                    explanation: "You can combine logical operators: (a and b) or (c and d)."
                },
                {
                    question: "Nested if-statements are possible in Python.",
                    correct: true,
                    explanation: "You can nest if statements inside other if statements."
                }
            ]
        },
        {
            title: "Errors & Exceptions",
            file: "errors.ipynb",
            multipleChoice: [
                {
                    question: "Which error occurs if you use a variable name that is not defined?",
                    options: ["TypeError", "NameError", "KeyError"],
                    correct: 1,
                    explanation: "NameError occurs when you try to use a variable that hasn't been defined."
                },
                {
                    question: "What happens with {'a':1}['b']?",
                    options: ["KeyError", "NameError", "TypeError"],
                    correct: 0,
                    explanation: "KeyError occurs when trying to access a dictionary key that doesn't exist."
                },
                {
                    question: "What happens with print(5 + '3')?",
                    options: ["8", "'53'", "TypeError"],
                    correct: 2,
                    explanation: "TypeError occurs because you cannot add an integer and a string directly."
                },
                {
                    question: "The correct way to avoid NameError is:",
                    options: ["Ignore the error", "Define the variable before using it", "Restart the computer"],
                    correct: 1,
                    explanation: "Always define variables before using them to avoid NameError."
                }
            ],
            trueFalse: [
                {
                    question: "Accessing my_list[3] in a list of length 3 causes an IndexError.",
                    correct: true,
                    explanation: "Index 3 is out of range for a list with 3 elements (indices 0, 1, 2)."
                },
                {
                    question: "The stack trace shows the exact line where the error occurred.",
                    correct: true,
                    explanation: "Stack traces provide detailed information about where errors occurred."
                },
                {
                    question: "Errors are always bad and should be avoided completely while learning.",
                    correct: false,
                    explanation: "Errors are part of learning and help you understand what went wrong."
                }
            ]
        },
        {
            title: "Exception Handling",
            file: "Exceptions.ipynb",
            multipleChoice: [
                {
                    question: "Which block contains the code that might fail?",
                    options: ["except", "try", "finally"],
                    correct: 1,
                    explanation: "The try block contains the code that might raise an exception."
                },
                {
                    question: "How do you handle multiple error types?",
                    options: ["One generic except:", "Multiple except TypeError:, except ValueError: blocks", "Place try inside else"],
                    correct: 1,
                    explanation: "You can have multiple except blocks for different exception types."
                },
                {
                    question: "What does raise do?",
                    options: ["Ignores errors", "Creates an exception on purpose", "Prints a warning"],
                    correct: 1,
                    explanation: "raise is used to manually create and raise exceptions."
                },
                {
                    question: "If a function accepts only positive integers, which exception should be raised for a negative input?",
                    options: ["IndexError", "ValueError", "KeyError"],
                    correct: 1,
                    explanation: "ValueError is appropriate for invalid values of the correct type."
                }
            ],
            trueFalse: [
                {
                    question: "The finally block executes even if an exception occurs.",
                    correct: true,
                    explanation: "finally always executes, regardless of whether an exception occurred."
                },
                {
                    question: "The else block runs only if no exception occurs in try.",
                    correct: true,
                    explanation: "The else block executes when no exception occurs in the try block."
                },
                {
                    question: "except Exception as e: print(e) can display the error message.",
                    correct: true,
                    explanation: "This captures the exception and prints its message."
                }
            ]
        },
        {
            title: "Linear Algebra Fundamentals",
            file: "Linear Algebra",
            multipleChoice: [
                {
                    question: "What is a scalar in Linear Algebra?",
                    options: ["A single number", "A row of numbers", "A 2D table"],
                    correct: 0,
                    explanation: "A scalar is a single number (e.g., 5, -2.3, π)."
                },
                {
                    question: "Which structure represents a 2D arrangement of numbers?",
                    options: ["Vector", "Matrix", "Tensor"],
                    correct: 1,
                    explanation: "A matrix is a 2D array of numbers arranged in rows and columns."
                },
                {
                    question: "Which condition is true for matrix multiplication A(m×n) × B(n×p)?",
                    options: ["Always valid for any sizes", "Only valid if columns of A = rows of B", "Only valid if rows of A = rows of B"],
                    correct: 1,
                    explanation: "Matrix multiplication requires the number of columns in A to equal the number of rows in B."
                },
                {
                    question: "Which formula defines eigenvectors and eigenvalues?",
                    options: ["Av = λv", "A+v = λ", "Av = v+λ"],
                    correct: 0,
                    explanation: "Av = λv is the fundamental equation where A is a matrix, v is an eigenvector, and λ is an eigenvalue."
                }
            ],
            trueFalse: [
                {
                    question: "A tensor can represent 3D data like a Rubik's cube.",
                    correct: true,
                    explanation: "Tensors can represent multi-dimensional data including 3D structures."
                },
                {
                    question: "Linearly independent vectors cannot be written as a linear combination of others.",
                    correct: true,
                    explanation: "This is the definition of linear independence."
                },
                {
                    question: "Multiplying any matrix with the identity matrix gives the same matrix.",
                    correct: true,
                    explanation: "AI = A and IA = A for any matrix A."
                }
            ]
        },
        {
            title: "NumPy Basics",
            file: "NumPy",
            multipleChoice: [
                {
                    question: "What is NumPy mainly used for?",
                    options: ["Web development", "Scientific computing with arrays", "Game development"],
                    correct: 1,
                    explanation: "NumPy is designed for efficient numerical computing with multi-dimensional arrays."
                },
                {
                    question: "Which data structure is central in NumPy?",
                    options: ["Python list", "NumPy ndarray", "Dictionary"],
                    correct: 1,
                    explanation: "ndarray (n-dimensional array) is the core data structure in NumPy."
                },
                {
                    question: "What does broadcasting allow in NumPy?",
                    options: ["Running code in parallel", "Operating on arrays of different shapes", "Saving arrays to a file"],
                    correct: 1,
                    explanation: "Broadcasting allows operations between arrays of different shapes."
                },
                {
                    question: "Which library directly builds on top of NumPy arrays?",
                    options: ["Pandas", "Django", "Flask"],
                    correct: 0,
                    explanation: "Pandas is built on top of NumPy and uses NumPy arrays internally."
                }
            ],
            trueFalse: [
                {
                    question: "NumPy operations are usually slower than pure Python lists.",
                    correct: false,
                    explanation: "NumPy operations are typically much faster due to optimized C code."
                },
                {
                    question: "Vectorized operations allow applying functions to arrays without explicit loops.",
                    correct: true,
                    explanation: "Vectorization is a key feature that makes NumPy efficient."
                },
                {
                    question: "np.array([1,2,3]) + 2 results in [3,4,5].",
                    correct: true,
                    explanation: "This demonstrates broadcasting - the scalar 2 is added to each element."
                }
            ]
        },
        {
            title: "Eigenvectors & Eigenvalues",
            file: "Eigenvectors",
            multipleChoice: [
                {
                    question: "In the equation Av = λv, what is v?",
                    options: ["Eigenvalue", "Eigenvector", "Determinant"],
                    correct: 1,
                    explanation: "v is the eigenvector - a vector that doesn't change direction when multiplied by A."
                },
                {
                    question: "Which formula defines the relationship between eigenvalues and eigenvectors?",
                    options: ["Av = λv", "A+v = λ", "v = λA"],
                    correct: 0,
                    explanation: "Av = λv is the fundamental eigenvalue equation."
                },
                {
                    question: "In PCA, eigenvectors are used to:",
                    options: ["Reduce dimensions while keeping variance", "Encrypt data", "Delete features randomly"],
                    correct: 0,
                    explanation: "PCA uses eigenvectors to find directions of maximum variance for dimensionality reduction."
                },
                {
                    question: "Which technique uses eigenvectors for image compression?",
                    options: ["SVD", "Gradient Descent", "Random Forest"],
                    correct: 0,
                    explanation: "Singular Value Decomposition (SVD) uses eigenvectors for compression."
                }
            ],
            trueFalse: [
                {
                    question: "Eigenvectors keep their direction when multiplied by the matrix A.",
                    correct: true,
                    explanation: "This is the defining property of eigenvectors - they only get scaled, not rotated."
                },
                {
                    question: "Eigenvalues represent how much an eigenvector is stretched or shrunk.",
                    correct: true,
                    explanation: "The eigenvalue λ shows the scaling factor applied to the eigenvector."
                },
                {
                    question: "Eigenvectors and eigenvalues are widely used in Machine Learning and AI.",
                    correct: true,
                    explanation: "They're fundamental in PCA, dimensionality reduction, and many ML algorithms."
                }
            ]
        },
        {
            title: "Advanced Linear Algebra",
            file: "linear_algebra.ipynb",
            multipleChoice: [
                {
                    question: "What is the identity matrix?",
                    options: ["A matrix with all zeros", "A square matrix with ones on the diagonal", "A matrix with random values", "A diagonal matrix with eigenvalues"],
                    correct: 1,
                    explanation: "The identity matrix has 1s on the main diagonal and 0s elsewhere."
                },
                {
                    question: "Which operation flips rows into columns?",
                    options: ["Determinant", "Transpose", "Inverse", "Multiplication"],
                    correct: 1,
                    explanation: "Transpose (A^T) converts rows to columns and vice versa."
                },
                {
                    question: "When does a square matrix have an inverse?",
                    options: ["When its determinant is zero", "When its determinant is non-zero", "Only when it is diagonal", "Only when it is symmetric"],
                    correct: 1,
                    explanation: "A matrix is invertible if and only if its determinant is non-zero."
                },
                {
                    question: "Multiplying any matrix A by the identity matrix I results in:",
                    options: ["Zero matrix", "A again", "Transpose of A", "Inverse of A"],
                    correct: 1,
                    explanation: "AI = A and IA = A - the identity matrix acts like 1 in multiplication."
                }
            ],
            trueFalse: [
                {
                    question: "A determinant can tell if a matrix is invertible.",
                    correct: true,
                    explanation: "det(A) ≠ 0 means A is invertible, det(A) = 0 means A is singular."
                },
                {
                    question: "Matrix-vector multiplication produces another matrix.",
                    correct: false,
                    explanation: "Matrix-vector multiplication produces a vector, not a matrix."
                },
                {
                    question: "Transpose of a matrix changes rows into columns.",
                    correct: true,
                    explanation: "This is the definition of matrix transpose."
                }
            ]
        },
        {
            title: "Vector Spaces",
            file: "Vector_Spaces.ipynb",
            multipleChoice: [
                {
                    question: "What does it mean if vectors are linearly independent?",
                    options: ["They all lie on the same line", "No vector can be written as a linear combination of others", "Their determinant is always zero", "They form a zero matrix"],
                    correct: 1,
                    explanation: "Linear independence means no vector can be expressed as a combination of the others."
                },
                {
                    question: "What is the span of a set of vectors?",
                    options: ["A single eigenvector", "All possible linear combinations of those vectors", "Only the zero vector", "The determinant of the matrix"],
                    correct: 1,
                    explanation: "The span is the set of all possible linear combinations of the vectors."
                },
                {
                    question: "What is the dimension of a vector space?",
                    options: ["The number of rows in the matrix", "The number of columns in the matrix", "The number of vectors in a basis", "The determinant of the basis"],
                    correct: 2,
                    explanation: "The dimension is the number of vectors in any basis for the space."
                },
                {
                    question: "Which set of vectors forms a basis?",
                    options: ["Any set of vectors", "Linearly independent vectors that span the space", "Only orthogonal vectors", "Only unit vectors"],
                    correct: 1,
                    explanation: "A basis must be linearly independent and span the entire space."
                }
            ],
            trueFalse: [
                {
                    question: "A basis is always formed by linearly dependent vectors.",
                    correct: false,
                    explanation: "A basis must consist of linearly independent vectors."
                },
                {
                    question: "The zero vector can never be part of a basis.",
                    correct: true,
                    explanation: "The zero vector is always linearly dependent and cannot be part of a basis."
                },
                {
                    question: "The span of two non-parallel vectors in 2D is the entire plane.",
                    correct: true,
                    explanation: "Two non-parallel vectors in 2D span the entire 2D space."
                }
            ]
        },
        {
            title: "NumPy Implementation",
            file: "1_NumPy.ipynb",
            multipleChoice: [
                {
                    question: "What is the main data structure in NumPy?",
                    options: ["Python list", "ndarray", "Dictionary", "Tuple"],
                    correct: 1,
                    explanation: "ndarray (n-dimensional array) is NumPy's primary data structure."
                },
                {
                    question: "What does broadcasting allow?",
                    options: ["Running code on multiple CPUs", "Operations on arrays of different shapes", "Printing large arrays faster", "Storing data on disk"],
                    correct: 1,
                    explanation: "Broadcasting enables operations between arrays of different shapes."
                },
                {
                    question: "Which function computes the dot product in NumPy?",
                    options: ["np.product", "np.multiply", "np.dot", "np.cross"],
                    correct: 2,
                    explanation: "np.dot computes the dot product of two arrays."
                },
                {
                    question: "Which function solves systems of linear equations?",
                    options: ["np.linalg.inv", "np.linalg.solve", "np.linalg.det", "np.linalg.transpose"],
                    correct: 1,
                    explanation: "np.linalg.solve solves the system Ax = b for x."
                }
            ],
            trueFalse: [
                {
                    question: "NumPy arrays are slower than Python lists.",
                    correct: false,
                    explanation: "NumPy arrays are typically much faster due to optimized C implementation."
                },
                {
                    question: "np.mean and np.std are examples of statistical functions in NumPy.",
                    correct: true,
                    explanation: "NumPy provides many statistical functions including mean and standard deviation."
                },
                {
                    question: "NumPy is the foundation for many Python data science libraries.",
                    correct: true,
                    explanation: "Pandas, SciPy, and many other libraries are built on top of NumPy."
                }
            ]
        },
        {
            title: "Vector Spaces Implementation",
            file: "2_Vector Spaces.ipynb",
            multipleChoice: [
                {
                    question: "What does it mean if vectors are linearly independent?",
                    options: ["They all lie on the same line", "No vector can be written as a linear combination of others", "Their determinant is always zero", "They form a zero matrix"],
                    correct: 1,
                    explanation: "Linear independence means no vector can be expressed as a combination of others."
                },
                {
                    question: "What is the span of a set of vectors?",
                    options: ["A single eigenvector", "All possible linear combinations of those vectors", "Only the zero vector", "The determinant of the matrix"],
                    correct: 1,
                    explanation: "The span is the set of all possible linear combinations of the vectors."
                },
                {
                    question: "What is the dimension of a vector space?",
                    options: ["The number of rows in the matrix", "The number of vectors in a basis", "The number of columns in the matrix", "The determinant of the basis"],
                    correct: 1,
                    explanation: "The dimension is the number of vectors in any basis for the space."
                },
                {
                    question: "Which set of vectors forms a basis?",
                    options: ["Any set of vectors", "Linearly independent vectors that span the space", "Only orthogonal vectors", "Only unit vectors"],
                    correct: 1,
                    explanation: "A basis must be linearly independent and span the entire space."
                }
            ],
            trueFalse: [
                {
                    question: "A basis is always formed by linearly dependent vectors.",
                    correct: false,
                    explanation: "A basis must consist of linearly independent vectors."
                },
                {
                    question: "The zero vector can never be part of a basis.",
                    correct: true,
                    explanation: "The zero vector is always linearly dependent and cannot be part of a basis."
                },
                {
                    question: "The span of two non-parallel vectors in 2D is the entire plane.",
                    correct: true,
                    explanation: "Two non-parallel vectors in 2D span the entire 2D space."
                }
            ]
        },
        {
            title: "Matrix Algebra",
            file: "3_Matrix Algebra.ipynb",
            multipleChoice: [
                {
                    question: "Which condition is required for matrix multiplication A(m×n) × B(n×p)?",
                    options: ["Always valid for any sizes", "Columns of A = rows of B", "Rows of A = rows of B", "Both matrices must be square"],
                    correct: 1,
                    explanation: "Matrix multiplication requires the number of columns in A to equal the number of rows in B."
                },
                {
                    question: "Which operation flips rows into columns?",
                    options: ["Determinant", "Transpose", "Inverse", "Multiplication"],
                    correct: 1,
                    explanation: "Transpose (A^T) converts rows to columns and vice versa."
                },
                {
                    question: "Which matrix has ones on the diagonal and zeros elsewhere?",
                    options: ["Zero matrix", "Identity matrix", "Diagonal matrix", "Inverse matrix"],
                    correct: 1,
                    explanation: "The identity matrix has 1s on the main diagonal and 0s elsewhere."
                },
                {
                    question: "When is a square matrix invertible?",
                    options: ["When determinant ≠ 0", "When determinant = 0", "Always invertible", "Only if it is diagonal"],
                    correct: 0,
                    explanation: "A matrix is invertible if and only if its determinant is non-zero."
                }
            ],
            trueFalse: [
                {
                    question: "Determinant of a matrix helps decide if it is invertible.",
                    correct: true,
                    explanation: "det(A) ≠ 0 means A is invertible, det(A) = 0 means A is singular."
                },
                {
                    question: "Matrix-vector multiplication always produces another matrix.",
                    correct: false,
                    explanation: "Matrix-vector multiplication produces a vector, not a matrix."
                },
                {
                    question: "Multiplying any matrix A by the identity matrix I gives back A.",
                    correct: true,
                    explanation: "AI = A and IA = A - the identity matrix acts like 1 in multiplication."
                }
            ]
        },
        {
            title: "Introduction to Linear Algebra",
            file: "intro-to-linear-algebra.ipynb",
            multipleChoice: [
                {
                    question: "Which of the following is a scalar?",
                    options: ["[1,2,3]", "7", "[[1,2],[3,4]]", "Rubik's cube"],
                    correct: 1,
                    explanation: "A scalar is a single number, like 7."
                },
                {
                    question: "Which data structure is one-dimensional?",
                    options: ["Scalar", "Vector", "Matrix", "Tensor"],
                    correct: 1,
                    explanation: "A vector is a one-dimensional array of numbers."
                },
                {
                    question: "Which of the following is two-dimensional?",
                    options: ["Vector", "Matrix", "Scalar", "Tensor"],
                    correct: 1,
                    explanation: "A matrix is a two-dimensional array of numbers."
                },
                {
                    question: "Which is used to represent higher-dimensional data such as images or 3D cubes?",
                    options: ["Scalar", "Vector", "Matrix", "Tensor"],
                    correct: 3,
                    explanation: "Tensors can represent multi-dimensional data like images (3D) or 3D objects."
                }
            ],
            trueFalse: [
                {
                    question: "A vector is a collection of scalars.",
                    correct: true,
                    explanation: "A vector is an ordered collection of scalar values."
                },
                {
                    question: "A tensor is a group of matrices, usually 3D or higher.",
                    correct: true,
                    explanation: "Tensors generalize matrices to higher dimensions."
                },
                {
                    question: "Linear algebra concepts are widely used in PCA and neural networks.",
                    correct: true,
                    explanation: "Linear algebra is fundamental to many machine learning algorithms."
                }
            ]
        },
        {
            title: "Statistics Fundamentals",
            file: "Statistics.pptx",
            multipleChoice: [
                {
                    question: "Which of the following is an example of qualitative data?",
                    options: ["Age", "Income", "Eye color", "Weight"],
                    correct: 2,
                    explanation: "Eye color is categorical/qualitative data, while age, income, and weight are quantitative."
                },
                {
                    question: "Which sampling method selects every nᵗʰ individual?",
                    options: ["Random sampling", "Stratified sampling", "Cluster sampling", "Systematic sampling"],
                    correct: 3,
                    explanation: "Systematic sampling selects every nth element from a population."
                },
                {
                    question: "Which measure is most affected by outliers?",
                    options: ["Mean", "Median", "Mode", "Quartile"],
                    correct: 0,
                    explanation: "The mean is most sensitive to outliers because it uses all values in the calculation."
                },
                {
                    question: "Which analysis type answers 'What happened?'",
                    options: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"],
                    correct: 0,
                    explanation: "Descriptive analysis describes what has already happened."
                }
            ],
            trueFalse: [
                {
                    question: "Standard deviation is the square root of variance.",
                    correct: true,
                    explanation: "σ = √σ² - standard deviation is the square root of variance."
                },
                {
                    question: "Quartiles divide ordered data into three equal parts.",
                    correct: false,
                    explanation: "Quartiles divide data into four equal parts, not three."
                },
                {
                    question: "A z-score greater than 2 (|z| > 2) often indicates an outlier.",
                    correct: true,
                    explanation: "Z-scores beyond ±2 are often considered outliers in many contexts."
                }
            ]
        },
        {
            title: "Applied Statistics",
            file: "Applied_statistics.ipynb",
            multipleChoice: [
                {
                    question: "Which measure is least affected by outliers?",
                    options: ["Mean", "Median", "Mode", "Variance"],
                    correct: 1,
                    explanation: "The median is least affected by outliers because it's based on the middle value."
                },
                {
                    question: "What does a correlation coefficient of -0.9 indicate?",
                    options: ["Strong negative relationship", "No relationship", "Strong positive relationship", "Weak positive relationship"],
                    correct: 0,
                    explanation: "A correlation of -0.9 indicates a strong negative linear relationship."
                },
                {
                    question: "Which test is commonly used to compare means between two groups?",
                    options: ["Chi-square test", "t-test", "ANOVA", "Z-test"],
                    correct: 1,
                    explanation: "The t-test is used to compare means between two groups."
                },
                {
                    question: "A z-score of 0 means:",
                    options: ["The value is equal to the mean", "The value is below the mean", "The value is an outlier", "The value is above the mean"],
                    correct: 0,
                    explanation: "A z-score of 0 means the value equals the mean of the distribution."
                }
            ],
            trueFalse: [
                {
                    question: "Variance is the square root of the standard deviation.",
                    correct: false,
                    explanation: "Standard deviation is the square root of variance, not the other way around."
                },
                {
                    question: "Probability values always range between 0 and 1.",
                    correct: true,
                    explanation: "Probabilities are always between 0 (impossible) and 1 (certain)."
                },
                {
                    question: "A high absolute correlation (close to ±1) means a stronger relationship.",
                    correct: true,
                    explanation: "Correlation closer to ±1 indicates a stronger linear relationship."
                }
            ]
        }
    ]
};

// Quiz Data for Week 3
const week3Data = {
    title: "Exploratory Data Analysis (EDA) & Pandas",
    sections: [
        {
            title: "EDA Fundamentals",
            file: "EDA",
            multipleChoice: [
                {
                    question: "Which of the following describes raw facts and figures?",
                    options: ["Information", "Insights", "Data", "Value"],
                    correct: 2,
                    explanation: "Data represents raw facts and figures before any processing or analysis."
                },
                {
                    question: "What type of analytics explains why something happened?",
                    options: ["Descriptive", "Diagnostic", "Predictive", "Prescriptive"],
                    correct: 1,
                    explanation: "Diagnostic analytics focuses on understanding why certain events occurred."
                },
                {
                    question: "Which type of analytics forecasts the future?",
                    options: ["Diagnostic", "Prescriptive", "Predictive", "Descriptive"],
                    correct: 2,
                    explanation: "Predictive analytics uses historical data to forecast future trends and outcomes."
                },
                {
                    question: "Which step in the workflow involves cleaning and organizing data?",
                    options: ["Ask", "Prepare", "Analyze", "Act"],
                    correct: 1,
                    explanation: "The Prepare step involves cleaning, organizing, and structuring the data for analysis."
                },
                {
                    question: "Which of these is an example of Prescriptive Analytics?",
                    options: ["Summarizing sales from last year", "Explaining why sales increased", "Forecasting next month's demand", "Recommending a new pricing strategy"],
                    correct: 3,
                    explanation: "Prescriptive analytics provides recommendations and suggests actions to take."
                },
                {
                    question: "Which method is a structured way of getting data from services?",
                    options: ["Direct scraping", "APIs", "Copy-paste", "Manual entry"],
                    correct: 1,
                    explanation: "APIs provide a structured and reliable way to access data from various services."
                },
                {
                    question: "Which file formats are text-based encodings?",
                    options: ["Parquet, Avro", "ORC, Avro", "CSV, JSON, XML", "Parquet, ORC"],
                    correct: 2,
                    explanation: "CSV, JSON, and XML are text-based formats that can be read by humans."
                }
            ],
            trueFalse: [
                {
                    question: "Data becomes information after it is cleaned and organized.",
                    correct: true,
                    explanation: "Processing and organizing raw data transforms it into meaningful information."
                },
                {
                    question: "Insights explain why something happened.",
                    correct: true,
                    explanation: "Insights provide deeper understanding and explanations of patterns in data."
                },
                {
                    question: "Value in data analytics means storing data in a database.",
                    correct: false,
                    explanation: "Value refers to actionable insights that drive business decisions and outcomes."
                },
                {
                    question: "APIs are less reliable than web scraping.",
                    correct: false,
                    explanation: "APIs are generally more reliable and stable than web scraping methods."
                },
                {
                    question: "Batch processing is used for historical analysis.",
                    correct: true,
                    explanation: "Batch processing is ideal for analyzing large volumes of historical data."
                },
                {
                    question: "Stream processing means data is analyzed as it arrives.",
                    correct: true,
                    explanation: "Stream processing analyzes data in real-time as it flows into the system."
                },
                {
                    question: "Predictive analytics only describes past events.",
                    correct: false,
                    explanation: "Predictive analytics forecasts future events based on historical patterns."
                }
            ]
        },
        {
            title: "What is EDA",
            file: "1_whatis_eda.ipynb",
            multipleChoice: [
                {
                    question: "What is the first step in Exploratory Data Analysis (EDA)?",
                    options: ["Modeling", "Data Cleaning", "Formulating Questions", "Visualization"],
                    correct: 2,
                    explanation: "EDA starts with formulating clear questions about what you want to understand from the data."
                },
                {
                    question: "Which of the following is NOT an objective of EDA?",
                    options: ["Discover patterns", "Spot anomalies", "Train a final model", "Check assumptions"],
                    correct: 2,
                    explanation: "Training a final model is not an EDA objective - EDA focuses on exploration and understanding."
                },
                {
                    question: "Which method can be used to handle missing values?",
                    options: ["Remove rows", "Impute with mean/median", "Forward fill", "All of the above"],
                    correct: 3,
                    explanation: "All these methods are valid approaches for handling missing values in data."
                },
                {
                    question: "Which of the following is a data source for EDA?",
                    options: ["CSV and Excel files", "Web scraping", "APIs", "All of the above"],
                    correct: 3,
                    explanation: "EDA can work with data from various sources including files, web scraping, and APIs."
                },
                {
                    question: "Which option is an example of data cleaning?",
                    options: ["Removing duplicates", "Standardizing column names", "Dropping irrelevant features", "All of the above"],
                    correct: 3,
                    explanation: "All these activities are part of the data cleaning process in EDA."
                },
                {
                    question: "Which imputation method replaces missing values with the previous row's value?",
                    options: ["Median", "Mode", "Forward fill", "Interpolation"],
                    correct: 2,
                    explanation: "Forward fill (ffill) uses the previous value to fill missing data."
                },
                {
                    question: "Which step ensures feature names and data formats are consistent?",
                    options: ["Data modeling", "Data visualization", "Standardization", "Data ingestion"],
                    correct: 2,
                    explanation: "Standardization ensures consistent naming conventions and data formats across the dataset."
                }
            ],
            trueFalse: [
                {
                    question: "EDA starts by formulating clear questions.",
                    correct: true,
                    explanation: "Starting with clear questions helps guide the exploratory analysis process."
                },
                {
                    question: "One of the EDA objectives is to frame hypotheses.",
                    correct: true,
                    explanation: "EDA helps form hypotheses about relationships and patterns in the data."
                },
                {
                    question: "APIs cannot be used as a data source in EDA.",
                    correct: false,
                    explanation: "APIs are excellent data sources for EDA, providing structured access to data."
                },
                {
                    question: "Removing duplicates is part of data cleaning.",
                    correct: true,
                    explanation: "Duplicate removal is a fundamental data cleaning step in EDA."
                },
                {
                    question: "Interpolation is a method to handle missing values.",
                    correct: true,
                    explanation: "Interpolation estimates missing values based on surrounding data points."
                },
                {
                    question: "Standardizing data means converting it into consistent formats.",
                    correct: true,
                    explanation: "Standardization ensures data consistency across different sources and formats."
                },
                {
                    question: "Data loading is usually the final step in EDA.",
                    correct: false,
                    explanation: "Data loading is typically one of the first steps in the EDA process."
                }
            ]
        },
        {
            title: "EDA Use Case Solution",
            file: "EDA explain - usecase1_Solution.ipynb",
            multipleChoice: [
                {
                    question: "Which Python library is mainly used for data manipulation?",
                    options: ["NumPy", "Pandas", "Seaborn", "Matplotlib"],
                    correct: 1,
                    explanation: "Pandas is the primary library for data manipulation and analysis in Python."
                },
                {
                    question: "Which function is used to load a CSV file into a DataFrame?",
                    options: ["read()", "load_csv()", "pd.read_csv()", "import_csv()"],
                    correct: 2,
                    explanation: "pd.read_csv() is the standard Pandas function for reading CSV files."
                },
                {
                    question: "What does the .shape method of a DataFrame return?",
                    options: ["Column names", "Number of rows and columns", "Summary statistics", "Data types of columns"],
                    correct: 1,
                    explanation: ".shape returns a tuple with (rows, columns) dimensions of the DataFrame."
                },
                {
                    question: "Which library is commonly used for statistical functions like z-score?",
                    options: ["Seaborn", "SciPy", "Pandas", "Matplotlib"],
                    correct: 1,
                    explanation: "SciPy provides statistical functions including z-score calculations."
                },
                {
                    question: "Which type of data profiling is about counting frequencies?",
                    options: ["Numerical profiling", "Categorical profiling", "Outlier detection", "Visualization"],
                    correct: 1,
                    explanation: "Categorical profiling involves counting frequencies of different categories."
                },
                {
                    question: "Which library is designed specifically for visualizations?",
                    options: ["Pandas", "NumPy", "Seaborn", "SciPy"],
                    correct: 2,
                    explanation: "Seaborn is built on top of Matplotlib and designed for statistical visualizations."
                },
                {
                    question: "What is the purpose of using z-score in EDA?",
                    options: ["To fill missing values", "To standardize variable names", "To detect outliers", "To count categories"],
                    correct: 2,
                    explanation: "Z-score helps identify outliers by measuring how many standard deviations a value is from the mean."
                }
            ],
            trueFalse: [
                {
                    question: "Pandas is mainly used for numerical computations only.",
                    correct: false,
                    explanation: "Pandas handles both numerical and categorical data, not just numerical computations."
                },
                {
                    question: "The pd.read_csv() function converts a CSV file into a DataFrame.",
                    correct: true,
                    explanation: "pd.read_csv() reads CSV files and creates Pandas DataFrames."
                },
                {
                    question: ".shape gives the number of rows and columns of a dataset.",
                    correct: true,
                    explanation: ".shape returns the dimensions (rows, columns) of the DataFrame."
                },
                {
                    question: "Seaborn is a Python library mainly used for creating plots.",
                    correct: true,
                    explanation: "Seaborn is a statistical data visualization library built on Matplotlib."
                },
                {
                    question: "Data profiling is the process of summarizing and examining the dataset.",
                    correct: true,
                    explanation: "Data profiling provides an overview of the dataset's structure and characteristics."
                },
                {
                    question: "z-score is used to detect missing values in a dataset.",
                    correct: false,
                    explanation: "Z-score is used for outlier detection, not for finding missing values."
                },
                {
                    question: "Categorical profiling involves counting how often each category appears.",
                    correct: true,
                    explanation: "Categorical profiling analyzes the frequency distribution of categorical variables."
                }
            ]
        },
        {
            title: "Web Scraping",
            file: "2_Web_Scraping.ipynb",
            multipleChoice: [
                {
                    question: "Which tag defines the root element of an HTML page?",
                    options: ["<body>", "<head>", "<html>", "<div>"],
                    correct: 2,
                    explanation: "<html> is the root element that contains all other HTML elements."
                },
                {
                    question: "Which tag contains meta-information like title and scripts?",
                    options: ["<head>", "<body>", "<p>", "<h1>"],
                    correct: 0,
                    explanation: "<head> contains metadata, title, and script references."
                },
                {
                    question: "Which tag is used to define a hyperlink?",
                    options: ["<a>", "<link>", "<p>", "<div>"],
                    correct: 0,
                    explanation: "<a> (anchor) tag is used to create hyperlinks in HTML."
                },
                {
                    question: "What does <h1> represent?",
                    options: ["A hyperlink", "The largest heading", "A paragraph", "A section divider"],
                    correct: 1,
                    explanation: "<h1> represents the main heading, typically the largest and most important."
                },
                {
                    question: "Which tag is commonly used as a container for other elements?",
                    options: ["<div>", "<span>", "<head>", "<html>"],
                    correct: 0,
                    explanation: "<div> is a block-level container used to group and organize other HTML elements."
                },
                {
                    question: "Which Python library is commonly used for web scraping?",
                    options: ["Pandas", "BeautifulSoup", "NumPy", "Matplotlib"],
                    correct: 1,
                    explanation: "BeautifulSoup is a popular library for parsing HTML and extracting data from web pages."
                },
                {
                    question: "What does the <title> tag do?",
                    options: ["Displays the page heading", "Defines the page title in the browser tab", "Creates a link", "Adds metadata"],
                    correct: 1,
                    explanation: "<title> sets the text that appears in the browser tab and bookmarks."
                }
            ],
            trueFalse: [
                {
                    question: "The <body> tag contains visible content of the page.",
                    correct: true,
                    explanation: "<body> contains all the visible content that users see on the webpage."
                },
                {
                    question: "<p> is used to define a paragraph.",
                    correct: true,
                    explanation: "<p> tag defines paragraph elements in HTML."
                },
                {
                    question: "<a> is used to define an image.",
                    correct: false,
                    explanation: "<a> is for hyperlinks, <img> is used for images."
                },
                {
                    question: "<div> is often used as a container for elements.",
                    correct: true,
                    explanation: "<div> is a versatile container element for grouping and organizing content."
                },
                {
                    question: "Web scraping is always more reliable than APIs.",
                    correct: false,
                    explanation: "APIs are generally more reliable and stable than web scraping methods."
                },
                {
                    question: "<h1> defines the smallest heading in HTML.",
                    correct: false,
                    explanation: "<h1> is the largest heading, <h6> is the smallest."
                },
                {
                    question: "BeautifulSoup is a Python library used in web scraping.",
                    correct: true,
                    explanation: "BeautifulSoup is a powerful library for parsing HTML and extracting data."
                }
            ]
        },
        {
            title: "Pandas Introduction",
            file: "1_pandas intro_pandasseries_pandasDataframe.ipynb",
            multipleChoice: [
                {
                    question: "Which Python library is mainly used for data analysis and tabular structures?",
                    options: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
                    correct: 1,
                    explanation: "Pandas is specifically designed for data analysis and working with tabular data structures."
                },
                {
                    question: "What is a Series in Pandas?",
                    options: ["2D tabular data", "A one-dimensional array with labels", "A database table", "A chart"],
                    correct: 1,
                    explanation: "A Series is a one-dimensional labeled array that can hold various data types."
                },
                {
                    question: "What is a DataFrame in Pandas?",
                    options: ["Single column of data", "A list of numbers", "A 2D table with labeled rows and columns", "A function in NumPy"],
                    correct: 2,
                    explanation: "A DataFrame is a 2D labeled data structure with columns that can be of different types."
                },
                {
                    question: "Which statement is true about DataFrame columns?",
                    options: ["Each column is a Series", "Each column is a list", "Each column is a dictionary", "Each column is a NumPy array only"],
                    correct: 0,
                    explanation: "Each column in a DataFrame is essentially a Pandas Series with its own index."
                },
                {
                    question: "What role does the Index play in Pandas?",
                    options: ["Stores formulas", "Labels rows for identification", "Defines column names", "Stores metadata only"],
                    correct: 1,
                    explanation: "The Index provides labels for rows, making it easy to identify and access specific rows."
                },
                {
                    question: "Which function is used to import Pandas?",
                    options: ["import pandas as np", "import pandas as pd", "import pandas as pn", "import pandas"],
                    correct: 1,
                    explanation: "The conventional alias for Pandas is 'pd' - import pandas as pd."
                },
                {
                    question: "Which of these tools can Pandas work closely with?",
                    options: ["Excel", "SQL Databases", "NumPy", "All of the above"],
                    correct: 3,
                    explanation: "Pandas integrates well with Excel files, SQL databases, NumPy, and many other data sources."
                }
            ],
            trueFalse: [
                {
                    question: "Pandas is mainly used for data visualization only.",
                    correct: false,
                    explanation: "Pandas is primarily for data manipulation and analysis, not just visualization."
                },
                {
                    question: "A Series is one-dimensional.",
                    correct: true,
                    explanation: "A Series is a one-dimensional labeled array in Pandas."
                },
                {
                    question: "A DataFrame is two-dimensional.",
                    correct: true,
                    explanation: "A DataFrame is a 2D labeled data structure with rows and columns."
                },
                {
                    question: "Each DataFrame column is stored as a Series.",
                    correct: true,
                    explanation: "Each column in a DataFrame is essentially a Pandas Series."
                },
                {
                    question: "Indexing is optional in Pandas.",
                    correct: false,
                    explanation: "Indexing is fundamental to Pandas - it provides labels for data identification."
                },
                {
                    question: "Pandas can be installed using both pip and conda.",
                    correct: true,
                    explanation: "Pandas can be installed via pip, conda, or other package managers."
                },
                {
                    question: "DataFrames can store heterogeneous (mixed-type) data.",
                    correct: true,
                    explanation: "DataFrames can contain columns with different data types (numbers, text, dates, etc.)."
                }
            ]
        },
        {
            title: "Boolean Indexing",
            file: "2_Boolean Indexing.ipynb",
            multipleChoice: [
                {
                    question: "Boolean indexing in Pandas is mainly used for:",
                    options: ["Sorting data", "Filtering rows based on conditions", "Creating charts", "Merging DataFrames"],
                    correct: 1,
                    explanation: "Boolean indexing allows you to filter DataFrame rows based on boolean conditions."
                },
                {
                    question: "Which operator represents greater than?",
                    options: ["=", "!=", ">", ">="],
                    correct: 2,
                    explanation: "The > operator represents greater than in boolean indexing."
                },
                {
                    question: "Which operator is used for logical AND in Pandas?",
                    options: ["&&", "&", "and", "+"],
                    correct: 1,
                    explanation: "In Pandas, use & for logical AND operations (not &&)."
                },
                {
                    question: "What does the condition df['age'] < 25 produce?",
                    options: ["A DataFrame", "A Series of True/False values", "A list of names", "An error"],
                    correct: 1,
                    explanation: "Boolean conditions return a Series of True/False values indicating which rows meet the condition."
                },
                {
                    question: "Which operator represents NOT in Boolean indexing?",
                    options: ["!", "~", "^", "#"],
                    correct: 1,
                    explanation: "The ~ operator represents NOT in Pandas boolean indexing."
                },
                {
                    question: "What does df[df['salary'] >= 20000] return?",
                    options: ["All rows", "Only rows with salary less than 20000", "Rows with salary 20000 or more", "Column names"],
                    correct: 2,
                    explanation: "This returns only the rows where the salary column value is 20000 or greater."
                },
                {
                    question: "Which logical operator is used for OR?",
                    options: ["|", "&", "+", "^"],
                    correct: 0,
                    explanation: "The | operator represents logical OR in Pandas boolean indexing."
                }
            ],
            trueFalse: [
                {
                    question: "Boolean indexing allows filtering rows based on conditions.",
                    correct: true,
                    explanation: "Boolean indexing is a powerful way to select rows that meet specific criteria."
                },
                {
                    question: "The operator == checks for equality.",
                    correct: true,
                    explanation: "The == operator checks if values are equal in boolean indexing."
                },
                {
                    question: "& is used for OR in Boolean logic.",
                    correct: false,
                    explanation: "& is used for AND, | is used for OR in Pandas boolean indexing."
                },
                {
                    question: "Boolean conditions return a Series of True/False values.",
                    correct: true,
                    explanation: "Boolean conditions create a mask of True/False values that can be used to filter data."
                },
                {
                    question: "The operator ~ means NOT in Pandas.",
                    correct: true,
                    explanation: "The ~ operator negates boolean conditions in Pandas."
                },
                {
                    question: "df['age'] != 30 selects only rows where age equals 30.",
                    correct: false,
                    explanation: "df['age'] != 30 selects rows where age is NOT equal to 30."
                },
                {
                    question: "Boolean indexing can combine multiple conditions.",
                    correct: true,
                    explanation: "You can combine multiple boolean conditions using & (AND) and | (OR) operators."
                }
            ]
        },
        {
            title: "Sorting",
            file: "3_sorting.ipynb",
            multipleChoice: [
                {
                    question: "Which function sorts a Series by its values?",
                    options: ["sort_index()", "order()", "sort_values()", "arrange()"],
                    correct: 2,
                    explanation: "sort_values() sorts a Series by its actual values."
                },
                {
                    question: "What does ascending=False mean in sorting?",
                    options: ["Sort alphabetically", "Sort numerically", "Sort in descending order", "Sort by index"],
                    correct: 2,
                    explanation: "ascending=False sorts values in descending order (largest to smallest)."
                },
                {
                    question: "Which function sorts rows by their index labels?",
                    options: ["sort()", "sort_index()", "sort_values()", "rank()"],
                    correct: 1,
                    explanation: "sort_index() sorts DataFrame rows based on their index labels."
                },
                {
                    question: "What happens if you run movies.title.sort_values()?",
                    options: ["Sorts titles alphabetically", "Sorts movies by duration", "Sorts movies by index", "Error"],
                    correct: 0,
                    explanation: "This sorts the title column alphabetically."
                },
                {
                    question: "Which parameter controls ascending or descending sorting?",
                    options: ["order=", "by=", "ascending=", "sort="],
                    correct: 2,
                    explanation: "The ascending parameter controls whether sorting is in ascending (True) or descending (False) order."
                },
                {
                    question: "Which function sorts a DataFrame based on a specific column?",
                    options: ["sort_values(by='column')", "order_by('column')", "arrange('column')", "rank('column')"],
                    correct: 0,
                    explanation: "sort_values(by='column') sorts a DataFrame based on the specified column."
                },
                {
                    question: "What does movies.sort_index(ascending=False) do?",
                    options: ["Sorts by values in descending order", "Sorts by index in descending order", "Sorts by title column alphabetically", "Returns an error"],
                    correct: 1,
                    explanation: "This sorts the DataFrame by index labels in descending order."
                }
            ],
            trueFalse: [
                {
                    question: "sort_values() can be applied to both Series and DataFrames.",
                    correct: true,
                    explanation: "sort_values() works on both Series and DataFrames for sorting by values."
                },
                {
                    question: "By default, sort_values() sorts in descending order.",
                    correct: false,
                    explanation: "By default, sort_values() sorts in ascending order (ascending=True)."
                },
                {
                    question: "sort_index() sorts based on index labels.",
                    correct: true,
                    explanation: "sort_index() sorts based on the index labels, not the actual values."
                },
                {
                    question: "You cannot sort a DataFrame by more than one column.",
                    correct: false,
                    explanation: "You can sort by multiple columns by passing a list to the by parameter."
                },
                {
                    question: "ascending=True means sort from small to large or A–Z.",
                    correct: true,
                    explanation: "ascending=True sorts from smallest to largest values or alphabetically A to Z."
                },
                {
                    question: "Setting inplace=True updates the DataFrame without creating a copy.",
                    correct: true,
                    explanation: "inplace=True modifies the original DataFrame instead of returning a new one."
                },
                {
                    question: "Sorting is only possible on numerical data.",
                    correct: false,
                    explanation: "Sorting works on various data types including strings, numbers, and dates."
                }
            ]
        },
        {
            title: "Aggregation and Grouping",
            file: "4_Aggregation and Grouping.ipynb",
            multipleChoice: [
                {
                    question: "Which of the following is an example of an aggregation function?",
                    options: ["groupby()", "sum()", "merge()", "join()"],
                    correct: 1,
                    explanation: "sum() is an aggregation function that calculates the sum of values."
                },
                {
                    question: "What does ser.mean() return for a Pandas Series?",
                    options: ["Maximum value", "Average value", "Median value", "Count of values"],
                    correct: 1,
                    explanation: "ser.mean() returns the average (mean) value of the Series."
                },
                {
                    question: "For a DataFrame, what do aggregation functions usually return?",
                    options: ["A single value", "Results for each column", "Only index values", "Nothing"],
                    correct: 1,
                    explanation: "Aggregation functions on DataFrames typically return results for each column."
                },
                {
                    question: "Which method is used to group data in Pandas?",
                    options: ["aggregate()", "groupby()", "sort()", "pivot()"],
                    correct: 1,
                    explanation: "groupby() is the method used to group data in Pandas."
                },
                {
                    question: "What will df.groupby('city')['sales'].sum() return?",
                    options: ["Total sales for each city", "Average sales across all cities", "Maximum sales in dataset", "Number of cities"],
                    correct: 0,
                    explanation: "This groups by city and calculates the sum of sales for each city."
                },
                {
                    question: "What is the purpose of grouping data?",
                    options: ["Sorting columns", "Splitting data into subsets for analysis", "Renaming indexes", "Dropping rows"],
                    correct: 1,
                    explanation: "Grouping splits data into subsets to analyze patterns within each group."
                },
                {
                    question: "Which dataset was used as an example in this file?",
                    options: ["Titanic", "Planets", "Movies", "Iris"],
                    correct: 1,
                    explanation: "The Planets dataset was used for examples in this notebook."
                }
            ],
            trueFalse: [
                {
                    question: "Aggregation in Pandas can calculate mean, sum, min, and max.",
                    correct: true,
                    explanation: "Pandas provides various aggregation functions including mean, sum, min, max, and more."
                },
                {
                    question: "A Series aggregation always returns multiple values.",
                    correct: false,
                    explanation: "A Series aggregation typically returns a single value (e.g., mean, sum)."
                },
                {
                    question: "A DataFrame aggregation typically returns results per column.",
                    correct: true,
                    explanation: "When aggregating a DataFrame, you usually get results for each column."
                },
                {
                    question: "The groupby() method is used for merging datasets.",
                    correct: false,
                    explanation: "groupby() is for grouping data, not merging datasets."
                },
                {
                    question: "Grouping is useful for analyzing subsets of data.",
                    correct: true,
                    explanation: "Grouping allows you to analyze patterns and statistics within different subsets of your data."
                },
                {
                    question: "Aggregation cannot be applied after grouping.",
                    correct: false,
                    explanation: "Aggregation is commonly applied after grouping to calculate statistics for each group."
                },
                {
                    question: "The Planets dataset was used for examples in this notebook.",
                    correct: true,
                    explanation: "The Planets dataset was used to demonstrate aggregation and grouping concepts."
                }
            ]
        },
        {
            title: "Datetime Columns",
            file: "5_Datetime_columns.ipynb",
            multipleChoice: [
                {
                    question: "Which module in Python is used for working with dates and times?",
                    options: ["time", "calendar", "datetime", "date"],
                    correct: 2,
                    explanation: "The datetime module provides classes for working with dates and times."
                },
                {
                    question: "Which function returns the current date and time?",
                    options: ["datetime.today()", "datetime.now()", "datetime.current()", "datetime.todaytime()"],
                    correct: 1,
                    explanation: "datetime.now() returns the current date and time."
                },
                {
                    question: "What does x.year return from a datetime object?",
                    options: ["The month", "The day", "The year", "The weekday name"],
                    correct: 2,
                    explanation: "x.year returns the year component of a datetime object."
                },
                {
                    question: "Which code in strftime() returns the full name of the weekday?",
                    options: ["%d", "%A", "%a", "%m"],
                    correct: 1,
                    explanation: "%A returns the full weekday name (e.g., 'Monday')."
                },
                {
                    question: "What does the directive %H return in strftime()?",
                    options: ["Hour (24-hour)", "Hour (12-hour)", "Month", "Day"],
                    correct: 0,
                    explanation: "%H returns the hour in 24-hour format (00-23)."
                },
                {
                    question: "Which of these creates a date object for 17 May 2020?",
                    options: ["datetime.datetime(17, 5, 2020)", "datetime.datetime(2020, 5, 17)", "datetime(5,17,2020)", "datetime.create(2020, 5, 17)"],
                    correct: 1,
                    explanation: "datetime.datetime(year, month, day) - note the order is year, month, day."
                },
                {
                    question: "Which directive gives the four-digit year (e.g., 2025)?",
                    options: ["%y", "%Y", "%d", "%m"],
                    correct: 1,
                    explanation: "%Y gives the four-digit year, while %y gives the two-digit year."
                }
            ],
            trueFalse: [
                {
                    question: "Python has a built-in data type for dates without importing modules.",
                    correct: false,
                    explanation: "You need to import the datetime module to work with dates and times."
                },
                {
                    question: "The datetime module must be imported to work with dates.",
                    correct: true,
                    explanation: "The datetime module is not built-in and must be imported."
                },
                {
                    question: "strftime() is used to format datetime objects into strings.",
                    correct: true,
                    explanation: "strftime() converts datetime objects to formatted strings."
                },
                {
                    question: "%d in strftime() represents the day of the month.",
                    correct: true,
                    explanation: "%d represents the day of the month (01-31)."
                },
                {
                    question: "%m returns the name of the month in words.",
                    correct: false,
                    explanation: "%m returns the month number (01-12), not the name."
                },
                {
                    question: "%A gives the full weekday name.",
                    correct: true,
                    explanation: "%A returns the full weekday name (e.g., 'Monday')."
                },
                {
                    question: "%S is used to represent seconds.",
                    correct: true,
                    explanation: "%S represents seconds (00-59) in strftime()."
                }
            ]
        },
        {
            title: "Combine Data from Multiple Tables",
            file: "6_combine data from multiple tables.ipynb",
            multipleChoice: [
                {
                    question: "Which function is used to read CSV files in Pandas?",
                    options: ["read()", "read_csv()", "load_csv()", "import_csv()"],
                    correct: 1,
                    explanation: "pd.read_csv() is the function used to read CSV files into DataFrames."
                },
                {
                    question: "Which function combines multiple DataFrames vertically (stacking)?",
                    options: ["merge()", "join()", "concat()", "append()"],
                    correct: 2,
                    explanation: "pd.concat() stacks DataFrames on top of each other vertically."
                },
                {
                    question: "Which function merges DataFrames based on a key column?",
                    options: ["merge()", "concat()", "combine()", "append()"],
                    correct: 0,
                    explanation: "pd.merge() combines DataFrames based on common columns (keys)."
                },
                {
                    question: "Which type of join keeps only matching values in both DataFrames?",
                    options: ["outer join", "inner join", "left join", "right join"],
                    correct: 1,
                    explanation: "Inner join keeps only rows that have matching values in both DataFrames."
                },
                {
                    question: "Which type of join keeps all values from the left DataFrame?",
                    options: ["outer join", "right join", "inner join", "left join"],
                    correct: 3,
                    explanation: "Left join keeps all rows from the left DataFrame and matching rows from the right."
                },
                {
                    question: "Which parameter specifies the common column when merging?",
                    options: ["key=", "merge_on=", "on=", "column="],
                    correct: 2,
                    explanation: "The 'on' parameter specifies which column(s) to use for merging."
                },
                {
                    question: "Which method is best for combining DataFrames with the same columns?",
                    options: ["concat()", "merge()", "join()", "append()"],
                    correct: 0,
                    explanation: "concat() is best for stacking DataFrames with identical column structures."
                }
            ],
            trueFalse: [
                {
                    question: "pd.concat() stacks DataFrames on top of each other.",
                    correct: true,
                    explanation: "pd.concat() vertically stacks DataFrames by default."
                },
                {
                    question: "pd.merge() combines DataFrames based on a common column.",
                    correct: true,
                    explanation: "pd.merge() joins DataFrames using specified key columns."
                },
                {
                    question: "An inner join keeps all rows from both DataFrames.",
                    correct: false,
                    explanation: "Inner join keeps only matching rows, not all rows from both DataFrames."
                },
                {
                    question: "An outer join keeps all rows from both DataFrames.",
                    correct: true,
                    explanation: "Outer join preserves all rows from both DataFrames, filling missing values with NaN."
                },
                {
                    question: "A left join keeps all rows from the right DataFrame.",
                    correct: false,
                    explanation: "Left join keeps all rows from the left DataFrame, not the right."
                },
                {
                    question: "You must always rename columns before merging.",
                    correct: false,
                    explanation: "Column renaming is optional and depends on your specific needs."
                },
                {
                    question: "Converting date columns to datetime helps in proper merging.",
                    correct: true,
                    explanation: "Proper date formatting ensures accurate merging and sorting of temporal data."
                }
            ]
        },
        {
            title: "Working with Strings",
            file: "7_Working_With_Strings.ipynb",
            multipleChoice: [
                {
                    question: "What is the main advantage of vectorized operations?",
                    options: ["They are slower", "They simplify syntax and speed up execution", "They remove missing values", "They only work on numbers"],
                    correct: 1,
                    explanation: "Vectorized operations simplify code and significantly improve performance compared to loops."
                },
                {
                    question: "Which library does NOT provide easy vectorized string operations?",
                    options: ["NumPy", "Pandas", "Both", "None"],
                    correct: 0,
                    explanation: "NumPy doesn't provide string operations - Pandas does with the .str accessor."
                },
                {
                    question: "Which accessor in Pandas is used for string operations?",
                    options: [".string", ".txt", ".str", ".s"],
                    correct: 2,
                    explanation: "The .str accessor provides vectorized string operations in Pandas."
                },
                {
                    question: "What does series.str.lower() do?",
                    options: ["Converts text to uppercase", "Converts text to lowercase", "Removes missing values", "Capitalizes first letter"],
                    correct: 1,
                    explanation: "str.lower() converts all characters in the string to lowercase."
                },
                {
                    question: "Which method returns the length of each string in a Series?",
                    options: [".str.count()", ".str.len()", ".len()", ".count()"],
                    correct: 1,
                    explanation: "str.len() returns the length of each string in the Series."
                },
                {
                    question: "What happens if you apply Pandas string methods to missing values?",
                    options: ["They break the code", "They return NaN safely", "They replace with empty string", "They ignore missing values"],
                    correct: 1,
                    explanation: "Pandas string methods handle missing values gracefully by returning NaN."
                },
                {
                    question: "Which method checks if a substring exists in each element?",
                    options: [".str.contains()", ".str.match()", ".str.find()", ".str.equal()"],
                    correct: 0,
                    explanation: "str.contains() checks if a substring exists within each string element."
                }
            ],
            trueFalse: [
                {
                    question: "Vectorized string operations in Pandas use the .str accessor.",
                    correct: true,
                    explanation: "The .str accessor provides vectorized string operations for Series and DataFrames."
                },
                {
                    question: "NumPy provides the same .str string operations as Pandas.",
                    correct: false,
                    explanation: "NumPy doesn't have string operations - Pandas provides them through the .str accessor."
                },
                {
                    question: "Pandas string operations can handle None/NaN without errors.",
                    correct: true,
                    explanation: "Pandas string methods safely handle missing values by returning NaN."
                },
                {
                    question: ".str.upper() converts text to lowercase.",
                    correct: false,
                    explanation: "str.upper() converts text to uppercase, not lowercase."
                },
                {
                    question: ".str.len() returns the length of strings.",
                    correct: true,
                    explanation: "str.len() returns the length of each string in the Series."
                },
                {
                    question: "Using loops for string operations is faster than vectorized operations.",
                    correct: false,
                    explanation: "Vectorized operations are significantly faster than loops in Pandas."
                },
                {
                    question: "Pandas makes working with textual data more convenient and less error-prone.",
                    correct: true,
                    explanation: "Pandas provides intuitive and efficient string operations that reduce coding errors."
                }
            ]
        },
        {
            title: "Outliers",
            file: "outliers.ipynb",
            multipleChoice: [
                {
                    question: "What are outliers?",
                    options: ["Values that fit the pattern", "Values far away from the rest of the data", "Average values", "Median values"],
                    correct: 1,
                    explanation: "Outliers are data points that are significantly different from the majority of the data."
                },
                {
                    question: "Which method uses standard deviation to detect outliers?",
                    options: ["IQR", "Z-score", "Boxplot", "Mean"],
                    correct: 1,
                    explanation: "Z-score method uses standard deviations to identify outliers (typically |z| > 3)."
                },
                {
                    question: "Which visualization is commonly used to detect outliers?",
                    options: ["Histogram", "Scatter plot", "Boxplot", "Line chart"],
                    correct: 2,
                    explanation: "Boxplots are excellent for visualizing outliers as they show the distribution and any points beyond the whiskers."
                },
                {
                    question: "If a value has Z-score greater than 3, it is usually:",
                    options: ["Normal value", "Outlier", "Missing value", "Median"],
                    correct: 1,
                    explanation: "Values with |z-score| > 3 are typically considered outliers as they are more than 3 standard deviations from the mean."
                },
                {
                    question: "Which range defines normal values in IQR method?",
                    options: ["[Q1, Q3]", "[Q1 - 1.5IQR, Q3 + 1.5IQR]", "[min, max]", "[mean ± std]"],
                    correct: 1,
                    explanation: "The IQR method considers values within [Q1 - 1.5IQR, Q3 + 1.5IQR] as normal."
                },
                {
                    question: "What should you do if outliers are meaningful?",
                    options: ["Always delete them", "Replace with 0", "Keep them", "Ignore dataset"],
                    correct: 2,
                    explanation: "If outliers represent valid data points or important information, they should be kept and analyzed."
                },
                {
                    question: "Which is NOT a way to handle outliers?",
                    options: ["Remove them", "Replace them with median", "Ignore them if valid", "Always convert to NaN"],
                    correct: 3,
                    explanation: "Converting all outliers to NaN is not a recommended approach as it can lose valuable information."
                }
            ],
            trueFalse: [
                {
                    question: "Outliers are always errors in the dataset.",
                    correct: false,
                    explanation: "Outliers can be valid data points that represent rare events or important information."
                },
                {
                    question: "Z-score measures how far a value is from the mean.",
                    correct: true,
                    explanation: "Z-score measures the number of standard deviations a value is from the mean."
                },
                {
                    question: "IQR is based on quartiles.",
                    correct: true,
                    explanation: "IQR (Interquartile Range) is calculated as Q3 - Q1, based on quartiles."
                },
                {
                    question: "Boxplots can visually show outliers.",
                    correct: true,
                    explanation: "Boxplots display outliers as individual points beyond the whiskers."
                },
                {
                    question: "Removing outliers is the only valid approach.",
                    correct: false,
                    explanation: "There are multiple approaches to handling outliers: removal, transformation, or keeping them if meaningful."
                },
                {
                    question: "Outliers can sometimes represent important insights.",
                    correct: true,
                    explanation: "Outliers can indicate rare events, errors in data collection, or important patterns."
                },
                {
                    question: "Values outside Q1–Q3 are always outliers.",
                    correct: false,
                    explanation: "Values outside Q1-Q3 are not necessarily outliers - the IQR method uses 1.5*IQR as the threshold."
                }
            ]
        },
        {
            title: "Missing Imputation",
            file: "Missing Imputation.ipynb",
            multipleChoice: [
                {
                    question: "Which method replaces missing values with the average of the column?",
                    options: ["Median Imputation", "Mode Imputation", "Mean Imputation", "Forward Fill"],
                    correct: 2,
                    explanation: "Mean imputation replaces missing values with the arithmetic mean of the column."
                },
                {
                    question: "Which method uses the middle value when the data is sorted?",
                    options: ["Mean", "Median", "Mode", "Fillna with 0"],
                    correct: 1,
                    explanation: "Median imputation uses the middle value when data is sorted, making it robust to outliers."
                },
                {
                    question: "Which method works for both numeric and categorical data?",
                    options: ["Mean", "Median", "Mode", "None"],
                    correct: 2,
                    explanation: "Mode imputation works for both numeric and categorical data by using the most frequent value."
                },
                {
                    question: "What does Forward Fill (ffill) do?",
                    options: ["Replaces with the next value", "Replaces with the previous value", "Replaces with mean", "Deletes missing rows"],
                    correct: 1,
                    explanation: "Forward fill uses the previous value to fill missing values."
                },
                {
                    question: "What does Backward Fill (bfill) do?",
                    options: ["Uses the previous value", "Uses the next value", "Uses the mean value", "Drops NaN"],
                    correct: 1,
                    explanation: "Backward fill uses the next value to fill missing values."
                },
                {
                    question: "Which method would be best for skewed numeric data?",
                    options: ["Mean", "Median", "Mode", "Forward Fill"],
                    correct: 1,
                    explanation: "Median is better for skewed data as it's less affected by extreme values than mean."
                },
                {
                    question: "Which method uses the most frequent value to fill missing data?",
                    options: ["Mode", "Mean", "Median", "Forward Fill"],
                    correct: 0,
                    explanation: "Mode imputation uses the most frequently occurring value to fill missing data."
                }
            ],
            trueFalse: [
                {
                    question: "Mean imputation is sensitive to outliers.",
                    correct: true,
                    explanation: "Mean imputation is sensitive to outliers because extreme values can significantly affect the average."
                },
                {
                    question: "Median imputation is more robust when data is skewed.",
                    correct: true,
                    explanation: "Median imputation is more robust to outliers and skewed data than mean imputation."
                },
                {
                    question: "Mode imputation can be applied to categorical columns.",
                    correct: true,
                    explanation: "Mode imputation works well for categorical data by using the most common category."
                },
                {
                    question: "Forward fill uses the next value in the column.",
                    correct: false,
                    explanation: "Forward fill uses the previous value, not the next value."
                },
                {
                    question: "Backward fill uses the previous value in the column.",
                    correct: false,
                    explanation: "Backward fill uses the next value, not the previous value."
                },
                {
                    question: "Dropping missing rows is always the best option.",
                    correct: false,
                    explanation: "Dropping rows can lose valuable information and is not always the best approach."
                },
                {
                    question: "Different imputation methods are chosen depending on the type of data.",
                    correct: true,
                    explanation: "The choice of imputation method depends on data type, distribution, and the specific context."
                }
            ]
        },
        {
            title: "Deal with Missing Data and Duplicates",
            file: "Deal with Missing Data and duplicates.ipynb",
            multipleChoice: [
                {
                    question: "Which of the following represents missing values for floats?",
                    options: ["None", "np.nan", "pd.NaT", "Empty string"],
                    correct: 1,
                    explanation: "np.nan (Not a Number) is the standard representation for missing values in numeric data."
                },
                {
                    question: "Which function detects missing values in Pandas?",
                    options: ["pd.empty()", "pd.isnan()", "pd.isnull()", "pd.checkna()"],
                    correct: 2,
                    explanation: "pd.isnull() is the standard function for detecting missing values in Pandas."
                },
                {
                    question: "Which is Pandas' special missing value for datetime?",
                    options: ["pd.NA", "pd.NaT", "None", "np.nan"],
                    correct: 1,
                    explanation: "pd.NaT (Not a Time) is Pandas' special missing value for datetime data."
                },
                {
                    question: "Which imputer uses neighboring values to fill missing data?",
                    options: ["Mean Imputer", "Median Imputer", "KNN Imputer", "Mode Imputer"],
                    correct: 2,
                    explanation: "KNN Imputer fills missing values using similar rows (neighbors) in the dataset."
                },
                {
                    question: "Which method removes duplicate rows?",
                    options: ["drop_na()", "drop_duplicates()", "remove_duplicates()", "delete_dupes()"],
                    correct: 1,
                    explanation: "drop_duplicates() removes duplicate rows from a DataFrame."
                },
                {
                    question: "Which placeholder string is commonly used for missing values?",
                    options: ["\"?\"", "\"end\"", "\"full\"", "\"done\""],
                    correct: 1,
                    explanation: "\"end\" is a common placeholder string used to represent missing values in some datasets."
                },
                {
                    question: "Which library provides advanced imputers like KNN and Iterative?",
                    options: ["NumPy", "Pandas", "Scikit-learn", "Matplotlib"],
                    correct: 2,
                    explanation: "Scikit-learn provides advanced imputation techniques including KNN and Iterative imputers."
                }
            ],
            trueFalse: [
                {
                    question: "Missing values in Pandas can appear as np.nan, None, or pd.NA.",
                    correct: true,
                    explanation: "Pandas recognizes multiple representations of missing values including np.nan, None, and pd.NA."
                },
                {
                    question: "pd.NaT is used for missing datetime values.",
                    correct: true,
                    explanation: "pd.NaT is specifically designed for missing datetime values in Pandas."
                },
                {
                    question: "Mode imputation replaces missing values with the least frequent value.",
                    correct: false,
                    explanation: "Mode imputation uses the most frequent value, not the least frequent."
                },
                {
                    question: "KNN Imputer fills missing values using similar rows.",
                    correct: true,
                    explanation: "KNN Imputer finds the most similar rows and uses their values to fill missing data."
                },
                {
                    question: "Iterative Imputer predicts missing values using other features.",
                    correct: true,
                    explanation: "Iterative Imputer uses other features to predict and fill missing values."
                },
                {
                    question: "df.duplicated() is used to drop duplicates directly.",
                    correct: false,
                    explanation: "df.duplicated() only flags duplicates - you need drop_duplicates() to remove them."
                },
                {
                    question: "df.drop_duplicates() removes duplicate rows.",
                    correct: true,
                    explanation: "drop_duplicates() removes duplicate rows from the DataFrame."
                }
            ]
        },
        {
            title: "Matplotlib",
            file: "Matplotlib.ipynb",
            multipleChoice: [
                {
                    question: "Which Python library is commonly used for creating visualizations?",
                    options: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
                    correct: 2,
                    explanation: "Matplotlib is the fundamental plotting library in Python for creating visualizations."
                },
                {
                    question: "Which module in Matplotlib provides MATLAB-like plotting?",
                    options: ["matplotlib.graph", "matplotlib.plots", "matplotlib.pyplot", "matplotlib.base"],
                    correct: 2,
                    explanation: "matplotlib.pyplot provides MATLAB-like plotting interface."
                },
                {
                    question: "Which function sets the title of a plot?",
                    options: ["plt.text()", "plt.caption()", "plt.title()", "plt.heading()"],
                    correct: 2,
                    explanation: "plt.title() sets the title of the plot."
                },
                {
                    question: "What does plt.xlabel('X-axis') do?",
                    options: ["Sets the x-axis label", "Sets the y-axis label", "Sets the graph title", "Sets the legend name"],
                    correct: 0,
                    explanation: "plt.xlabel() sets the label for the x-axis."
                },
                {
                    question: "Which function displays the legend on a plot?",
                    options: ["plt.key()", "plt.legend()", "plt.show_legend()", "plt.note()"],
                    correct: 1,
                    explanation: "plt.legend() displays the legend on the plot."
                },
                {
                    question: "Which plot type is best for showing distributions?",
                    options: ["Line plot", "Histogram", "Bar chart", "Scatter plot"],
                    correct: 1,
                    explanation: "Histograms are excellent for showing the distribution of data."
                },
                {
                    question: "What does plt.show() do?",
                    options: ["Saves the plot", "Displays the plot window", "Closes the plot", "Prints the data"],
                    correct: 1,
                    explanation: "plt.show() displays the plot in a new window."
                }
            ],
            trueFalse: [
                {
                    question: "Matplotlib can only create static plots.",
                    correct: false,
                    explanation: "Matplotlib can create both static and interactive plots."
                },
                {
                    question: "Line plots are created using plt.plot().",
                    correct: true,
                    explanation: "plt.plot() creates line plots by default."
                },
                {
                    question: "plt.ylabel() adds a label to the y-axis.",
                    correct: true,
                    explanation: "plt.ylabel() sets the label for the y-axis."
                },
                {
                    question: "Legends are used to explain what different lines or bars represent.",
                    correct: true,
                    explanation: "Legends help identify different elements in the plot."
                },
                {
                    question: "You cannot combine multiple plots in one figure.",
                    correct: false,
                    explanation: "You can create subplots and combine multiple plots in one figure."
                },
                {
                    question: "plt.hist() is used to create histograms.",
                    correct: true,
                    explanation: "plt.hist() creates histogram plots."
                },
                {
                    question: "Adding titles and axis labels makes plots easier to understand.",
                    correct: true,
                    explanation: "Clear titles and labels improve plot readability and interpretation."
                }
            ]
        },
        {
            title: "Video Games Dataset Use Case",
            file: "3_video_games.ipynb",
            multipleChoice: [
                {
                    question: "Which dataset was used in this notebook?",
                    options: ["Titanic", "vgsales.csv", "iris.csv", "planets.csv"],
                    correct: 1,
                    explanation: "The vgsales.csv dataset containing video game sales data was used."
                },
                {
                    question: "Which function is used to merge two DataFrames in Pandas?",
                    options: ["pd.concat()", "pd.join()", "pd.merge()", "pd.append()"],
                    correct: 2,
                    explanation: "pd.merge() is used to combine DataFrames based on common columns."
                },
                {
                    question: "Which library provides interactive visualizations?",
                    options: ["Matplotlib", "Seaborn", "Plotly", "NumPy"],
                    correct: 2,
                    explanation: "Plotly provides interactive visualizations with zoom, hover, and pan capabilities."
                },
                {
                    question: "What does pd.set_option('display.max_rows', 1000) do?",
                    options: ["Hides rows", "Shows all rows up to 1000", "Removes rows", "Sorts rows"],
                    correct: 1,
                    explanation: "This setting controls how many rows are displayed in the output."
                },
                {
                    question: "Which column type is considered categorical in Pandas?",
                    options: ["int", "float", "object", "bool"],
                    correct: 2,
                    explanation: "Object type typically represents categorical/text data in Pandas."
                },
                {
                    question: "Which library is used together with Matplotlib for advanced static plots?",
                    options: ["NumPy", "Seaborn", "Plotly", "Pandas"],
                    correct: 1,
                    explanation: "Seaborn is built on top of Matplotlib and provides advanced statistical visualizations."
                },
                {
                    question: "Which of the following is NOT a purpose of pd.set_option()?",
                    options: ["Control number of rows displayed", "Control column wrapping", "Change column names", "Control max column width"],
                    correct: 2,
                    explanation: "pd.set_option() controls display settings, not column names."
                }
            ],
            trueFalse: [
                {
                    question: "The notebook merges two datasets using pd.merge().",
                    correct: true,
                    explanation: "pd.merge() was used to combine different video game datasets."
                },
                {
                    question: "Plotly is used for static plots only.",
                    correct: false,
                    explanation: "Plotly is primarily used for interactive visualizations, not static plots."
                },
                {
                    question: "Categorical variables are usually stored as type object in Pandas.",
                    correct: true,
                    explanation: "Categorical/text data is typically stored as object dtype in Pandas."
                },
                {
                    question: "pd.set_option() allows customization of DataFrame display.",
                    correct: true,
                    explanation: "pd.set_option() provides various options to customize how DataFrames are displayed."
                },
                {
                    question: "Seaborn is used for interactive visualizations.",
                    correct: false,
                    explanation: "Seaborn is used for static statistical visualizations, not interactive plots."
                },
                {
                    question: "vgsales.csv contains sales data for video games.",
                    correct: true,
                    explanation: "The dataset contains video game sales information including titles, platforms, and sales figures."
                },
                {
                    question: "Numerical variables include columns with text data.",
                    correct: false,
                    explanation: "Numerical variables contain numeric data, not text data."
                }
            ]
        }
    ]
};

// Quiz Data for Week 4
const week4Data = {
    title: "Machine Learning Fundamentals",
    sections: [
        {
            title: "Linear Regression",
            file: "Linear Regression",
            multipleChoice: [
                {
                    question: "Which loss function is commonly used in Linear Regression?",
                    options: ["Cross-Entropy", "Mean Squared Error", "Hinge Loss", "Mean Absolute Percentage Error"],
                    correct: 1,
                    explanation: "Mean Squared Error (MSE) is the standard loss function for linear regression, measuring the average squared difference between predicted and actual values."
                },
                {
                    question: "What does gradient descent do?",
                    options: ["Finds the minimum of the loss function", "Adds more features", "Reduces dataset size", "Normalizes data"],
                    correct: 0,
                    explanation: "Gradient descent is an optimization algorithm that finds the minimum of the loss function by iteratively updating parameters in the direction of steepest descent."
                },
                {
                    question: "In y = wx + b, what does b represent?",
                    options: ["Weight", "Bias", "Error", "Learning rate"],
                    correct: 1,
                    explanation: "b represents the bias term (y-intercept) that allows the line to shift up or down without changing the slope."
                },
                {
                    question: "What happens if the learning rate is too high?",
                    options: ["Faster convergence", "Model may not converge", "Always better accuracy", "Model ignores features"],
                    correct: 1,
                    explanation: "A learning rate that's too high can cause the algorithm to overshoot the minimum, leading to divergence and preventing convergence."
                }
            ],
            trueFalse: [
                {
                    question: "Gradient descent updates weights iteratively.",
                    correct: true,
                    explanation: "Gradient descent iteratively updates weights by computing gradients and moving in the direction that reduces the loss function."
                },
                {
                    question: "Linear regression is mainly used for classification tasks.",
                    correct: false,
                    explanation: "Linear regression is used for regression tasks (predicting continuous values), not classification tasks."
                },
                {
                    question: "Overfitting happens when the model is too simple.",
                    correct: false,
                    explanation: "Overfitting occurs when the model is too complex and captures noise in the training data, not when it's too simple."
                }
            ]
        },
        {
            title: "Polynomial Regression",
            file: "Polynomial Regression",
            multipleChoice: [
                {
                    question: "Polynomial regression is used when:",
                    options: ["Data shows a straight-line relationship", "Data shows non-linear patterns", "Data has missing values", "Data is categorical"],
                    correct: 1,
                    explanation: "Polynomial regression is designed to capture non-linear relationships in data by adding polynomial terms."
                },
                {
                    question: "Adding higher-degree polynomial terms usually:",
                    options: ["Always reduces error", "Can cause overfitting", "Guarantees underfitting", "Has no effect"],
                    correct: 1,
                    explanation: "Higher-degree polynomials can capture complex patterns but often lead to overfitting on the training data."
                },
                {
                    question: "Which term is included in a quadratic regression?",
                    options: ["x²", "log(x)", "1/x", "√x"],
                    correct: 0,
                    explanation: "Quadratic regression includes the x² term, making it a second-degree polynomial."
                },
                {
                    question: "The main advantage of polynomial regression is:",
                    options: ["Simplicity", "Capturing non-linear trends", "Faster training", "No risk of overfitting"],
                    correct: 1,
                    explanation: "The main advantage is the ability to model curved, non-linear relationships in the data."
                }
            ],
            trueFalse: [
                {
                    question: "Polynomial regression can model curved relationships.",
                    correct: true,
                    explanation: "Polynomial regression can capture curved, non-linear patterns by adding polynomial terms."
                },
                {
                    question: "Using too many polynomial terms always improves generalization.",
                    correct: false,
                    explanation: "Too many polynomial terms typically lead to overfitting and poor generalization to new data."
                },
                {
                    question: "Overfitting is a possible issue with high-degree polynomials.",
                    correct: true,
                    explanation: "High-degree polynomials can fit the training data perfectly but often generalize poorly to new data."
                }
            ]
        },
        {
            title: "Regularized Linear Models",
            file: "Regularized Linear Models",
            multipleChoice: [
                {
                    question: "Ridge regression uses which type of penalty?",
                    options: ["L1", "L2", "Elastic Net", "Dropout"],
                    correct: 1,
                    explanation: "Ridge regression uses L2 regularization, which adds a penalty based on the sum of squared weights."
                },
                {
                    question: "Lasso regression can perform:",
                    options: ["Feature selection", "Boosting", "Bagging", "Normalization"],
                    correct: 0,
                    explanation: "Lasso regression can perform feature selection by shrinking some coefficients to exactly zero."
                },
                {
                    question: "Which problem does regularization mainly address?",
                    options: ["Underfitting", "Overfitting", "Missing data", "Scaling"],
                    correct: 1,
                    explanation: "Regularization primarily addresses overfitting by adding constraints to the model parameters."
                },
                {
                    question: "Which of the following combines L1 and L2 penalties?",
                    options: ["Ridge", "Lasso", "Elastic Net", "Logistic Regression"],
                    correct: 2,
                    explanation: "Elastic Net combines both L1 (Lasso) and L2 (Ridge) penalties for more flexible regularization."
                }
            ],
            trueFalse: [
                {
                    question: "Regularization adds a penalty term to the loss function.",
                    correct: true,
                    explanation: "Regularization adds a penalty term to prevent the model from becoming too complex."
                },
                {
                    question: "Ridge regression can shrink some weights to exactly zero.",
                    correct: false,
                    explanation: "Ridge regression shrinks weights close to zero but not exactly to zero. Lasso can shrink weights to exactly zero."
                },
                {
                    question: "Lasso regression can eliminate irrelevant features.",
                    correct: true,
                    explanation: "Lasso regression can set coefficients to exactly zero, effectively eliminating irrelevant features."
                }
            ]
        },
        {
            title: "Logistic Regression",
            file: "Logistic Regression",
            multipleChoice: [
                {
                    question: "Which function maps outputs to probabilities between 0 and 1?",
                    options: ["ReLU", "Sigmoid", "Softmax", "Tanh"],
                    correct: 1,
                    explanation: "The sigmoid function (1/(1+e^(-x))) maps any real number to a probability between 0 and 1."
                },
                {
                    question: "What loss function is used in binary logistic regression?",
                    options: ["MSE", "Cross-Entropy", "Hinge Loss", "MAE"],
                    correct: 1,
                    explanation: "Cross-entropy loss is the standard loss function for logistic regression, measuring the difference between predicted and actual probabilities."
                },
                {
                    question: "In logistic regression, the decision boundary is typically:",
                    options: ["y = wx + b", "Probability threshold (e.g., 0.5)", "Variance = 0", "Z-score = 1"],
                    correct: 1,
                    explanation: "The decision boundary is typically set at a probability threshold (often 0.5) to classify predictions into classes."
                },
                {
                    question: "Softmax is mainly used in:",
                    options: ["Regression tasks", "Binary classification", "Multi-class classification", "Dimensionality reduction"],
                    correct: 2,
                    explanation: "Softmax is used for multi-class classification, converting raw scores to probability distributions across multiple classes."
                }
            ],
            trueFalse: [
                {
                    question: "Logistic regression outputs probabilities.",
                    correct: true,
                    explanation: "Logistic regression outputs probabilities between 0 and 1, which can then be converted to class predictions."
                },
                {
                    question: "Cross-Entropy loss is the same as MSE.",
                    correct: false,
                    explanation: "Cross-entropy and MSE are different loss functions. Cross-entropy is used for classification, MSE for regression."
                },
                {
                    question: "Normalization of features can improve logistic regression training.",
                    correct: true,
                    explanation: "Feature normalization helps gradient descent converge faster and more reliably in logistic regression."
                }
            ]
        },
        {
            title: "KNN Classifier",
            file: "KNN Classifier",
            multipleChoice: [
                {
                    question: "What does K in KNN represent?",
                    options: ["Number of classes", "Number of neighbors", "Kernel type", "Distance formula"],
                    correct: 1,
                    explanation: "K represents the number of nearest neighbors used to make predictions in the KNN algorithm."
                },
                {
                    question: "Which distance metric is most commonly used in KNN?",
                    options: ["Manhattan", "Euclidean", "Cosine similarity", "Chebyshev"],
                    correct: 1,
                    explanation: "Euclidean distance is the most commonly used distance metric in KNN, measuring straight-line distance between points."
                },
                {
                    question: "If K is too small, the model is prone to:",
                    options: ["Underfitting", "Overfitting", "Regularization", "No effect"],
                    correct: 1,
                    explanation: "A very small K makes the model sensitive to noise and local variations, leading to overfitting."
                },
                {
                    question: "What type of learning is KNN?",
                    options: ["Parametric", "Non-parametric", "Deep learning", "Reinforcement"],
                    correct: 1,
                    explanation: "KNN is a non-parametric method because it doesn't make assumptions about the underlying data distribution."
                }
            ],
            trueFalse: [
                {
                    question: "KNN requires training to adjust weights.",
                    correct: false,
                    explanation: "KNN doesn't require traditional training - it simply stores the training data and uses it for predictions."
                },
                {
                    question: "Larger K values reduce variance but increase bias.",
                    correct: true,
                    explanation: "Larger K values make the model more stable (lower variance) but can increase bias by smoothing out local patterns."
                },
                {
                    question: "KNN can be used for both classification and regression.",
                    correct: true,
                    explanation: "KNN can be used for classification (majority vote) and regression (average of neighbors) tasks."
                }
            ]
        },
        {
            title: "SVM & Kernels",
            file: "SVM & Kernels",
            multipleChoice: [
                {
                    question: "What does SVM try to maximize?",
                    options: ["Loss", "Margin", "Number of features", "Regularization"],
                    correct: 1,
                    explanation: "SVM tries to maximize the margin, which is the distance between the decision boundary and the nearest data points from each class."
                },
                {
                    question: "Which kernel is commonly used for non-linear classification?",
                    options: ["Linear", "Polynomial", "RBF", "All of the above"],
                    correct: 3,
                    explanation: "All these kernels can be used for non-linear classification, with RBF being particularly popular for its flexibility."
                },
                {
                    question: "What is the 'kernel trick'?",
                    options: ["Adding new features manually", "Mapping data into higher dimensions", "Reducing number of features", "Normalization"],
                    correct: 1,
                    explanation: "The kernel trick allows SVM to work in higher-dimensional spaces without explicitly computing the coordinates in that space."
                },
                {
                    question: "Which loss is often associated with SVM?",
                    options: ["Cross-Entropy", "Hinge Loss", "MSE", "MAE"],
                    correct: 1,
                    explanation: "Hinge loss is the standard loss function for SVM, encouraging correct classification with a margin."
                }
            ],
            trueFalse: [
                {
                    question: "SVM is mainly used for regression tasks.",
                    correct: false,
                    explanation: "SVM is primarily used for classification tasks, though there are SVM variants for regression (SVR)."
                },
                {
                    question: "The kernel trick allows solving problems that are not linearly separable.",
                    correct: true,
                    explanation: "By mapping data to higher dimensions, the kernel trick can make non-linearly separable problems linearly separable."
                },
                {
                    question: "A larger margin usually improves generalization.",
                    correct: true,
                    explanation: "A larger margin typically leads to better generalization by providing more robust decision boundaries."
                }
            ]
        },
        {
            title: "Decision Trees & Entropy",
            file: "Decision Trees & Entropy",
            multipleChoice: [
                {
                    question: "What does entropy measure in decision trees?",
                    options: ["Purity of a dataset", "Model accuracy", "Loss function", "Depth of the tree"],
                    correct: 0,
                    explanation: "Entropy measures the impurity or disorder in a dataset, helping determine the best split points."
                },
                {
                    question: "Entropy = 0 means:",
                    options: ["Dataset is pure", "Dataset is mixed", "Dataset has missing values", "Dataset is continuous"],
                    correct: 0,
                    explanation: "Entropy = 0 means the dataset is pure (all samples belong to the same class)."
                },
                {
                    question: "Which criterion besides entropy is used for splitting?",
                    options: ["Variance", "Gini Index", "Mean", "Cross-Entropy"],
                    correct: 1,
                    explanation: "Gini Index is another impurity measure commonly used for splitting decision trees."
                },
                {
                    question: "What is a common disadvantage of decision trees?",
                    options: ["Easy to interpret", "Non-linear decision boundaries", "Overfitting", "Handles categorical data"],
                    correct: 2,
                    explanation: "Decision trees are prone to overfitting, especially when they become very deep and complex."
                }
            ],
            trueFalse: [
                {
                    question: "Information gain is based on entropy reduction.",
                    correct: true,
                    explanation: "Information gain measures how much entropy is reduced after a split, helping choose the best feature to split on."
                },
                {
                    question: "A very deep decision tree is less likely to overfit.",
                    correct: false,
                    explanation: "Very deep trees are more likely to overfit as they can memorize the training data perfectly."
                },
                {
                    question: "Pruning helps reduce overfitting in decision trees.",
                    correct: true,
                    explanation: "Pruning removes unnecessary branches and nodes, helping prevent overfitting and improving generalization."
                }
            ]
        },
        {
            title: "Random Forest",
            file: "Random Forest",
            multipleChoice: [
                {
                    question: "Random Forest is an example of:",
                    options: ["Single model", "Ensemble method", "Linear model", "Regularization"],
                    correct: 1,
                    explanation: "Random Forest is an ensemble method that combines multiple decision trees to improve performance."
                },
                {
                    question: "How does Random Forest reduce overfitting?",
                    options: ["Uses one deep tree", "Combines many decision trees", "Removes entropy", "Normalizes features"],
                    correct: 1,
                    explanation: "Random Forest reduces overfitting by combining multiple trees and using randomness in training, leading to better generalization."
                },
                {
                    question: "In Random Forest, each tree is trained on:",
                    options: ["Entire dataset", "Random subset of data and features", "Only continuous variables", "Normalized inputs only"],
                    correct: 1,
                    explanation: "Each tree is trained on a random subset of data (bootstrap sample) and random subset of features, adding diversity to the ensemble."
                },
                {
                    question: "Final prediction in classification Random Forest is usually:",
                    options: ["Weighted average", "Majority vote", "Cross-Entropy", "Variance"],
                    correct: 1,
                    explanation: "For classification, Random Forest typically uses majority voting among all trees to make the final prediction."
                }
            ],
            trueFalse: [
                {
                    question: "Random Forest is less prone to overfitting than a single decision tree.",
                    correct: true,
                    explanation: "Random Forest's ensemble approach and randomization techniques make it much less prone to overfitting than individual trees."
                },
                {
                    question: "Random Forest can be used for both classification and regression.",
                    correct: true,
                    explanation: "Random Forest is versatile and can handle both classification (majority vote) and regression (average) tasks."
                },
                {
                    question: "Ensemble methods combine multiple weak learners for better performance.",
                    correct: true,
                    explanation: "Ensemble methods like Random Forest combine multiple simple models (weak learners) to create a more robust and accurate prediction."
                }
            ]
        }
    ]
};

// Quiz Data for Week 5 (placeholder)
/*
    title: "Ensemble Learning & Unsupervised Learning",
    sections: [
        {
            title: "GridSearchCV",
            file: "GridSearchCV",
            multipleChoice: [
                {
                    question: "What is GridSearchCV mainly used for?",
                    options: ["Data cleaning", "Hyperparameter tuning", "Feature engineering", "Data visualization"],
                    correct: 1,
                    explanation: "GridSearchCV is primarily used for hyperparameter tuning by systematically testing different parameter combinations."
                },
                {
                    question: "What does the 'CV' in GridSearchCV stand for?",
                    options: ["Cross-validation", "Current value", "Column variance", "Conditional variable"],
                    correct: 0,
                    explanation: "CV stands for Cross-validation, which helps ensure robust evaluation of hyperparameters."
                },
                {
                    question: "Which library provides GridSearchCV?",
                    options: ["NumPy", "Pandas", "Scikit-learn", "Matplotlib"],
                    correct: 2,
                    explanation: "GridSearchCV is provided by the Scikit-learn library for machine learning."
                },
                {
                    question: "What does grid.best_params_ return?",
                    options: ["Best model", "Best hyperparameters", "Best dataset", "Best accuracy"],
                    correct: 1,
                    explanation: "best_params_ returns the hyperparameters that achieved the best cross-validation score."
                },
                {
                    question: "Which argument defines how many folds are used in cross-validation?",
                    options: ["cv", "folds", "k", "split"],
                    correct: 0,
                    explanation: "The 'cv' parameter defines the number of folds for cross-validation."
                },
                {
                    question: "Which type of search does GridSearchCV perform?",
                    options: ["Random combinations", "Exhaustive search over parameter grid", "Manual search", "No search"],
                    correct: 1,
                    explanation: "GridSearchCV performs an exhaustive search over all possible combinations in the parameter grid."
                },
                {
                    question: "Why is cross-validation important in GridSearchCV?",
                    options: ["To increase dataset size", "To avoid overfitting", "To create new features", "To reduce dimensionality"],
                    correct: 1,
                    explanation: "Cross-validation helps avoid overfitting by providing a more robust evaluation of hyperparameters."
                }
            ],
            trueFalse: [
                {
                    question: "GridSearchCV tries all possible combinations of hyperparameters.",
                    correct: true,
                    explanation: "GridSearchCV systematically tests every combination of parameters in the specified grid."
                },
                {
                    question: "GridSearchCV can only be used with Decision Trees.",
                    correct: false,
                    explanation: "GridSearchCV can be used with any scikit-learn estimator that supports cross-validation."
                },
                {
                    question: "Cross-validation helps generalize the model.",
                    correct: true,
                    explanation: "Cross-validation provides a more robust estimate of model performance and helps with generalization."
                },
                {
                    question: "param_grid defines the set of parameters to test.",
                    correct: true,
                    explanation: "param_grid specifies the hyperparameter values to test during the grid search."
                },
                {
                    question: "GridSearchCV automatically selects the best parameters.",
                    correct: true,
                    explanation: "GridSearchCV automatically selects the hyperparameters that achieve the best cross-validation score."
                },
                {
                    question: "GridSearchCV is faster than RandomizedSearchCV.",
                    correct: false,
                    explanation: "GridSearchCV is typically slower as it tests all combinations, while RandomizedSearchCV tests random combinations."
                },
                {
                    question: "Using GridSearchCV may increase training time.",
                    correct: true,
                    explanation: "GridSearchCV can significantly increase training time due to testing multiple parameter combinations with cross-validation."
                }
            ]
        },
        {
            title: "Ensemble Voting Classifiers",
            file: "Ensemble_Voting_Classifiers",
            multipleChoice: [
                {
                    question: "What is the main idea of a voting classifier?",
                    options: ["Train one strong model", "Combine multiple models to make a prediction", "Randomly select a model each time", "Only use probabilities"],
                    correct: 1,
                    explanation: "Voting classifiers combine predictions from multiple models to improve overall performance."
                },
                {
                    question: "In hard voting, the final class is chosen by:",
                    options: ["Average probability", "Highest accuracy model", "Majority vote", "Random choice"],
                    correct: 2,
                    explanation: "Hard voting uses majority voting to determine the final prediction class."
                },
                {
                    question: "In soft voting, the final class is chosen by:",
                    options: ["Majority vote", "Average probability of predictions", "Median of outputs", "Random sampling"],
                    correct: 1,
                    explanation: "Soft voting averages the probability predictions from all models to make the final decision."
                },
                {
                    question: "Which type of voting needs probability outputs from models?",
                    options: ["Hard voting", "Soft voting", "Both", "None"],
                    correct: 1,
                    explanation: "Soft voting requires probability outputs from models to calculate the average probabilities."
                },
                {
                    question: "Which voting method is usually faster?",
                    options: ["Soft voting", "Hard voting", "Both same", "None"],
                    correct: 1,
                    explanation: "Hard voting is usually faster as it only needs class predictions, not probability calculations."
                },
                {
                    question: "Which voting method is often better for imbalanced datasets?",
                    options: ["Hard voting", "Soft voting", "Both", "None"],
                    correct: 1,
                    explanation: "Soft voting is often better for imbalanced datasets as it considers prediction confidence."
                },
                {
                    question: "Which is more sensitive to misclassifications?",
                    options: ["Soft voting", "Hard voting", "Both equally", "None"],
                    correct: 1,
                    explanation: "Hard voting is more sensitive to misclassifications as it only considers class labels, not confidence levels."
                }
            ],
            trueFalse: [
                {
                    question: "Voting classifiers can only be used with decision trees.",
                    correct: false,
                    explanation: "Voting classifiers can combine any type of models, not just decision trees."
                },
                {
                    question: "Hard voting does not require probability outputs.",
                    correct: true,
                    explanation: "Hard voting only needs class predictions, making it simpler and faster."
                },
                {
                    question: "Soft voting averages probabilities from models.",
                    correct: true,
                    explanation: "Soft voting calculates the average of probability predictions from all models."
                },
                {
                    question: "Soft voting is often better with noisy data.",
                    correct: true,
                    explanation: "Soft voting can be more robust to noisy data by considering prediction confidence."
                },
                {
                    question: "Hard voting is slower than soft voting.",
                    correct: false,
                    explanation: "Hard voting is typically faster as it doesn't require probability calculations."
                },
                {
                    question: "Ensemble methods like voting can reduce overfitting.",
                    correct: true,
                    explanation: "Voting classifiers can reduce overfitting by combining multiple models' predictions."
                },
                {
                    question: "Voting classifiers are limited to binary classification only.",
                    correct: false,
                    explanation: "Voting classifiers can be used for both binary and multi-class classification problems."
                }
            ]
        },
        {
            title: "Ensemble Stacking",
            file: "Ensemble_Stacking",
            multipleChoice: [
                {
                    question: "What is the main idea of stacking ensemble?",
                    options: ["Use one strong model", "Combine multiple models with a meta-learner", "Randomly select a model", "Train models independently without combining"],
                    correct: 1,
                    explanation: "Stacking combines multiple base models and uses a meta-learner to make the final prediction."
                },
                {
                    question: "What is the role of a meta-learner in stacking?",
                    options: ["Replace base learners", "Learn from base learners' predictions", "Clean the dataset", "Select features"],
                    correct: 1,
                    explanation: "The meta-learner learns how to best combine the predictions from base learners."
                },
                {
                    question: "Which dataset was used in this notebook example?",
                    options: ["Titanic", "Iris", "MNIST", "CIFAR-10"],
                    correct: 2,
                    explanation: "The MNIST dataset of handwritten digits was used as an example in the stacking notebook."
                },
                {
                    question: "Which of the following is a base learner algorithm used in stacking?",
                    options: ["Random Forest", "Extra Trees", "Logistic Regression", "All of the above"],
                    correct: 3,
                    explanation: "All these algorithms can be used as base learners in stacking ensembles."
                },
                {
                    question: "Which of these statements about stacking is correct?",
                    options: ["It uses only one model.", "It combines outputs of multiple models.", "It ignores predictions of base models.", "It cannot be used on classification problems."],
                    correct: 1,
                    explanation: "Stacking combines the outputs/predictions from multiple base models."
                },
                {
                    question: "Why does stacking often improve accuracy?",
                    options: ["Because it uses deep learning", "Because it combines strengths of different models", "Because it removes missing data", "Because it reduces dataset size"],
                    correct: 1,
                    explanation: "Stacking improves accuracy by combining the strengths of different models and learning how to best use their predictions."
                },
                {
                    question: "Which learner makes the final prediction in stacking?",
                    options: ["Random model", "Meta-learner", "Base learner", "First model trained"],
                    correct: 1,
                    explanation: "The meta-learner makes the final prediction based on the base learners' outputs."
                }
            ],
            trueFalse: [
                {
                    question: "Stacking uses multiple base learners and one meta-learner.",
                    correct: true,
                    explanation: "Stacking combines multiple base learners with a single meta-learner for final predictions."
                },
                {
                    question: "Base learners in stacking must all be the same algorithm.",
                    correct: false,
                    explanation: "Base learners can be different algorithms, which often improves ensemble performance."
                },
                {
                    question: "The meta-learner combines predictions from base learners.",
                    correct: true,
                    explanation: "The meta-learner learns how to optimally combine the predictions from all base learners."
                },
                {
                    question: "Stacking cannot be applied to image classification datasets.",
                    correct: false,
                    explanation: "Stacking can be applied to various types of datasets, including image classification."
                },
                {
                    question: "Random Forest can be used as a base learner.",
                    correct: true,
                    explanation: "Random Forest is a popular choice as a base learner in stacking ensembles."
                },
                {
                    question: "Stacking always guarantees 100% accuracy.",
                    correct: false,
                    explanation: "Stacking improves accuracy but doesn't guarantee perfect performance."
                },
                {
                    question: "MNIST dataset contains handwritten digit images.",
                    correct: true,
                    explanation: "MNIST is a famous dataset containing images of handwritten digits from 0-9."
                }
            ]
        },
        {
            title: "Gradient Boosting",
            file: "Ensemble_Gradient_Boosting",
            multipleChoice: [
                {
                    question: "What is the main idea of Gradient Boosting?",
                    options: ["Train one big model", "Train models sequentially to correct previous errors", "Use majority voting of models", "Randomly pick models"],
                    correct: 1,
                    explanation: "Gradient Boosting trains models sequentially, where each new model tries to correct the errors of the previous ones."
                },
                {
                    question: "Which type of weak learners is commonly used in Gradient Boosting?",
                    options: ["Logistic regression", "Decision stumps (small trees)", "Neural networks", "KNN"],
                    correct: 1,
                    explanation: "Decision stumps (very shallow decision trees) are commonly used as weak learners in gradient boosting."
                },
                {
                    question: "What happens if a model is too simple?",
                    options: ["Overfitting", "Underfitting", "Perfect accuracy", "No bias"],
                    correct: 1,
                    explanation: "A model that's too simple leads to underfitting, where it cannot capture the underlying patterns in the data."
                },
                {
                    question: "What happens if a model is too complex?",
                    options: ["Balanced learning", "Overfitting", "Underfitting", "Reduced variance"],
                    correct: 1,
                    explanation: "A model that's too complex leads to overfitting, where it memorizes the training data instead of learning generalizable patterns."
                },
                {
                    question: "Which of the following is a disadvantage of Gradient Boosting?",
                    options: ["Very fast training", "Sensitive to outliers", "Low accuracy", "Cannot handle complex data"],
                    correct: 1,
                    explanation: "Gradient Boosting is sensitive to outliers because it tries to correct all errors, including those from noisy data points."
                },
                {
                    question: "Which of these is a common benefit of Gradient Boosting?",
                    options: ["Simplicity", "High accuracy", "Always prevents overfitting", "No need for hyperparameters"],
                    correct: 1,
                    explanation: "Gradient Boosting often achieves high accuracy by sequentially improving upon previous models' predictions."
                },
                {
                    question: "Which problem occurs when the model ignores important patterns?",
                    options: ["Overfitting", "Underfitting", "Regularization", "Boosting"],
                    correct: 1,
                    explanation: "Underfitting occurs when the model is too simple and cannot capture important patterns in the data."
                }
            ],
            trueFalse: [
                {
                    question: "Gradient Boosting builds models in sequence.",
                    correct: true,
                    explanation: "Gradient Boosting builds models one after another, with each new model learning from the previous ones' errors."
                },
                {
                    question: "Each new model in Gradient Boosting fixes errors of the previous one.",
                    correct: true,
                    explanation: "Each subsequent model in the sequence focuses on correcting the prediction errors made by the previous models."
                },
                {
                    question: "Bias is related to using overly complex models.",
                    correct: false,
                    explanation: "Bias is related to underfitting (overly simple models), while variance is related to overfitting (overly complex models)."
                },
                {
                    question: "Variance is related to overfitting.",
                    correct: true,
                    explanation: "High variance indicates overfitting, where the model is too complex and sensitive to small variations in the training data."
                },
                {
                    question: "Gradient Boosting is always the fastest algorithm.",
                    correct: false,
                    explanation: "Gradient Boosting can be computationally expensive due to sequential training and may not always be the fastest option."
                },
                {
                    question: "Gradient Boosting can achieve high accuracy.",
                    correct: true,
                    explanation: "Gradient Boosting is known for achieving high accuracy by combining multiple weak learners into a strong ensemble."
                },
                {
                    question: "Regularization can help reduce overfitting in Gradient Boosting.",
                    correct: true,
                    explanation: "Regularization techniques like learning rate control and early stopping can help prevent overfitting in gradient boosting."
                }
            ]
        }
    ]
};
*/

// Quiz Data for Week 5
const week5Data = {
    title: "Ensemble Learning & Unsupervised Learning",
    sections: [
        {
            title: "GridSearchCV",
            file: "GridSearchCV.ipynb",
            multipleChoice: [
                {
                    question: "What is GridSearchCV mainly used for?",
                    options: ["Data cleaning", "Hyperparameter tuning", "Feature engineering", "Data visualization"],
                    correct: 1,
                    explanation: "GridSearchCV is a tool for finding the best hyperparameters for machine learning models."
                },
                {
                    question: "What does the \"CV\" in GridSearchCV stand for?",
                    options: ["Cross-validation", "Current value", "Column variance", "Conditional variable"],
                    correct: 0,
                    explanation: "CV stands for Cross-validation, which helps evaluate model performance across different data splits."
                },
                {
                    question: "Which library provides GridSearchCV?",
                    options: ["NumPy", "Pandas", "Scikit-learn", "Matplotlib"],
                    correct: 2,
                    explanation: "GridSearchCV is part of the scikit-learn library for machine learning."
                },
                {
                    question: "What does grid.best_params_ return?",
                    options: ["Best model", "Best hyperparameters", "Best dataset", "Best accuracy"],
                    correct: 1,
                    explanation: "best_params_ returns the hyperparameters that achieved the best cross-validation score."
                },
                {
                    question: "Which argument defines how many folds are used in cross-validation?",
                    options: ["cv", "folds", "k", "split"],
                    correct: 0,
                    explanation: "The cv parameter specifies the number of folds for cross-validation."
                },
                {
                    question: "Which type of search does GridSearchCV perform?",
                    options: ["Random combinations", "Exhaustive search over parameter grid", "Manual search", "No search"],
                    correct: 1,
                    explanation: "GridSearchCV performs an exhaustive search over all possible combinations of hyperparameters."
                },
                {
                    question: "Why is cross-validation important in GridSearchCV?",
                    options: ["To increase dataset size", "To avoid overfitting", "To create new features", "To reduce dimensionality"],
                    correct: 1,
                    explanation: "Cross-validation helps prevent overfitting by evaluating model performance on multiple data splits."
                }
            ],
            trueFalse: [
                {
                    question: "GridSearchCV tries all possible combinations of hyperparameters.",
                    correct: true,
                    explanation: "GridSearchCV systematically tests all combinations of hyperparameters in the specified grid."
                },
                {
                    question: "GridSearchCV can only be used with Decision Trees.",
                    correct: false,
                    explanation: "GridSearchCV can be used with any scikit-learn estimator that supports hyperparameter tuning."
                },
                {
                    question: "Cross-validation helps generalize the model.",
                    correct: true,
                    explanation: "Cross-validation provides a more robust estimate of model performance on unseen data."
                },
                {
                    question: "param_grid defines the set of parameters to test.",
                    correct: true,
                    explanation: "param_grid specifies the hyperparameters and their values to be tested during the search."
                },
                {
                    question: "GridSearchCV automatically selects the best parameters.",
                    correct: true,
                    explanation: "GridSearchCV automatically finds and returns the hyperparameters that achieve the best cross-validation score."
                },
                {
                    question: "GridSearchCV is faster than RandomizedSearchCV.",
                    correct: false,
                    explanation: "RandomizedSearchCV is typically faster as it doesn't test all combinations, only a random subset."
                },
                {
                    question: "Using GridSearchCV may increase training time.",
                    correct: true,
                    explanation: "GridSearchCV can be computationally expensive as it tests all parameter combinations with cross-validation."
                }
            ]
        },
        {
            title: "Ensemble Voting Classifiers",
            file: "Ensemble_Voting_Classifiers.ipynb",
            multipleChoice: [
                {
                    question: "What is the main idea of a voting classifier?",
                    options: ["Train one strong model", "Combine multiple models to make a prediction", "Randomly select a model each time", "Only use probabilities"],
                    correct: 1,
                    explanation: "Voting classifiers combine predictions from multiple models to improve overall performance."
                },
                {
                    question: "In hard voting, the final class is chosen by:",
                    options: ["Average probability", "Highest accuracy model", "Majority vote", "Random choice"],
                    correct: 2,
                    explanation: "Hard voting uses majority voting where each model gets one vote and the most common prediction wins."
                },
                {
                    question: "In soft voting, the final class is chosen by:",
                    options: ["Majority vote", "Average probability of predictions", "Median of outputs", "Random sampling"],
                    correct: 1,
                    explanation: "Soft voting averages the probability predictions from all models to make the final decision."
                },
                {
                    question: "Which type of voting needs probability outputs from models?",
                    options: ["Hard voting", "Soft voting", "Both", "None"],
                    correct: 1,
                    explanation: "Soft voting requires models to output probability predictions, while hard voting only needs class predictions."
                },
                {
                    question: "Which voting method is usually faster?",
                    options: ["Soft voting", "Hard voting", "Both same", "None"],
                    correct: 1,
                    explanation: "Hard voting is typically faster as it doesn't require computing probability distributions."
                },
                {
                    question: "Which voting method is often better for imbalanced datasets?",
                    options: ["Hard voting", "Soft voting", "Both", "None"],
                    correct: 1,
                    explanation: "Soft voting often performs better on imbalanced datasets as it considers prediction confidence."
                },
                {
                    question: "Which is more sensitive to misclassifications?",
                    options: ["Soft voting", "Hard voting", "Both equally", "None"],
                    correct: 1,
                    explanation: "Soft voting is more sensitive to misclassifications as it considers prediction probabilities."
                }
            ],
            trueFalse: [
                {
                    question: "Voting classifiers can only be used with decision trees.",
                    correct: false,
                    explanation: "Voting classifiers can combine any type of machine learning models, not just decision trees."
                },
                {
                    question: "Hard voting does not require probability outputs.",
                    correct: true,
                    explanation: "Hard voting only requires class predictions, making it simpler to implement."
                },
                {
                    question: "Soft voting averages probabilities from models.",
                    correct: true,
                    explanation: "Soft voting computes the average of probability predictions from all models."
                },
                {
                    question: "Soft voting is often better with noisy data.",
                    correct: true,
                    explanation: "Soft voting can be more robust to noisy data by considering prediction confidence."
                },
                {
                    question: "Hard voting is slower than soft voting.",
                    correct: false,
                    explanation: "Hard voting is typically faster as it doesn't require probability computations."
                },
                {
                    question: "Ensemble methods like voting can reduce overfitting.",
                    correct: true,
                    explanation: "Voting classifiers can reduce overfitting by combining multiple models with different biases."
                },
                {
                    question: "Voting classifiers are limited to binary classification only.",
                    correct: false,
                    explanation: "Voting classifiers can be used for both binary and multi-class classification problems."
                }
            ]
        },
        {
            title: "Ensemble Stacking",
            file: "Ensemble_Stacking.ipynb",
            multipleChoice: [
                {
                    question: "What is the main idea of stacking ensemble?",
                    options: ["Use one strong model", "Combine multiple models with a meta-learner", "Randomly select a model", "Train models independently without combining"],
                    correct: 1,
                    explanation: "Stacking combines multiple base models and uses a meta-learner to make the final prediction."
                },
                {
                    question: "What is the role of a meta-learner in stacking?",
                    options: ["Replace base learners", "Learn from base learners' predictions", "Clean the dataset", "Select features"],
                    correct: 1,
                    explanation: "The meta-learner learns how to best combine the predictions from base learners."
                },
                {
                    question: "Which dataset was used in this notebook example?",
                    options: ["Titanic", "Iris", "MNIST", "CIFAR-10"],
                    correct: 2,
                    explanation: "The MNIST dataset of handwritten digits was used as an example in the stacking notebook."
                },
                {
                    question: "Which of the following is a base learner algorithm used in stacking?",
                    options: ["Random Forest", "Extra Trees", "Logistic Regression", "All of the above"],
                    correct: 3,
                    explanation: "All these algorithms can be used as base learners in stacking ensembles."
                },
                {
                    question: "Which of these statements about stacking is correct?",
                    options: ["It uses only one model.", "It combines outputs of multiple models.", "It ignores predictions of base models.", "It cannot be used on classification problems."],
                    correct: 1,
                    explanation: "Stacking combines the outputs of multiple base models."
                },
                {
                    question: "Why does stacking often improve accuracy?",
                    options: ["Because it uses deep learning", "Because it combines strengths of different models", "Because it removes missing data", "Because it reduces dataset size"],
                    correct: 1,
                    explanation: "Stacking improves accuracy by combining the strengths of different models."
                },
                {
                    question: "Which learner makes the final prediction in stacking?",
                    options: ["Random model", "Meta-learner", "Base learner", "First model trained"],
                    correct: 1,
                    explanation: "The meta-learner makes the final prediction based on the base learners' outputs."
                }
            ],
            trueFalse: [
                {
                    question: "Stacking uses multiple base learners and one meta-learner.",
                    correct: true,
                    explanation: "Stacking combines multiple base learners with a single meta-learner for final predictions."
                },
                {
                    question: "Base learners in stacking must all be the same algorithm.",
                    correct: false,
                    explanation: "Base learners can be different algorithms, which often improves ensemble performance."
                },
                {
                    question: "The meta-learner combines predictions from base learners.",
                    correct: true,
                    explanation: "The meta-learner learns how to optimally combine the predictions from all base learners."
                },
                {
                    question: "Stacking cannot be applied to image classification datasets.",
                    correct: false,
                    explanation: "Stacking can be applied to various types of datasets including image classification."
                },
                {
                    question: "Random Forest can be used as a base learner.",
                    correct: true,
                    explanation: "Random Forest is a popular choice as a base learner in stacking ensembles."
                },
                {
                    question: "Stacking always guarantees 100% accuracy.",
                    correct: false,
                    explanation: "Stacking improves accuracy but doesn't guarantee perfect performance."
                },
                {
                    question: "MNIST dataset contains handwritten digit images.",
                    correct: true,
                    explanation: "MNIST is a dataset of handwritten digits commonly used in machine learning."
                }
            ]
        },
        {
            title: "Ensemble Gradient Boosting",
            file: "Ensemble_Gradient_Boosting.ipynb",
            multipleChoice: [
                {
                    question: "What is the main idea of Gradient Boosting?",
                    options: ["Train one big model", "Train models sequentially to correct previous errors", "Use majority voting of models", "Randomly pick models"],
                    correct: 1,
                    explanation: "Gradient Boosting trains models sequentially, with each new model focusing on correcting the errors of previous models."
                },
                {
                    question: "Which type of weak learners is commonly used in Gradient Boosting?",
                    options: ["Logistic regression", "Decision stumps (small trees)", "Neural networks", "KNN"],
                    correct: 1,
                    explanation: "Decision stumps (shallow decision trees) are commonly used as weak learners in Gradient Boosting."
                },
                {
                    question: "What happens if a model is too simple?",
                    options: ["Overfitting", "Underfitting", "Perfect accuracy", "No bias"],
                    correct: 1,
                    explanation: "If a model is too simple, it may not capture the underlying patterns, leading to underfitting."
                },
                {
                    question: "What happens if a model is too complex?",
                    options: ["Balanced learning", "Overfitting", "Underfitting", "Reduced variance"],
                    correct: 1,
                    explanation: "If a model is too complex, it may memorize the training data, leading to overfitting."
                },
                {
                    question: "Which of the following is a disadvantage of Gradient Boosting?",
                    options: ["Very fast training", "Sensitive to outliers", "Low accuracy", "Cannot handle complex data"],
                    correct: 1,
                    explanation: "Gradient Boosting can be sensitive to outliers as it tries to correct all errors, including those from outliers."
                },
                {
                    question: "Which of these is a common benefit of Gradient Boosting?",
                    options: ["Simplicity", "High accuracy", "Always prevents overfitting", "No need for hyperparameters"],
                    correct: 1,
                    explanation: "Gradient Boosting often achieves high accuracy by combining multiple weak learners."
                },
                {
                    question: "Which problem occurs when the model ignores important patterns?",
                    options: ["Overfitting", "Underfitting", "Regularization", "Boosting"],
                    correct: 1,
                    explanation: "Underfitting occurs when the model is too simple and misses important patterns in the data."
                }
            ],
            trueFalse: [
                {
                    question: "Gradient Boosting builds models in sequence.",
                    correct: true,
                    explanation: "Gradient Boosting builds models sequentially, with each new model learning from the previous ones."
                },
                {
                    question: "Each new model in Gradient Boosting fixes errors of the previous one.",
                    correct: true,
                    explanation: "Each new model in the sequence focuses on correcting the errors made by previous models."
                },
                {
                    question: "Bias is related to using overly complex models.",
                    correct: false,
                    explanation: "Bias is related to using overly simple models that miss important patterns."
                },
                {
                    question: "Variance is related to overfitting.",
                    correct: true,
                    explanation: "High variance indicates overfitting, where the model is too sensitive to training data."
                },
                {
                    question: "Gradient Boosting is always the fastest algorithm.",
                    correct: false,
                    explanation: "Gradient Boosting can be computationally intensive and is not always the fastest algorithm."
                },
                {
                    question: "Gradient Boosting can achieve high accuracy.",
                    correct: true,
                    explanation: "Gradient Boosting often achieves high accuracy by combining multiple weak learners."
                },
                {
                    question: "Regularization can help reduce overfitting in Gradient Boosting.",
                    correct: true,
                    explanation: "Regularization techniques like learning rate control and early stopping can help prevent overfitting in gradient boosting."
                }
            ]
        },
        {
            title: "Data Imbalance",
            file: "Data_Imbalance_2.ipynb",
            multipleChoice: [
                {
                    question: "What is data imbalance?",
                    options: ["Equal distribution of classes", "Unequal distribution of classes", "Missing values", "Duplicated rows"],
                    correct: 1,
                    explanation: "Data imbalance occurs when one class has significantly more samples than other classes."
                },
                {
                    question: "Which of the following is a common consequence of imbalance?",
                    options: ["High performance on minority class", "Model biased towards majority class", "Balanced accuracy", "Reduced dataset size"],
                    correct: 1,
                    explanation: "Imbalanced data often leads to models that are biased towards the majority class."
                },
                {
                    question: "Which method creates synthetic samples for minority class?",
                    options: ["Oversampling", "SMOTE", "Undersampling", "Class weighting"],
                    correct: 1,
                    explanation: "SMOTE (Synthetic Minority Over-sampling Technique) creates synthetic samples for the minority class."
                },
                {
                    question: "Which method reduces the size of the majority class?",
                    options: ["Oversampling", "SMOTE", "Undersampling", "Weighting"],
                    correct: 2,
                    explanation: "Undersampling reduces the number of samples in the majority class to balance the dataset."
                },
                {
                    question: "Which method assigns higher penalty to misclassifying minority class?",
                    options: ["Oversampling", "Undersampling", "Class weights", "Random guessing"],
                    correct: 2,
                    explanation: "Class weights can assign higher penalties to misclassifying the minority class."
                },
                {
                    question: "What does oversampling do?",
                    options: ["Reduce majority class", "Duplicate minority class samples", "Generate new features", "Drop missing values"],
                    correct: 1,
                    explanation: "Oversampling increases the number of samples in the minority class, often by duplicating existing samples."
                },
                {
                    question: "Which is a disadvantage of undersampling?",
                    options: ["Risk of losing information", "More computation", "Creates synthetic data", "Always increases accuracy"],
                    correct: 0,
                    explanation: "Undersampling can lead to loss of important information from the majority class."
                }
            ],
            trueFalse: [
                {
                    question: "Imbalanced data can cause misleading accuracy results.",
                    correct: true,
                    explanation: "High accuracy on imbalanced data can be misleading if the model performs poorly on the minority class."
                },
                {
                    question: "Oversampling reduces the size of the majority class.",
                    correct: false,
                    explanation: "Oversampling increases the minority class, not reduces the majority class."
                },
                {
                    question: "SMOTE generates synthetic samples for the minority class.",
                    correct: true,
                    explanation: "SMOTE creates synthetic samples by interpolating between existing minority class samples."
                },
                {
                    question: "Class weighting makes the algorithm pay more attention to rare classes.",
                    correct: true,
                    explanation: "Class weights increase the penalty for misclassifying minority classes."
                },
                {
                    question: "Data imbalance is not an issue in classification.",
                    correct: false,
                    explanation: "Data imbalance is a significant issue that can lead to biased models and poor performance on minority classes."
                },
                {
                    question: "Undersampling can lead to loss of information.",
                    correct: true,
                    explanation: "Undersampling removes samples from the majority class, potentially losing important information."
                },
                {
                    question: "Balanced datasets are always required for training.",
                    correct: false,
                    explanation: "While balanced datasets are preferred, various techniques can help handle imbalanced data effectively."
                }
            ]
        },
        {
            title: "DBSCAN",
            file: "DBSCAN.ipynb",
            multipleChoice: [
                {
                    question: "DBSCAN is a clustering algorithm based on:",
                    options: ["Distance only", "Density of points", "Hierarchy", "Random assignment"],
                    correct: 1,
                    explanation: "DBSCAN (Density-Based Spatial Clustering of Applications with Noise) is based on the density of points."
                },
                {
                    question: "Which parameter defines the radius of neighborhood in DBSCAN?",
                    options: ["min_samples", "eps", "n_clusters", "max_iter"],
                    correct: 1,
                    explanation: "The eps parameter defines the radius of the neighborhood around each point."
                },
                {
                    question: "Which parameter defines the minimum number of neighbors to form a cluster?",
                    options: ["min_samples", "eps", "max_samples", "radius"],
                    correct: 0,
                    explanation: "min_samples defines the minimum number of points required to form a dense region."
                },
                {
                    question: "Points that do not belong to any cluster in DBSCAN are labeled as:",
                    options: ["Core points", "Border points", "Noise", "Centroids"],
                    correct: 2,
                    explanation: "Points that don't belong to any cluster are labeled as noise or outliers."
                },
                {
                    question: "Which function generates Gaussian blobs for clustering experiments?",
                    options: ["make_circles", "make_moons", "make_blobs", "make_clusters"],
                    correct: 2,
                    explanation: "make_blobs generates isotropic Gaussian blobs for clustering experiments."
                },
                {
                    question: "Which of the following is an advantage of DBSCAN?",
                    options: ["Requires number of clusters in advance", "Can find clusters of arbitrary shapes", "Works only with linear clusters", "Never detects outliers"],
                    correct: 1,
                    explanation: "DBSCAN can find clusters of arbitrary shapes, not just spherical ones."
                },
                {
                    question: "Which of the following is a disadvantage of DBSCAN?",
                    options: ["Sensitive to parameter selection", "Cannot detect noise", "Works only with 1D data", "Always produces same number of clusters"],
                    correct: 0,
                    explanation: "DBSCAN is sensitive to the choice of eps and min_samples parameters."
                }
            ],
            trueFalse: [
                {
                    question: "DBSCAN requires specifying the number of clusters beforehand.",
                    correct: false,
                    explanation: "DBSCAN automatically determines the number of clusters based on data density."
                },
                {
                    question: "eps controls the neighborhood radius.",
                    correct: true,
                    explanation: "The eps parameter controls the radius of the neighborhood around each point."
                },
                {
                    question: "min_samples controls how many points are needed to form a dense region.",
                    correct: true,
                    explanation: "min_samples specifies the minimum number of points required to form a dense region."
                },
                {
                    question: "DBSCAN can detect outliers as noise points.",
                    correct: true,
                    explanation: "DBSCAN identifies points that don't belong to any cluster as noise or outliers."
                },
                {
                    question: "DBSCAN always finds spherical clusters only.",
                    correct: false,
                    explanation: "DBSCAN can find clusters of arbitrary shapes, not just spherical ones."
                },
                {
                    question: "DBSCAN works well with datasets of varying density.",
                    correct: false,
                    explanation: "DBSCAN can struggle with datasets that have varying densities across different regions."
                },
                {
                    question: "DBSCAN can identify clusters of arbitrary shapes.",
                    correct: true,
                    explanation: "DBSCAN is particularly good at finding clusters with irregular, non-spherical shapes."
                }
            ]
        },
        {
            title: "K-Means Clustering",
            file: "k_means_clustering_with_sklearn.ipynb",
            multipleChoice: [
                {
                    question: "What is K-Means mainly used for?",
                    options: ["Classification", "Regression", "Clustering", "Dimensionality reduction"],
                    correct: 2,
                    explanation: "K-Means is a clustering algorithm that groups similar data points together."
                },
                {
                    question: "Which parameter must be defined before training K-Means?",
                    options: ["Learning rate", "Number of clusters (k)", "Regularization", "Dropout rate"],
                    correct: 1,
                    explanation: "K-Means requires specifying the number of clusters (k) before training."
                },
                {
                    question: "What does K-Means try to minimize?",
                    options: ["Classification error", "Within-cluster sum of squares", "Cross-entropy loss", "Mean squared error"],
                    correct: 1,
                    explanation: "K-Means minimizes the within-cluster sum of squares (WCSS)."
                },
                {
                    question: "Which initialization method is commonly used in K-Means?",
                    options: ["Random", "k-means++", "Sequential", "Hierarchical"],
                    correct: 1,
                    explanation: "k-means++ is a smart initialization method that improves convergence."
                },
                {
                    question: "What happens if K is too small in K-Means?",
                    options: ["Perfect clustering", "Under-clustering", "Over-clustering", "No effect"],
                    correct: 1,
                    explanation: "If K is too small, the algorithm may under-cluster the data."
                },
                {
                    question: "What happens if K is too large in K-Means?",
                    options: ["Perfect clustering", "Under-clustering", "Over-clustering", "No effect"],
                    correct: 2,
                    explanation: "If K is too large, the algorithm may over-cluster the data."
                },
                {
                    question: "Which metric is commonly used to evaluate K-Means clustering?",
                    options: ["Accuracy", "Silhouette score", "F1-score", "R-squared"],
                    correct: 1,
                    explanation: "Silhouette score is commonly used to evaluate clustering quality."
                }
            ],
            trueFalse: [
                {
                    question: "K-Means always converges to the global optimum.",
                    correct: false,
                    explanation: "K-Means may converge to a local optimum, not necessarily the global optimum."
                },
                {
                    question: "K-Means can handle categorical data directly.",
                    correct: false,
                    explanation: "K-Means works with numerical data and requires categorical data to be encoded."
                },
                {
                    question: "The elbow method helps determine the optimal number of clusters.",
                    correct: true,
                    explanation: "The elbow method plots WCSS vs K to find the optimal number of clusters."
                },
                {
                    question: "K-Means is sensitive to the initial placement of centroids.",
                    correct: true,
                    explanation: "K-Means can produce different results depending on initial centroid placement."
                },
                {
                    question: "K-Means can find clusters of arbitrary shapes.",
                    correct: false,
                    explanation: "K-Means tends to find spherical clusters and may not work well with irregular shapes."
                },
                {
                    question: "K-Means automatically handles outliers.",
                    correct: false,
                    explanation: "K-Means is sensitive to outliers and they can significantly affect cluster centers."
                },
                {
                    question: "K-Means is an iterative algorithm.",
                    correct: true,
                    explanation: "K-Means iteratively updates cluster centers until convergence."
                }
            ]
        }
    ]
};

// Quiz Data for Week 6
const week6Data = {
    title: "Neural Networks & Deep Learning",
    sections: [
        {
            title: "Introduction & MLP",
            file: "Introduction & MLP",
            multipleChoice: [
                {
                    question: "What does backpropagation do in a neural network?",
                    options: ["Makes predictions", "Updates weights using gradients", "Normalizes input data", "Reduces dataset size"],
                    correct: 1,
                    explanation: "Backpropagation calculates gradients and updates weights to minimize the loss function."
                },
                {
                    question: "Which type of neural network is the basis of deep learning?",
                    options: ["CNN", "RNN", "MLP", "GAN"],
                    correct: 2,
                    explanation: "MLP (Multi-Layer Perceptron) is the fundamental architecture that forms the basis of deep learning."
                },
                {
                    question: "What does the input layer in MLP represent?",
                    options: ["Output values", "Features of data", "Loss function", "Learning rate"],
                    correct: 1,
                    explanation: "The input layer represents the features or attributes of the input data."
                },
                {
                    question: "What is the role of the hidden layers?",
                    options: ["Store raw data", "Extract features and patterns", "Measure loss", "Control epochs"],
                    correct: 1,
                    explanation: "Hidden layers extract increasingly complex features and patterns from the input data."
                }
            ],
            trueFalse: [
                {
                    question: "A perceptron is mainly designed for binary classification.",
                    correct: true,
                    explanation: "A perceptron is a simple neural network unit designed for binary classification tasks."
                },
                {
                    question: "Forward pass calculates predictions before backpropagation.",
                    correct: true,
                    explanation: "Forward pass computes predictions through the network, then backpropagation updates weights based on the loss."
                },
                {
                    question: "Backpropagation can be performed without differentiable loss functions.",
                    correct: false,
                    explanation: "Backpropagation requires differentiable loss functions to compute gradients for weight updates."
                }
            ]
        },
        {
            title: "Activation Functions",
            file: "Activation Functions",
            multipleChoice: [
                {
                    question: "Which activation outputs values between 0 and 1?",
                    options: ["ReLU", "Sigmoid", "Tanh", "Softmax"],
                    correct: 1,
                    explanation: "Sigmoid function outputs values between 0 and 1, making it suitable for probability outputs."
                },
                {
                    question: "Which activation is commonly used in hidden layers for deep networks?",
                    options: ["ReLU", "Softmax", "Sigmoid", "Linear"],
                    correct: 0,
                    explanation: "ReLU is widely used in hidden layers because it helps with vanishing gradient problems and is computationally efficient."
                },
                {
                    question: "Which activation maps outputs to probabilities for multi-class classification?",
                    options: ["ReLU", "Sigmoid", "Softmax", "Tanh"],
                    correct: 2,
                    explanation: "Softmax converts raw scores to probability distributions, ensuring they sum to 1."
                },
                {
                    question: "Which activation is zero-centered and ranges from -1 to 1?",
                    options: ["Tanh", "Sigmoid", "ReLU", "Softmax"],
                    correct: 0,
                    explanation: "Tanh (hyperbolic tangent) outputs values between -1 and 1 and is zero-centered."
                }
            ],
            trueFalse: [
                {
                    question: "Without non-linear activations, neural networks collapse into a linear function.",
                    correct: true,
                    explanation: "Without non-linear activations, multiple linear layers would be equivalent to a single linear layer."
                },
                {
                    question: "ReLU outputs negative values unchanged.",
                    correct: false,
                    explanation: "ReLU sets negative values to 0, not unchanged."
                },
                {
                    question: "Softmax ensures all output probabilities sum to 1.",
                    correct: true,
                    explanation: "Softmax normalizes outputs so that all probabilities sum to 1, making them valid probability distributions."
                }
            ]
        },
        {
            title: "Loss Functions",
            file: "Loss Functions",
            multipleChoice: [
                {
                    question: "Which loss is most common for regression tasks?",
                    options: ["Cross-Entropy", "MSE", "Hinge Loss", "Log Loss"],
                    correct: 1,
                    explanation: "Mean Squared Error (MSE) is the standard loss function for regression tasks."
                },
                {
                    question: "Which loss is typically used in binary classification?",
                    options: ["MSE", "Binary Cross-Entropy", "MAE", "R²"],
                    correct: 1,
                    explanation: "Binary Cross-Entropy is the standard loss function for binary classification problems."
                },
                {
                    question: "Why must loss functions be differentiable in neural networks?",
                    options: ["For efficient storage", "For backpropagation gradients", "For smaller learning rates", "For activation tuning"],
                    correct: 1,
                    explanation: "Differentiable loss functions are required to compute gradients for backpropagation and weight updates."
                },
                {
                    question: "What does the loss function measure?",
                    options: ["Difference between predictions and true labels", "Learning rate", "Training time", "Model architecture"],
                    correct: 0,
                    explanation: "The loss function measures how well the model's predictions match the true labels."
                }
            ],
            trueFalse: [
                {
                    question: "Cross-Entropy is a loss function mainly for classification.",
                    correct: true,
                    explanation: "Cross-Entropy is specifically designed for classification tasks, measuring the difference between predicted and true class probabilities."
                },
                {
                    question: "Loss functions directly control the optimizer type.",
                    correct: false,
                    explanation: "Loss functions measure prediction error, while optimizers control how weights are updated. They are separate components."
                },
                {
                    question: "MAE and MSE are both regression loss functions.",
                    correct: true,
                    explanation: "Both Mean Absolute Error (MAE) and Mean Squared Error (MSE) are commonly used loss functions for regression tasks."
                }
            ]
        },
        {
            title: "Optimizers & Learning Rate",
            file: "Optimizers & Learning Rate",
            multipleChoice: [
                {
                    question: "Which optimizer combines Momentum and RMSProp?",
                    options: ["Adam", "SGD", "AdaGrad", "ReLU"],
                    correct: 0,
                    explanation: "Adam combines the benefits of Momentum (acceleration) and RMSProp (adaptive learning rates)."
                },
                {
                    question: "What happens if learning rate is too high?",
                    options: ["Model may not converge", "Model trains faster with better accuracy", "Loss always decreases smoothly", "Model underfits"],
                    correct: 0,
                    explanation: "A learning rate that's too high can cause the model to overshoot the minimum and fail to converge."
                },
                {
                    question: "Which optimizer updates weights based only on the current batch gradient?",
                    options: ["Adam", "SGD", "RMSProp", "Momentum"],
                    correct: 1,
                    explanation: "Stochastic Gradient Descent (SGD) updates weights using only the current batch gradient without momentum or adaptive learning rates."
                },
                {
                    question: "Which parameter in Momentum helps smooth oscillations?",
                    options: ["Alpha", "Beta (β)", "Gamma", "Eta (η)"],
                    correct: 1,
                    explanation: "The beta (β) parameter in Momentum controls how much of the previous velocity is retained, helping smooth oscillations."
                }
            ],
            trueFalse: [
                {
                    question: "Adam is one of the most widely used optimizers in deep learning.",
                    correct: true,
                    explanation: "Adam is popular because it combines the benefits of multiple optimization techniques and often works well out-of-the-box."
                },
                {
                    question: "A very low learning rate can make training extremely slow.",
                    correct: true,
                    explanation: "While a very low learning rate ensures stability, it can make training extremely slow and may not reach the optimal solution in reasonable time."
                },
                {
                    question: "Learning rate schedules can gradually decrease the rate over epochs.",
                    correct: true,
                    explanation: "Learning rate schedules allow the learning rate to decrease over time, which can help with convergence and fine-tuning."
                }
            ]
        },
        {
            title: "MLP for Classification",
            file: "MLP for Classification",
            multipleChoice: [
                {
                    question: "Which activation is typically used in the output layer for binary classification?",
                    options: ["Softmax", "ReLU", "Sigmoid", "Tanh"],
                    correct: 2,
                    explanation: "Sigmoid is used for binary classification as it outputs values between 0 and 1, representing class probabilities."
                },
                {
                    question: "For multi-class classification, which activation is preferred?",
                    options: ["Sigmoid", "Softmax", "ReLU", "Linear"],
                    correct: 1,
                    explanation: "Softmax is preferred for multi-class classification as it outputs a probability distribution across all classes."
                },
                {
                    question: "Which dataset is commonly used for image classification tasks?",
                    options: ["Titanic", "MNIST", "Iris", "Boston Housing"],
                    correct: 1,
                    explanation: "MNIST is a classic dataset of handwritten digits commonly used for image classification tasks."
                },
                {
                    question: "What does the output of Softmax represent?",
                    options: ["Error values", "Probabilities of each class", "Hidden features", "Learning rates"],
                    correct: 1,
                    explanation: "Softmax outputs probabilities for each class, ensuring they sum to 1."
                }
            ],
            trueFalse: [
                {
                    question: "MLPs can be applied to classification problems.",
                    correct: true,
                    explanation: "MLPs are versatile and can be used for both classification and regression tasks."
                },
                {
                    question: "For binary classification, the output neuron often has a linear activation.",
                    correct: false,
                    explanation: "For binary classification, the output neuron typically uses sigmoid activation to output probabilities between 0 and 1."
                },
                {
                    question: "MNIST contains grayscale handwritten digit images.",
                    correct: true,
                    explanation: "MNIST contains 28x28 grayscale images of handwritten digits from 0 to 9."
                }
            ]
        },
        {
            title: "MLP for Regression",
            file: "MLP for Regression",
            multipleChoice: [
                {
                    question: "Which activation is commonly used in regression output layers?",
                    options: ["ReLU", "Linear", "Sigmoid", "Softmax"],
                    correct: 1,
                    explanation: "Linear activation is commonly used in regression output layers as it allows the network to output any real value."
                },
                {
                    question: "Which loss is common in regression tasks?",
                    options: ["MSE", "Cross-Entropy", "Hinge Loss", "Log Loss"],
                    correct: 0,
                    explanation: "Mean Squared Error (MSE) is the standard loss function for regression tasks."
                },
                {
                    question: "Predicting house prices is an example of:",
                    options: ["Classification", "Regression", "Clustering", "Regularization"],
                    correct: 1,
                    explanation: "Predicting house prices is a regression task as it involves predicting continuous numerical values."
                },
                {
                    question: "Which evaluation metric is used in regression?",
                    options: ["Accuracy", "F1-Score", "R² Score", "Precision"],
                    correct: 2,
                    explanation: "R² Score (coefficient of determination) is a common evaluation metric for regression tasks."
                }
            ],
            trueFalse: [
                {
                    question: "Regression MLP usually has multiple output neurons for multi-value prediction.",
                    correct: true,
                    explanation: "For multi-output regression, the network typically has multiple output neurons, one for each target variable."
                },
                {
                    question: "In regression tasks, Softmax is the most common activation.",
                    correct: false,
                    explanation: "In regression tasks, linear activation is most common, not Softmax which is used for classification."
                },
                {
                    question: "Regression models can use MSE or MAE as loss functions.",
                    correct: true,
                    explanation: "Both Mean Squared Error (MSE) and Mean Absolute Error (MAE) are valid loss functions for regression tasks."
                }
            ]
        },
        {
            title: "Callbacks in Keras",
            file: "Callbacks in Keras",
            multipleChoice: [
                {
                    question: "Which callback stops training when validation loss stops improving?",
                    options: ["EarlyStopping", "ModelCheckpoint", "ReduceLROnPlateau", "LearningRateScheduler"],
                    correct: 0,
                    explanation: "EarlyStopping monitors validation loss and stops training when it stops improving, preventing overfitting."
                },
                {
                    question: "Which callback saves the best version of the model during training?",
                    options: ["EarlyStopping", "ModelCheckpoint", "ReduceLROnPlateau", "History"],
                    correct: 1,
                    explanation: "ModelCheckpoint saves the model weights when a monitored metric improves."
                },
                {
                    question: "Callbacks in Keras are used for:",
                    options: ["Data augmentation", "Monitoring and controlling training", "Changing model architecture", "Cleaning datasets"],
                    correct: 1,
                    explanation: "Callbacks are functions that can be applied at various stages of training to monitor and control the training process."
                },
                {
                    question: "Which callback adjusts learning rate during training?",
                    options: ["EarlyStopping", "ModelCheckpoint", "LearningRateScheduler", "Dropout"],
                    correct: 2,
                    explanation: "LearningRateScheduler allows you to modify the learning rate during training based on predefined schedules."
                }
            ],
            trueFalse: [
                {
                    question: "Callbacks can only be used with CNNs, not MLPs.",
                    correct: false,
                    explanation: "Callbacks can be used with any Keras model, including MLPs, CNNs, RNNs, etc."
                },
                {
                    question: "EarlyStopping helps prevent overfitting.",
                    correct: true,
                    explanation: "EarlyStopping prevents overfitting by stopping training when the model starts to overfit the training data."
                },
                {
                    question: "ModelCheckpoint can save weights after each epoch.",
                    correct: true,
                    explanation: "ModelCheckpoint can be configured to save model weights after each epoch or when specific conditions are met."
                }
            ]
        },
        {
            title: "Fine-tuning with Keras",
            file: "Fine-tuning with Keras",
            multipleChoice: [
                {
                    question: "Fine-tuning means:",
                    options: ["Training a model from scratch", "Adjusting a pre-trained model on new data", "Removing hidden layers", "Changing the loss function only"],
                    correct: 1,
                    explanation: "Fine-tuning involves taking a pre-trained model and adapting it to a new dataset or task."
                },
                {
                    question: "Which is an advantage of fine-tuning?",
                    options: ["Requires very large datasets", "Faster training with better performance", "Removes overfitting automatically", "Ignores feature extraction"],
                    correct: 1,
                    explanation: "Fine-tuning leverages pre-learned features, allowing faster training and often better performance than training from scratch."
                },
                {
                    question: "When fine-tuning, what do we often freeze first?",
                    options: ["Output layer", "Hidden layers", "Input layer", "Optimizer"],
                    correct: 1,
                    explanation: "When fine-tuning, we often freeze the hidden layers first to preserve pre-learned features, then gradually unfreeze them."
                },
                {
                    question: "Fine-tuning is especially useful when:",
                    options: ["Training data is very limited", "Hardware is unlimited", "We already have millions of samples", "Labels are missing"],
                    correct: 0,
                    explanation: "Fine-tuning is particularly valuable when you have limited training data, as it leverages knowledge from pre-trained models."
                }
            ],
            trueFalse: [
                {
                    question: "Fine-tuning uses pre-trained models as a starting point.",
                    correct: true,
                    explanation: "Fine-tuning starts with pre-trained models and adapts them to new tasks or datasets."
                },
                {
                    question: "Fine-tuning is never used in computer vision tasks.",
                    correct: false,
                    explanation: "Fine-tuning is widely used in computer vision, especially with pre-trained models like ResNet, VGG, etc."
                },
                {
                    question: "Transfer learning and fine-tuning are closely related.",
                    correct: true,
                    explanation: "Fine-tuning is a specific technique within transfer learning, where pre-trained models are adapted to new tasks."
                }
            ]
        }
    ]
};

// Global variables
let currentWeek = 1;
let currentSection = 0;
let currentQuestion = 0;
let userAnswers = {};
let quizStarted = false;

// DOM elements
const quizModal = document.getElementById('quizModal');
const modalTitle = document.getElementById('modalTitle');
const quizContent = document.getElementById('quizContent');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    setupNavigation();
});

// Setup navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Start a specific week
function startWeek(weekNumber) {
    if (weekNumber === 1) {
        currentWeek = weekNumber;
        currentSection = 0;
        currentQuestion = 0;
        userAnswers = {};
        quizStarted = false;
        
        modalTitle.textContent = `Week ${weekNumber}: ${week1Data.title}`;
        showQuiz();
    } else if (weekNumber === 2) {
        currentWeek = weekNumber;
        currentSection = 0;
        currentQuestion = 0;
        userAnswers = {};
        quizStarted = false;
        
        modalTitle.textContent = `Week ${weekNumber}: ${week2Data.title}`;
        showQuiz();
    } else if (weekNumber === 3) {
        currentWeek = weekNumber;
        currentSection = 0;
        currentQuestion = 0;
        userAnswers = {};
        quizStarted = false;
        
        modalTitle.textContent = `Week ${weekNumber}: ${week3Data.title}`;
        showQuiz();
    } else if (weekNumber === 4) {
        currentWeek = weekNumber;
        currentSection = 0;
        currentQuestion = 0;
        userAnswers = {};
        quizStarted = false;
        
        modalTitle.textContent = `Week ${weekNumber}: ${week4Data.title}`;
        showQuiz();
    } else if (weekNumber === 5) {
        currentWeek = weekNumber;
        currentSection = 0;
        currentQuestion = 0;
        userAnswers = {};
        quizStarted = false;
        
        modalTitle.textContent = `Week ${weekNumber}: ${week5Data.title}`;
        showQuiz();
    } else if (weekNumber === 6) {
        currentWeek = weekNumber;
        currentSection = 0;
        currentQuestion = 0;
        userAnswers = {};
        quizStarted = false;
        
        modalTitle.textContent = `Week ${weekNumber}: ${week6Data.title}`;
        showQuiz();
    } else if (weekNumber === 7) {
        currentWeek = weekNumber;
        currentSection = 0;
        currentQuestion = 0;
        userAnswers = {};
        quizStarted = false;
        
        modalTitle.textContent = `Week ${weekNumber}: ${week7Data.title}`;
        showQuiz();
    } else {
        alert('This week is coming soon!');
    }
}

// Show the quiz modal
function showQuiz() {
    quizModal.style.display = 'block';
    loadCurrentSection();
}

// Close the quiz modal
function closeQuiz() {
    quizModal.style.display = 'none';
    if (quizStarted) {
        saveProgress();
        updateProgress();
    }
}

// Load current section
function loadCurrentSection() {
    let currentData, section;
    
    if (currentWeek === 1) {
        if (currentSection >= week1Data.sections.length) {
            showQuizResults();
            return;
        }
        currentData = week1Data;
        section = week1Data.sections[currentSection];
    } else if (currentWeek === 2) {
        if (currentSection >= week2Data.sections.length) {
            showQuizResults();
            return;
        }
        currentData = week2Data;
        section = week2Data.sections[currentSection];
    } else if (currentWeek === 3) {
        if (currentSection >= week3Data.sections.length) {
            showQuizResults();
            return;
        }
        currentData = week3Data;
        section = week3Data.sections[currentSection];
    } else if (currentWeek === 4) {
        if (currentSection >= week4Data.sections.length) {
            showQuizResults();
            return;
        }
        currentData = week4Data;
        section = week4Data.sections[currentSection];
    } else if (currentWeek === 5) {
        if (currentSection >= week5Data.sections.length) {
            showQuizResults();
            return;
        }
        currentData = week5Data;
        section = week5Data.sections[currentSection];
    } else if (currentWeek === 6) {
        if (currentSection >= week6Data.sections.length) {
            showQuizResults();
            return;
        }
        currentData = week6Data;
        section = week6Data.sections[currentSection];
    } else if (currentWeek === 7) {
        if (currentSection >= week7Data.sections.length) {
            showQuizResults();
            return;
        }
        currentData = week7Data;
        section = week7Data.sections[currentSection];
    }
    
    if (!section) return;
    let html = `
        <div class="quiz-container">
            <div class="quiz-section">
                <h4>${section.title} (${section.file})</h4>
                <div class="quiz-progress">Section ${currentSection + 1} of ${currentData.sections.length}</div>
    `;
    
    // Add multiple choice questions
    if (section.multipleChoice && section.multipleChoice.length > 0) {
        html += `<h5 style="margin: 1rem 0; color: #374151;">Multiple Choice Questions</h5>`;
        section.multipleChoice.forEach((q, index) => {
            const questionId = `mc_${currentSection}_${index}`;
            const isAnswered = userAnswers[questionId] !== undefined;
            const userAnswer = userAnswers[questionId];
            
            html += `
                <div class="question ${isAnswered ? 'answered' : ''}">
                    <div class="question-text">${index + 1}. ${q.question}</div>
                    <div class="options">
            `;
            
            q.options.forEach((option, optIndex) => {
                const isSelected = userAnswer === optIndex;
                const isCorrect = optIndex === q.correct;
                let optionClass = 'option';
                
                if (isAnswered) {
                    if (isSelected && isCorrect) optionClass += ' correct';
                    else if (isSelected && !isCorrect) optionClass += ' incorrect';
                    else if (isCorrect) optionClass += ' correct';
                } else if (isSelected) {
                    optionClass += ' selected';
                }
                
                html += `
                    <div class="${optionClass}" onclick="selectOption('${questionId}', ${optIndex})">
                        <input type="radio" id="${questionId}_${optIndex}" name="${questionId}" value="${optIndex}" ${isSelected ? 'checked' : ''}>
                        <label for="${questionId}_${optIndex}">${option}</label>
                    </div>
                `;
            });
            
            html += `</div>`;
            
            if (isAnswered) {
                const isCorrect = userAnswer === q.correct;
                html += `
                    <div class="answer-explanation ${isCorrect ? 'correct' : 'incorrect'} show">
                        <strong>${isCorrect ? 'Correct!' : 'Incorrect.'}</strong> ${q.explanation}
                    </div>
                `;
            }
            
            html += `</div>`;
        });
    }
    
    // Add true/false questions
    if (section.trueFalse && section.trueFalse.length > 0) {
        html += `<h5 style="margin: 1rem 0; color: #374151;">True/False Questions</h5>`;
        section.trueFalse.forEach((q, index) => {
            const questionId = `tf_${currentSection}_${index}`;
            const isAnswered = userAnswers[questionId] !== undefined;
            const userAnswer = userAnswers[questionId];
            
            html += `
                <div class="question ${isAnswered ? 'answered' : ''}">
                    <div class="question-text">${index + 1}. ${q.question}</div>
                    <div class="options true-false-options">
            `;
            
            [true, false].forEach((option, optIndex) => {
                const isSelected = userAnswer === option;
                const isCorrect = option === q.correct;
                let optionClass = 'option';
                
                if (isAnswered) {
                    if (isSelected && isCorrect) optionClass += ' correct';
                    else if (isSelected && !isCorrect) optionClass += ' incorrect';
                    else if (isCorrect) optionClass += ' correct';
                } else if (isSelected) {
                    optionClass += ' selected';
                }
                
                html += `
                    <div class="${optionClass}" onclick="selectOption('${questionId}', ${option})">
                        <input type="radio" id="${questionId}_${optIndex}" name="${questionId}" value="${option}" ${isSelected ? 'checked' : ''}>
                        <label for="${questionId}_${optIndex}">${option ? 'True' : 'False'}</label>
                    </div>
                `;
            });
            
            html += `</div>`;
            
            if (isAnswered) {
                const isCorrect = userAnswer === q.correct;
                html += `
                    <div class="answer-explanation ${isCorrect ? 'correct' : 'incorrect'} show">
                        <strong>${isCorrect ? 'Correct!' : 'Incorrect.'}</strong> ${q.explanation}
                    </div>
                `;
                }
                
                html += `</div>`;
            });
        }
        
        html += `
            </div>
            <div class="quiz-navigation">
                <button class="nav-btn" onclick="previousSection()" ${currentSection === 0 ? 'disabled' : ''}>Previous Section</button>
                <div class="quiz-progress">Section ${currentSection + 1} of ${currentData.sections.length}</div>
                <button class="nav-btn" onclick="nextSection()">${currentSection === currentData.sections.length - 1 ? 'Finish Quiz' : 'Next Section'}</button>
            </div>
        </div>
    `;
    
    quizContent.innerHTML = html;
    quizStarted = true;
}

// Select an option
function selectOption(questionId, optionIndex) {
    userAnswers[questionId] = optionIndex;
    loadCurrentSection(); // Reload to show the answer
}

// Navigate to previous section
function previousSection() {
    if (currentSection > 0) {
        currentSection--;
        loadCurrentSection();
    }
}

// Navigate to next section
function nextSection() {
    let maxSections;
    if (currentWeek === 1) {
        maxSections = week1Data.sections.length;
    } else if (currentWeek === 2) {
        maxSections = week2Data.sections.length;
    } else if (currentWeek === 3) {
        maxSections = week3Data.sections.length;
    } else if (currentWeek === 4) {
        maxSections = week4Data.sections.length;
    } else if (currentWeek === 5) {
        maxSections = week5Data.sections.length;
    } else if (currentWeek === 6) {
        maxSections = week6Data.sections.length;
    } else if (currentWeek === 7) {
        maxSections = week7Data.sections.length;
    }
    
    if (currentSection < maxSections - 1) {
        currentSection++;
        loadCurrentSection();
    } else {
        showQuizResults();
    }
}

// Show quiz results
function showQuizResults() {
    const totalQuestions = getTotalQuestions();
    const correctAnswers = getCorrectAnswers();
    const score = Math.round((correctAnswers / totalQuestions) * 100);
    
    let html = `
        <div class="quiz-container">
            <div class="quiz-section">
                <h4>Quiz Results</h4>
                <div style="text-align: center; padding: 2rem;">
                    <h2 style="color: #1f2937; margin-bottom: 1rem;">Congratulations!</h2>
                    <div style="font-size: 3rem; font-weight: 700; color: #3b82f6; margin-bottom: 1rem;">${score}%</div>
                    <p style="color: #6b7280; margin-bottom: 2rem;">You answered ${correctAnswers} out of ${totalQuestions} questions correctly.</p>
                    
                    <div style="display: flex; justify-content: center; gap: 2rem; margin-bottom: 2rem;">
                        <div style="text-align: center;">
                            <div style="font-size: 1.5rem; font-weight: 600; color: #10b981;">${correctAnswers}</div>
                            <div style="color: #6b7280;">Correct</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 1.5rem; font-weight: 600; color: #ef4444;">${totalQuestions - correctAnswers}</div>
                            <div style="color: #6b7280;">Incorrect</div>
                        </div>
                    </div>
                    
                    <button class="nav-btn" onclick="reviewAnswers()" style="margin-right: 1rem;">Review Answers</button>
                    <button class="nav-btn" onclick="closeQuiz()">Close Quiz</button>
                </div>
            </div>
        </div>
    `;
    
    quizContent.innerHTML = html;
}

// Review answers
function reviewAnswers() {
    currentSection = 0;
    loadCurrentSection();
}

// Get total questions for current week
function getTotalQuestions() {
    let total = 0;
    let currentData;
    
    if (currentWeek === 1) {
        currentData = week1Data;
    } else if (currentWeek === 2) {
        currentData = week2Data;
    } else if (currentWeek === 3) {
        currentData = week3Data;
    } else if (currentWeek === 4) {
        currentData = week4Data;
    } else if (currentWeek === 5) {
        currentData = week5Data;
    } else if (currentWeek === 6) {
        currentData = week6Data;
    }
    
    if (currentData) {
        currentData.sections.forEach(section => {
            if (section.multipleChoice) total += section.multipleChoice.length;
            if (section.trueFalse) total += section.trueFalse.length;
        });
    }
    return total;
}

// Get total questions for a specific week
function getTotalQuestionsForWeek(weekNumber) {
    let total = 0;
    let weekData;
    
    if (weekNumber === 1) {
        weekData = week1Data;
    } else if (weekNumber === 2) {
        weekData = week2Data;
    } else if (weekNumber === 3) {
        weekData = week3Data;
    } else if (weekNumber === 4) {
        weekData = week4Data;
    } else if (weekNumber === 5) {
        weekData = week5Data;
    } else if (weekNumber === 6) {
        weekData = week6Data;
    } else if (weekNumber === 7) {
        weekData = week7Data;
    }
    
    if (weekData) {
        weekData.sections.forEach(section => {
            if (section.multipleChoice) total += section.multipleChoice.length;
            if (section.trueFalse) total += section.trueFalse.length;
        });
    }
    return total;
}

// Get correct answers
function getCorrectAnswers() {
    let correct = 0;
    let currentData;
    
    if (currentWeek === 1) {
        currentData = week1Data;
    } else if (currentWeek === 2) {
        currentData = week2Data;
    } else if (currentWeek === 3) {
        currentData = week3Data;
    } else if (currentWeek === 4) {
        currentData = week4Data;
    } else if (currentWeek === 5) {
        currentData = week5Data;
    } else if (currentWeek === 6) {
        currentData = week6Data;
    } else if (currentWeek === 7) {
        currentData = week7Data;
    }
    
    if (currentData) {
        currentData.sections.forEach((section, sectionIndex) => {
            if (section.multipleChoice) {
                section.multipleChoice.forEach((question, questionIndex) => {
                    const questionId = `mc_${sectionIndex}_${questionIndex}`;
                    if (userAnswers[questionId] === question.correct) {
                        correct++;
                    }
                });
            }
            
            if (section.trueFalse) {
                section.trueFalse.forEach((question, questionIndex) => {
                    const questionId = `tf_${sectionIndex}_${questionIndex}`;
                    if (userAnswers[questionId] === question.correct) {
                        correct++;
                    }
                });
            }
        });
    }
    
    return correct;
}

// Save progress to localStorage
function saveProgress() {
    const progress = loadProgress();
    const weekKey = `week${currentWeek}`;
    
    progress[weekKey] = {
        completed: true,
        score: Math.round((getCorrectAnswers() / getTotalQuestions()) * 100),
        answers: userAnswers
    };
    
    localStorage.setItem('studyProgress', JSON.stringify(progress));
}

// Load progress from localStorage
function loadProgress() {
    const saved = localStorage.getItem('studyProgress');
    return saved ? JSON.parse(saved) : {};
}

// Update progress display
function updateProgress() {
    const progress = loadProgress();
    const progressRing = document.querySelector('.progress-ring-progress');
    const progressPercentage = document.querySelector('.progress-percentage');
    const weeksCompleted = document.querySelector('.progress-stats .stat-value:nth-child(1)');
    const questionsAnswered = document.querySelector('.progress-stats .stat-value:nth-child(2)');
    const averageScore = document.querySelector('.progress-stats .stat-value:nth-child(3)');
    
    let totalWeeks = 8;
    let completedWeeks = 0;
    let totalQuestions = 0;
    let totalScore = 0;
    
    if (progress.week1 && progress.week1.completed) {
        completedWeeks++;
        totalQuestions += getTotalQuestionsForWeek(1);
        totalScore += progress.week1.score;
    }
    
    if (progress.week2 && progress.week2.completed) {
        completedWeeks++;
        totalQuestions += getTotalQuestionsForWeek(2);
        totalScore += progress.week2.score;
    }
    
    if (progress.week3 && progress.week3.completed) {
        completedWeeks++;
        totalQuestions += getTotalQuestionsForWeek(3);
        totalScore += progress.week3.score;
    }
    
    if (progress.week4 && progress.week4.completed) {
        completedWeeks++;
        totalQuestions += getTotalQuestionsForWeek(4);
        totalScore += progress.week4.score;
    }
    
    if (progress.week5 && progress.week5.completed) {
        completedWeeks++;
        totalQuestions += getTotalQuestionsForWeek(5);
        totalScore += progress.week5.score;
    }
    
    if (progress.week6 && progress.week6.completed) {
        completedWeeks++;
        totalQuestions += getTotalQuestionsForWeek(6);
        totalScore += progress.week6.score;
    }
    
    if (progress.week7 && progress.week7.completed) {
        completedWeeks++;
        totalQuestions += getTotalQuestionsForWeek(7);
        totalScore += progress.week7.score;
    }
    
    const overallProgress = Math.round((completedWeeks / totalWeeks) * 100);
    
    // Update progress ring
    if (progressRing) {
        const circumference = 2 * Math.PI * 52;
        const offset = circumference - (overallProgress / 100) * circumference;
        progressRing.style.strokeDashoffset = offset;
    }
    
    // Update text
    if (progressPercentage) progressPercentage.textContent = `${overallProgress}%`;
    if (weeksCompleted) weeksCompleted.textContent = completedWeeks;
    if (questionsAnswered) questionsAnswered.textContent = totalQuestions;
    if (averageScore) averageScore.textContent = completedWeeks > 0 ? `${Math.round(totalScore / completedWeeks)}%` : '0%';
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target === quizModal) {
        closeQuiz();
    }
}

// Quiz Data for Week 7
const week7Data = {
    title: "Computer Vision",
    sections: [
        {
            title: "CNN Fundamentals",
            file: "CNN.pdf",
            multipleChoice: [
                {
                    question: "What does CNN stand for?",
                    options: ["Central Neural Network", "Convolutional Neural Network", "Connected Neural Network", "Computer Neural Network"],
                    correct: 1,
                    explanation: "CNN stands for Convolutional Neural Network, which is a type of neural network designed for processing grid-like data such as images."
                },
                {
                    question: "Which layer is responsible for extracting features like edges and textures?",
                    options: ["Fully connected layer", "Pooling layer", "Convolutional layer", "Dropout layer"],
                    correct: 2,
                    explanation: "Convolutional layers are responsible for extracting features like edges, textures, and patterns from input images."
                },
                {
                    question: "What is the main purpose of pooling layers?",
                    options: ["Increase computation", "Reduce spatial dimensions", "Add more neurons", "Perform convolution"],
                    correct: 1,
                    explanation: "Pooling layers reduce spatial dimensions of feature maps while retaining important information."
                },
                {
                    question: "Which pooling method selects the maximum value in a region?",
                    options: ["Average pooling", "Min pooling", "Max pooling", "Random pooling"],
                    correct: 2,
                    explanation: "Max pooling selects the maximum value in each pooling region, which helps retain the most prominent features."
                },
                {
                    question: "What layer usually comes at the end of CNNs for classification?",
                    options: ["Convolution", "Pooling", "Fully connected", "Input"],
                    correct: 2,
                    explanation: "Fully connected layers at the end of CNNs combine extracted features to make final classification predictions."
                },
                {
                    question: "Why are CNNs more efficient than fully connected networks for images?",
                    options: ["They ignore features", "They share weights in convolution", "They do not use backpropagation", "They use text data only"],
                    correct: 1,
                    explanation: "CNNs are more efficient because they share weights across spatial locations through convolution operations."
                },
                {
                    question: "Which task is CNN best suited for?",
                    options: ["Text generation", "Image recognition", "Time series forecasting", "Tabular data regression"],
                    correct: 1,
                    explanation: "CNNs are specifically designed for image recognition and computer vision tasks due to their ability to capture spatial relationships."
                }
            ],
            trueFalse: [
                {
                    question: "CNNs use convolutional layers to extract spatial features.",
                    correct: true,
                    explanation: "Convolutional layers are the core of CNNs and are designed to extract spatial features from input data."
                },
                {
                    question: "Pooling layers increase the image size.",
                    correct: false,
                    explanation: "Pooling layers decrease the image size by reducing spatial dimensions while preserving important features."
                },
                {
                    question: "Fully connected layers combine extracted features for prediction.",
                    correct: true,
                    explanation: "Fully connected layers at the end of CNNs combine all extracted features to make final predictions."
                },
                {
                    question: "MaxPooling selects the maximum value in a region.",
                    correct: true,
                    explanation: "MaxPooling is a pooling operation that selects the maximum value from each pooling region."
                },
                {
                    question: "CNNs always require more parameters than regular neural networks.",
                    correct: false,
                    explanation: "CNNs often require fewer parameters than fully connected networks due to weight sharing in convolutional layers."
                },
                {
                    question: "CNNs are widely used in computer vision tasks.",
                    correct: true,
                    explanation: "CNNs are the standard architecture for most computer vision tasks including image classification, object detection, and segmentation."
                },
                {
                    question: "CNNs cannot work with colored images.",
                    correct: false,
                    explanation: "CNNs can work with colored images by processing multiple channels (RGB) through convolutional operations."
                }
            ]
        },
        {
            title: "IoU (Intersection over Union)",
            file: "iou.pdf",
            multipleChoice: [
                {
                    question: "What does IoU measure?",
                    options: ["Accuracy", "Overlap between predicted and true boxes", "Loss function", "Distance"],
                    correct: 1,
                    explanation: "IoU measures the overlap between predicted bounding boxes and ground truth bounding boxes."
                },
                {
                    question: "IoU = 1 means:",
                    options: ["No overlap", "Perfect overlap", "Half overlap", "Wrong prediction"],
                    correct: 1,
                    explanation: "IoU = 1 means perfect overlap between predicted and ground truth bounding boxes."
                },
                {
                    question: "IoU = 0 means:",
                    options: ["No overlap", "Perfect overlap", "Half overlap", "Same area"],
                    correct: 0,
                    explanation: "IoU = 0 means no overlap between predicted and ground truth bounding boxes."
                },
                {
                    question: "IoU is used for:",
                    options: ["Classification only", "Object detection evaluation", "Image enhancement", "Clustering"],
                    correct: 1,
                    explanation: "IoU is primarily used for evaluating object detection models by measuring bounding box overlap."
                },
                {
                    question: "Which formula represents IoU?",
                    options: ["Overlap / Union", "Union / Overlap", "Area / Perimeter", "Prediction / Label"],
                    correct: 0,
                    explanation: "IoU = Intersection Area / Union Area, where intersection is the overlap and union is the combined area."
                },
                {
                    question: "If overlap area = 40 and union = 100, IoU = ?",
                    options: ["0.2", "0.4", "0.5", "1"],
                    correct: 1,
                    explanation: "IoU = 40/100 = 0.4, which represents 40% overlap between the bounding boxes."
                },
                {
                    question: "IoU is important in:",
                    options: ["Object detection", "Regression models", "Clustering text data", "Signal processing"],
                    correct: 0,
                    explanation: "IoU is crucial in object detection for evaluating the quality of bounding box predictions."
                }
            ],
            trueFalse: [
                {
                    question: "IoU compares predicted and ground truth boxes.",
                    correct: true,
                    explanation: "IoU measures the overlap between predicted bounding boxes and ground truth (actual) bounding boxes."
                },
                {
                    question: "IoU = 0 means perfect overlap.",
                    correct: false,
                    explanation: "IoU = 0 means no overlap, while IoU = 1 means perfect overlap."
                },
                {
                    question: "IoU = 1 means perfect overlap.",
                    correct: true,
                    explanation: "IoU = 1 indicates perfect overlap between predicted and ground truth bounding boxes."
                },
                {
                    question: "Higher IoU means better detection.",
                    correct: true,
                    explanation: "Higher IoU values indicate better overlap between predictions and ground truth, meaning better detection quality."
                },
                {
                    question: "IoU can be used for evaluating object detectors.",
                    correct: true,
                    explanation: "IoU is a fundamental metric for evaluating the performance of object detection models."
                },
                {
                    question: "IoU is irrelevant for bounding boxes.",
                    correct: false,
                    explanation: "IoU is essential for bounding boxes as it measures how well predicted boxes match ground truth boxes."
                },
                {
                    question: "IoU helps calculate mAP.",
                    correct: true,
                    explanation: "IoU is used as a threshold to determine true positive detections when calculating mAP (mean Average Precision)."
                }
            ]
        },
        {
            title: "mAP (mean Average Precision)",
            file: "mAP.pdf",
            multipleChoice: [
                {
                    question: "What does mAP stand for?",
                    options: ["mean Absolute Prediction", "mean Average Precision", "model Accuracy Performance", "max Average Precision"],
                    correct: 1,
                    explanation: "mAP stands for mean Average Precision, which is the average of Average Precision (AP) values across all classes."
                },
                {
                    question: "mAP is calculated as:",
                    options: ["Average accuracy", "Average precision across all classes", "Average recall only", "Loss values"],
                    correct: 1,
                    explanation: "mAP is calculated as the mean of Average Precision (AP) values across all object classes in the dataset."
                },
                {
                    question: "Which metric is needed to compute AP?",
                    options: ["F1-score", "Precision-Recall Curve", "Confusion matrix only", "Accuracy"],
                    correct: 1,
                    explanation: "AP is computed from the Precision-Recall curve, which shows the trade-off between precision and recall."
                },
                {
                    question: "If AP for cat=0.8 and dog=0.6, mAP = ?",
                    options: ["0.7", "0.8", "0.6", "1.0"],
                    correct: 0,
                    explanation: "mAP = (0.8 + 0.6) / 2 = 0.7, which is the average of the two AP values."
                },
                {
                    question: "Which IoU threshold is commonly used for AP?",
                    options: ["0.25", "0.5", "0.75", "1.0"],
                    correct: 1,
                    explanation: "IoU threshold of 0.5 is commonly used for computing AP, meaning detections with IoU ≥ 0.5 are considered correct."
                },
                {
                    question: "mAP is mostly used in:",
                    options: ["Object detection tasks", "Regression models", "Time series", "NLP tasks"],
                    correct: 0,
                    explanation: "mAP is primarily used in object detection tasks to evaluate model performance across multiple classes."
                },
                {
                    question: "Higher mAP means:",
                    options: ["Worse performance", "Better performance", "More imbalance", "Less recall"],
                    correct: 1,
                    explanation: "Higher mAP indicates better overall performance of the object detection model across all classes."
                }
            ],
            trueFalse: [
                {
                    question: "mAP is the average of AP values across classes.",
                    correct: true,
                    explanation: "mAP (mean Average Precision) is calculated as the mean of Average Precision values across all object classes."
                },
                {
                    question: "AP is computed from Precision-Recall curves.",
                    correct: true,
                    explanation: "Average Precision (AP) is computed by integrating the area under the Precision-Recall curve."
                },
                {
                    question: "IoU thresholds affect mAP values.",
                    correct: true,
                    explanation: "Different IoU thresholds (e.g., 0.5, 0.75) will result in different mAP values for the same model."
                },
                {
                    question: "mAP is used mainly in object detection.",
                    correct: true,
                    explanation: "mAP is the primary evaluation metric for object detection models and competitions."
                },
                {
                    question: "mAP = 1 means perfect detection.",
                    correct: true,
                    explanation: "mAP = 1 indicates perfect object detection performance across all classes."
                },
                {
                    question: "mAP ignores IoU values.",
                    correct: false,
                    explanation: "mAP is computed using specific IoU thresholds, so IoU values are crucial for mAP calculation."
                },
                {
                    question: "A model with higher mAP is considered better.",
                    correct: true,
                    explanation: "Higher mAP values indicate better overall performance, making the model superior for object detection tasks."
                }
            ]
        },
        {
            title: "YOLO (You Only Look Once)",
            file: "Yolo.pptx",
            multipleChoice: [
                {
                    question: "YOLO stands for:",
                    options: ["You Only Learn Once", "You Only Look Once", "Your Object Locator", "Yellow Object Learning"],
                    correct: 1,
                    explanation: "YOLO stands for 'You Only Look Once', indicating that it processes the entire image in a single forward pass."
                },
                {
                    question: "YOLO is mainly used for:",
                    options: ["Classification", "Clustering", "Object detection", "Dimensionality reduction"],
                    correct: 2,
                    explanation: "YOLO is primarily designed for real-time object detection in images and videos."
                },
                {
                    question: "YOLO processes the image:",
                    options: ["Patch by patch", "One region at a time", "Entire image at once", "Only bounding boxes"],
                    correct: 2,
                    explanation: "YOLO processes the entire image at once in a single forward pass through the neural network."
                },
                {
                    question: "YOLO divides the image into:",
                    options: ["Classes", "Filters", "Grid cells", "Features"],
                    correct: 2,
                    explanation: "YOLO divides the input image into a grid of cells, where each cell is responsible for detecting objects."
                },
                {
                    question: "YOLO outputs include:",
                    options: ["Bounding boxes and class probabilities", "Clusters only", "Text labels only", "Raw pixels"],
                    correct: 0,
                    explanation: "YOLO outputs bounding box coordinates, confidence scores, and class probabilities for detected objects."
                },
                {
                    question: "Which is an advantage of YOLO?",
                    options: ["Very slow", "Works in real time", "Needs multiple passes", "No bounding boxes"],
                    correct: 1,
                    explanation: "YOLO's main advantage is its speed, making it suitable for real-time object detection applications."
                },
                {
                    question: "YOLO is widely used in:",
                    options: ["Speech recognition", "Object detection in images/videos", "Text mining", "Sentiment analysis"],
                    correct: 1,
                    explanation: "YOLO is extensively used in computer vision applications for detecting objects in images and videos."
                }
            ],
            trueFalse: [
                {
                    question: "YOLO divides images into grid cells.",
                    correct: true,
                    explanation: "YOLO divides the input image into a grid, where each grid cell predicts bounding boxes and class probabilities."
                },
                {
                    question: "YOLO makes multiple passes on the same image.",
                    correct: false,
                    explanation: "YOLO processes the image only once in a single forward pass, which is why it's called 'You Only Look Once'."
                },
                {
                    question: "YOLO is faster than traditional detection methods.",
                    correct: true,
                    explanation: "YOLO is significantly faster than traditional region-based detection methods like R-CNN."
                },
                {
                    question: "YOLO provides both bounding boxes and class probabilities.",
                    correct: true,
                    explanation: "YOLO outputs both bounding box coordinates and class probabilities for detected objects."
                },
                {
                    question: "YOLO is not suitable for real-time detection.",
                    correct: false,
                    explanation: "YOLO is specifically designed for real-time object detection due to its speed and efficiency."
                },
                {
                    question: "YOLO looks at the entire image at once.",
                    correct: true,
                    explanation: "YOLO processes the entire image simultaneously rather than examining regions separately."
                },
                {
                    question: "YOLO is only used for text detection.",
                    correct: false,
                    explanation: "YOLO is a general-purpose object detection model that can detect various object types, not just text."
                }
            ]
        },
        {
            title: "R-CNN Family",
            file: "Computer_vision and RCNN.pptx",
            multipleChoice: [
                {
                    question: "What does RCNN stand for?",
                    options: ["Random CNN", "Region-based CNN", "Recurrent CNN", "Reduced CNN"],
                    correct: 1,
                    explanation: "RCNN stands for Region-based Convolutional Neural Network, which uses region proposals for object detection."
                },
                {
                    question: "RCNN improves CNNs for:",
                    options: ["Regression", "Object detection", "Image enhancement", "Text classification"],
                    correct: 1,
                    explanation: "RCNN was designed to improve CNNs specifically for object detection tasks by using region proposals."
                },
                {
                    question: "What is the first step in RCNN?",
                    options: ["Classification", "Region proposal", "Pooling", "Backpropagation"],
                    correct: 1,
                    explanation: "The first step in RCNN is generating region proposals that might contain objects of interest."
                },
                {
                    question: "Which is a drawback of RCNN?",
                    options: ["Too fast", "Too slow", "No bounding boxes", "Cannot classify"],
                    correct: 1,
                    explanation: "RCNN's main drawback is its slow speed due to processing each region proposal separately."
                },
                {
                    question: "Which of the following is an improvement over RCNN?",
                    options: ["Fast R-CNN", "Mask R-CNN", "Faster R-CNN", "All of the above"],
                    correct: 3,
                    explanation: "All three (Fast R-CNN, Mask R-CNN, and Faster R-CNN) are improvements over the original RCNN architecture."
                },
                {
                    question: "Mask R-CNN can additionally:",
                    options: ["Detect audio", "Segment objects", "Translate languages", "Generate text"],
                    correct: 1,
                    explanation: "Mask R-CNN extends object detection to instance segmentation, providing pixel-level masks for objects."
                },
                {
                    question: "Which model is commonly compared with YOLO?",
                    options: ["RCNN variants", "LSTMs", "GANs", "Transformers"],
                    correct: 0,
                    explanation: "RCNN variants are commonly compared with YOLO as they represent different approaches to object detection."
                }
            ],
            trueFalse: [
                {
                    question: "RCNN uses region proposals to detect objects.",
                    correct: true,
                    explanation: "RCNN generates region proposals and then processes each region through a CNN for object detection."
                },
                {
                    question: "RCNN is faster than YOLO.",
                    correct: false,
                    explanation: "RCNN is slower than YOLO because it processes region proposals sequentially, while YOLO processes the entire image at once."
                },
                {
                    question: "Faster R-CNN is an improved version of RCNN.",
                    correct: true,
                    explanation: "Faster R-CNN improves upon the original RCNN by integrating region proposal generation into the neural network."
                },
                {
                    question: "Mask R-CNN can perform segmentation.",
                    correct: true,
                    explanation: "Mask R-CNN can perform both object detection and instance segmentation, providing bounding boxes and pixel masks."
                },
                {
                    question: "RCNN directly processes the whole image at once.",
                    correct: false,
                    explanation: "RCNN processes region proposals individually rather than the entire image at once."
                },
                {
                    question: "RCNN models are widely used in object detection benchmarks.",
                    correct: true,
                    explanation: "RCNN and its variants are widely used in object detection benchmarks and competitions."
                },
                {
                    question: "RCNN was developed after YOLO.",
                    correct: false,
                    explanation: "RCNN was developed before YOLO. RCNN (2014) came first, followed by YOLO (2016)."
                }
            ]
        },
        {
            title: "ONNX Export",
            file: "export yolo to onnx.ipynb",
            multipleChoice: [
                {
                    question: "What does ONNX stand for?",
                    options: ["Open Neural Network Exchange", "Object Neural Net Exchange", "Open Node Network Extension", "Only Neural Network XML"],
                    correct: 0,
                    explanation: "ONNX stands for Open Neural Network Exchange, which is an open format for representing machine learning models."
                },
                {
                    question: "Why do we export YOLO to ONNX?",
                    options: ["To reduce model accuracy", "To use it across multiple platforms", "To train faster", "To increase dataset size"],
                    correct: 1,
                    explanation: "Exporting to ONNX allows YOLO models to be used across different frameworks and platforms for deployment."
                },
                {
                    question: "Which framework is YOLO originally trained in?",
                    options: ["PyTorch", "TensorFlow", "Caffe", "ONNX"],
                    correct: 0,
                    explanation: "YOLO models are typically trained in PyTorch, and ONNX export enables cross-platform compatibility."
                },
                {
                    question: "After exporting to ONNX, the model can be used in:",
                    options: ["C++", "TensorFlow", "Edge devices", "All of the above"],
                    correct: 3,
                    explanation: "ONNX models can be used in various environments including C++, TensorFlow, and edge devices."
                },
                {
                    question: "What is an important step after exporting a model?",
                    options: ["Delete it", "Test it for correctness", "Reduce its parameters manually", "Rename it"],
                    correct: 1,
                    explanation: "After exporting, it's crucial to test the ONNX model to ensure it produces the same results as the original model."
                },
                {
                    question: "Which type of task is YOLO mainly used for?",
                    options: ["Classification", "Object detection", "Clustering", "Regression"],
                    correct: 1,
                    explanation: "YOLO is primarily designed for object detection tasks, not classification or other tasks."
                },
                {
                    question: "Exporting to ONNX allows:",
                    options: ["Better dataset cleaning", "Model interoperability", "Faster data labeling", "New architectures"],
                    correct: 1,
                    explanation: "ONNX export enables model interoperability, allowing models to be used across different frameworks and platforms."
                }
            ],
            trueFalse: [
                {
                    question: "ONNX is a file format for deep learning models.",
                    correct: true,
                    explanation: "ONNX is an open file format designed to represent deep learning models for interoperability."
                },
                {
                    question: "YOLO models cannot be exported to ONNX.",
                    correct: false,
                    explanation: "YOLO models can be exported to ONNX format for cross-platform deployment."
                },
                {
                    question: "Exporting to ONNX makes models usable in multiple environments.",
                    correct: true,
                    explanation: "ONNX export enables models to be used across different frameworks, platforms, and programming languages."
                },
                {
                    question: "ONNX is supported only by PyTorch.",
                    correct: false,
                    explanation: "ONNX is supported by multiple frameworks including PyTorch, TensorFlow, Caffe, and others."
                },
                {
                    question: "After export, the model should be tested.",
                    correct: true,
                    explanation: "Testing the exported ONNX model is essential to ensure it maintains the same performance as the original model."
                },
                {
                    question: "ONNX helps in deployment.",
                    correct: true,
                    explanation: "ONNX facilitates model deployment across different platforms and environments."
                },
                {
                    question: "YOLO is mainly for image classification.",
                    correct: false,
                    explanation: "YOLO is designed for object detection, not image classification."
                }
            ]
        },
        {
            title: "YOLOv8 Fine-tuning",
            file: "yolov8_finetune_guide.ipynb",
            multipleChoice: [
                {
                    question: "What does fine-tuning a model mean?",
                    options: ["Training from scratch", "Adapting a pretrained model to new data", "Deleting old weights", "Exporting to ONNX"],
                    correct: 1,
                    explanation: "Fine-tuning means adapting a pre-trained model to new data or tasks while preserving learned knowledge."
                },
                {
                    question: "Which YOLO version is used in this file?",
                    options: ["YOLOv3", "YOLOv4", "YOLOv5", "YOLOv8"],
                    correct: 3,
                    explanation: "This file specifically covers fine-tuning of YOLOv8, the latest version of YOLO."
                },
                {
                    question: "Why is fine-tuning useful?",
                    options: ["Reduces training time", "Works better with small datasets", "Uses pretrained knowledge", "All of the above"],
                    correct: 3,
                    explanation: "Fine-tuning offers all these benefits: faster training, better performance on small datasets, and leveraging pretrained knowledge."
                },
                {
                    question: "What must be prepared before fine-tuning?",
                    options: ["Dataset with labels", "Pretrained weights", "Configuration of classes", "All of the above"],
                    correct: 3,
                    explanation: "All three components are essential: labeled dataset, pretrained weights, and proper class configuration."
                },
                {
                    question: "What is YOLO mainly used for?",
                    options: ["Clustering", "Object detection", "Data cleaning", "Image enhancement"],
                    correct: 1,
                    explanation: "YOLO is primarily designed for object detection tasks in images and videos."
                },
                {
                    question: "Which of the following is a key step in fine-tuning?",
                    options: ["Train model without labels", "Define number of classes", "Use random weights only", "Skip evaluation"],
                    correct: 1,
                    explanation: "Defining the correct number of classes is crucial for fine-tuning YOLO on custom datasets."
                },
                {
                    question: "After fine-tuning, the model can:",
                    options: ["Detect objects in new domains", "Forget old knowledge completely", "Work only on original dataset", "Not be saved"],
                    correct: 0,
                    explanation: "Fine-tuned models can detect objects in new domains while retaining the knowledge from pretraining."
                }
            ],
            trueFalse: [
                {
                    question: "Fine-tuning means training a model completely from scratch.",
                    correct: false,
                    explanation: "Fine-tuning starts with pretrained weights and adapts them to new data, not training from scratch."
                },
                {
                    question: "YOLOv8 can be fine-tuned on custom datasets.",
                    correct: true,
                    explanation: "YOLOv8 supports fine-tuning on custom datasets for domain-specific object detection."
                },
                {
                    question: "Preparing labeled data is necessary for fine-tuning.",
                    correct: true,
                    explanation: "Labeled data is essential for supervised fine-tuning of YOLO models."
                },
                {
                    question: "Fine-tuning saves time compared to full training.",
                    correct: true,
                    explanation: "Fine-tuning leverages pretrained knowledge, requiring less time than training from scratch."
                },
                {
                    question: "YOLOv8 is only for classification tasks.",
                    correct: false,
                    explanation: "YOLOv8 is designed for object detection, not just classification."
                },
                {
                    question: "After fine-tuning, the model can detect new classes.",
                    correct: true,
                    explanation: "Fine-tuned models can detect new classes that were not in the original pretrained model."
                },
                {
                    question: "Using pretrained weights helps achieve better accuracy.",
                    correct: true,
                    explanation: "Pretrained weights provide a good starting point and often lead to better final accuracy."
                }
            ]
        },
        {
            title: "Transfer Learning",
            file: "Transfer_learning.ipynb",
            multipleChoice: [
                {
                    question: "What is the main purpose of transfer learning?",
                    options: ["Train a model from scratch", "Reuse a pre-trained model on a new task", "Delete unused layers", "Reduce dataset size"],
                    correct: 1,
                    explanation: "Transfer learning reuses knowledge from pre-trained models to solve new, related tasks more efficiently."
                },
                {
                    question: "Which is an example of a pre-trained model used in transfer learning?",
                    options: ["Decision Tree", "ResNet", "Linear Regression", "KNN"],
                    correct: 1,
                    explanation: "ResNet is a popular pre-trained CNN architecture commonly used in transfer learning for computer vision tasks."
                },
                {
                    question: "What is the first step in transfer learning?",
                    options: ["Build layers manually", "Import a pre-trained model", "Normalize input data", "Increase learning rate"],
                    correct: 1,
                    explanation: "The first step is importing a pre-trained model that has learned useful features from a large dataset."
                },
                {
                    question: "What do we usually do with early layers in transfer learning?",
                    options: ["Train them heavily", "Freeze them to keep learned features", "Delete them", "Replace with random weights"],
                    correct: 1,
                    explanation: "Early layers are often frozen to preserve the learned low-level features (edges, textures) from the pre-trained model."
                }
            ],
            trueFalse: [
                {
                    question: "Transfer learning is useful when we have limited training data.",
                    correct: true,
                    explanation: "Transfer learning is particularly valuable when you have limited data, as it leverages knowledge from large pre-trained models."
                },
                {
                    question: "Fine-tuning is the same as transfer learning without any difference.",
                    correct: false,
                    explanation: "Fine-tuning is a specific technique within transfer learning, but transfer learning encompasses broader strategies."
                },
                {
                    question: "Transfer learning is commonly applied in both Computer Vision and NLP.",
                    correct: true,
                    explanation: "Transfer learning is widely used in both computer vision (using CNNs) and natural language processing (using transformers)."
                }
            ]
        }
    ]
};
