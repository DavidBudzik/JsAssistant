import { BookOpen, Zap, Layers, Code, Terminal } from 'lucide-react';

export const fullCurriculum = [
  {
    level: "The Foundation",
    subtitle: "Syntax & Variables",
    icon: "BookOpen", 
    color: "text-emerald-600 dark:text-emerald-300",
    bg: "bg-emerald-50 dark:bg-emerald-900/30",
    description: "Your journey begins here. Learn how to speak the language of the web.",
    lessons: [
      { 
        id: 'c1-l1', 
        title: "Hello World & Comments", 
        problemId: null, 
        content: "Every programmer starts here. JavaScript (JS) commands the browser. You can leave notes for yourself using 'comments' (//) which the computer ignores. The `console.log()` function is your best friend—it prints messages to the developer tools so you can see what's happening." 
      },
      { 
        id: 'c1-l2', 
        title: "Variables (Let vs Const)", 
        problemId: 'prob-vars', 
        content: "Variables are named containers for data. In modern JS, use `let` if the value will change later (like a score), and `const` if it should remain fixed (like a URL). Avoid the outdated `var` to prevent confusing bugs." 
      },
      { 
        id: 'c1-l3', 
        title: "Primitive Data Types", 
        problemId: null, 
        content: "JS has basic building blocks: Strings (text in quotes), Numbers (integers and decimals), and Booleans (true/false). There are also special types for empty values: `null` (intentionally empty) and `undefined` (not yet assigned)." 
      },
      { 
        id: 'c1-l4', 
        title: "Basic Operators & Math", 
        problemId: 'prob-math', 
        content: "You can do math with `+`, `-`, `*`, `/`. A special operator is Modulo `%`, which gives you the remainder of a division (useful for finding even/odd numbers). You can also combine strings using `+`." 
      },
      { 
        id: 'c1-l5', 
        title: "Template Literals", 
        problemId: 'prob-strings', 
        content: "Instead of adding strings with `+`, modern JS uses backticks (`) and `${}` to insert variables directly into text. This is called string interpolation and makes code much cleaner." 
      }
    ],
  },
  {
    level: "The Logic",
    subtitle: "Control Flow",
    icon: "Zap",
    color: "text-blue-600 dark:text-blue-300",
    bg: "bg-blue-50 dark:bg-blue-900/30",
    description: "Teach your code to think, make decisions, and repeat tasks.",
    lessons: [
      { 
        id: 'c2-l1', 
        title: "Booleans & Comparison", 
        problemId: null, 
        content: "Logic is binary: true or false. We compare values using `>` (greater), `<` (less), `>=` (greater/equal). Crucially, always use `===` (strict equality) instead of `==` to check if two things are identical in both value AND type." 
      },
      { 
        id: 'c2-l2', 
        title: "If, Else If, Else", 
        problemId: 'prob-ifelse', 
        content: "Conditional statements let code branch. `if (condition)` runs code if true. `else` runs if it's false. You can chain them: `if (rain) takeUmbrella() else if (sunny) wearHat() else stayInside()`." 
      },
      { 
        id: 'c2-l3', 
        title: "Logical Operators (&&, ||)", 
        problemId: null, 
        content: "Combine logic! `&&` (AND) requires BOTH sides to be true. `||` (OR) requires only ONE side to be true. `!` (NOT) flips true to false." 
      },
      { 
        id: 'c2-l4', 
        title: "The Ternary Operator", 
        problemId: 'prob-ternary', 
        content: "A shortcut for simple if/else statements. Syntax: `condition ? valueIfTrue : valueIfFalse`. It's perfect for assigning variables based on a quick check." 
      },
      { 
        id: 'c2-l5', 
        title: "Loops (For & While)", 
        problemId: 'prob-loops', 
        content: "Don't repeat yourself manually. Use a `for` loop when you know how many times to repeat (e.g., count to 10). Use a `while` loop when you want to repeat UNTIL a condition changes." 
      }
    ],
  },
  {
    level: "The Structure",
    subtitle: "Data Objects",
    icon: "Layers",
    color: "text-indigo-600 dark:text-indigo-300",
    bg: "bg-indigo-50 dark:bg-indigo-900/30",
    description: "Organize complex data using Arrays and Objects. This is how real apps store information.",
    lessons: [
      { 
        id: 'c3-l1', 
        title: "Arrays: Lists of Data", 
        problemId: 'prob-array-basic', 
        content: "An Array `[]` is an ordered list. You access items by their index, starting at 0. `const fruits = ['apple', 'banana']`. `fruits[0]` is 'apple'. You can mix data types inside an array." 
      },
      { 
        id: 'c3-l2', 
        title: "Array Methods (Push, Pop)", 
        problemId: null, 
        content: "Arrays are dynamic. `.push()` adds to the end, `.pop()` removes from the end. `.shift()` removes from the start, `.unshift()` adds to the start. `.length` tells you how many items are inside." 
      },
      { 
        id: 'c3-l3', 
        title: "Objects: Key-Value Pairs", 
        problemId: 'prob-objects', 
        content: "Objects `{}` describe a specific thing using properties. `const car = { color: 'red', speed: 100 }`. Access data using dot notation (`car.color`) or bracket notation (`car['speed']`)." 
      },
      { 
        id: 'c3-l4', 
        title: "Higher Order: .map()", 
        problemId: 'prob-map', 
        content: "The most used array method in React! `.map()` loops over an array, changes every item using a function you provide, and returns a NEW array. It transforms data without destroying the original." 
      },
      { 
        id: 'c3-l5', 
        title: "Higher Order: .filter()", 
        problemId: 'prob-filter', 
        content: "`.filter()` loops through an array and creates a NEW array containing only the items that pass a test (return true). Great for search bars or removing items." 
      }
    ],
  },
  {
    level: "The Engine",
    subtitle: "Functions",
    icon: "Code",
    color: "text-purple-600 dark:text-purple-300",
    bg: "bg-purple-50 dark:bg-purple-900/30",
    description: "Reusable blocks of code. Learn Scope, Arrow syntax, and Closures.",
    lessons: [
      { 
        id: 'c4-l1', 
        title: "Function Basics", 
        problemId: 'prob-func-basic', 
        content: "Define a function once, call it many times. Functions can take inputs (parameters) and give back a result (return). If you don't `return` something, the result is `undefined`." 
      },
      { 
        id: 'c4-l2', 
        title: "Arrow Functions (ES6)", 
        problemId: null, 
        content: "A modern, shorter syntax. Instead of `function add(a,b) { return a+b }`, we write `const add = (a,b) => a + b`. They are essential for writing clean modern code, especially in array methods." 
      },
      { 
        id: 'c4-l3', 
        title: "Scope (Global vs Local)", 
        problemId: null, 
        content: "Variables defined inside a function are 'Local'—they die when the function finishes. Variables outside are 'Global'. Block scope (inside `{}`) applies to `let` and `const`, keeping your data safe." 
      },
      { 
        id: 'c4-l4', 
        title: "Closures", 
        problemId: 'prob-closures', 
        content: "A 'Pro' concept. A closure is when a function 'remembers' the variables from outside it, even after that outer function has finished running. This is used for privacy and creating function factories." 
      }
    ],
  },
  {
    level: "The Web",
    subtitle: "DOM & Events",
    icon: "Terminal",
    color: "text-orange-500 dark:text-orange-300",
    bg: "bg-orange-50 dark:bg-orange-900/30",
    description: "Make webpages interactive. Manipulate HTML and CSS with JavaScript.",
    lessons: [
      { 
        id: 'c5-l1', 
        title: "Selecting Elements", 
        problemId: null, 
        content: "To change HTML, you first need to grab it. Use `document.getElementById('id')` or the more powerful `document.querySelector('.class')` to find elements." 
      },
      { 
        id: 'c5-l2', 
        title: "Manipulating Content", 
        problemId: null, 
        content: "Once selected, change properties. `element.textContent` changes text. `element.style.color` changes CSS. `element.classList.add('active')` adds CSS classes." 
      },
      { 
        id: 'c5-l3', 
        title: "Event Listeners", 
        problemId: null, 
        content: "Interactive apps wait for user actions. `element.addEventListener('click', function)` runs code when the user clicks. You can listen for key presses, scrolling, mouse movement, and more." 
      }
    ],
  },
  {
    level: "The Future",
    subtitle: "Async & Advanced",
    icon: "Zap",
    color: "text-rose-600 dark:text-rose-300",
    bg: "bg-rose-50 dark:bg-rose-900/30",
    description: "Asynchronous operations, fetching data from APIs, and Object Oriented Programming.",
    lessons: [
      { 
        id: 'c6-l1', 
        title: "Destructuring & Spread", 
        problemId: 'prob-destructure', 
        content: "ES6 magic. Destructuring lets you unpack values from arrays or objects into distinct variables: `const { name } = user`. Spread `...` lets you expand an array/object into another. Great for copying data." 
      },
      { 
        id: 'c6-l2', 
        title: "Async/Await & Fetch", 
        problemId: null, 
        content: "JS is single-threaded, but it can wait for long tasks (like getting data from a server) without freezing. `fetch()` gets data. `await` pauses the function until the data arrives. Always put this inside an `async` function." 
      },
      { 
        id: 'c6-l3', 
        title: "Classes (OOP)", 
        problemId: 'prob-classes', 
        content: "Classes are blueprints for creating objects. They encapuslate data and behavior. `class Dog { bark() {} }`. Use the `new` keyword to create an instance: `const myDog = new Dog()`." 
      }
    ],
  }
];

export const fullProblems = [
  {
    id: 'prob-vars',
    title: 'Challenge: Variable Swap',
    instruction: 'Swap the values of `a` and `b`.',
    hints: ["You cannot just assign a=b.", "Create a temporary variable.", "Set temp = a, then a = b, then b = temp."],
    testCode: '[a, b]',
    expectedOutput: '[20,10]',
    initialCode: 'let a = 10;\nlet b = 20;\n\n// Your code here\n',
  },
  {
    id: 'prob-math',
    title: 'Challenge: Is it Even?',
    instruction: 'Check if `number` is even using %. Set `isEven` to true or false.',
    hints: ["Use modulo operator %.", "Even numbers divided by 2 have 0 remainder.", "number % 2 === 0"],
    testCode: 'isEven',
    expectedOutput: 'true',
    initialCode: 'const number = 44;\nlet isEven;\n\n// isEven = ...\n',
  },
  {
    id: 'prob-strings',
    title: 'Challenge: Greeting',
    instruction: 'Use template literals to create "Hello, Alex!".',
    hints: ["Use backticks `", "Insert variables with ${name}", "`Hello, ${name}!`"],
    testCode: 'greeting',
    expectedOutput: 'Hello, Alex!',
    initialCode: 'const name = "Alex";\nlet greeting;\n\n// greeting = ...',
  },
  {
    id: 'prob-ifelse',
    title: 'Challenge: The Bouncer',
    instruction: 'If `age` >= 18 set `canEnter` to "Allowed", else "Denied".',
    hints: ["if (age >= 18) { ... }", "Inside if: canEnter = 'Allowed'", "Use else for 'Denied'"],
    testCode: 'canEnter',
    expectedOutput: 'Denied',
    initialCode: 'const age = 16;\nlet canEnter;\n\n',
  },
  {
    id: 'prob-ternary',
    title: 'Challenge: Ternary Check',
    instruction: 'If `score` > 50 set `status` to "Pass", else "Fail".',
    hints: ["condition ? trueVal : falseVal", "score > 50", "Assign to status"],
    testCode: 'status',
    expectedOutput: 'Pass',
    initialCode: 'const score = 75;\nlet status;\n\n// status = ...',
  },
  {
    id: 'prob-loops',
    title: 'Challenge: Factorial',
    instruction: 'Calculate 5! (120) using a loop. Store in `total`.',
    hints: ["Multiply total by i in each loop", "Loop from 1 to n", "total = total * i"],
    testCode: 'total',
    expectedOutput: '120',
    initialCode: 'let n = 5;\nlet total = 1;\n\n',
  },
  {
    id: 'prob-array-basic',
    title: 'Challenge: Access',
    instruction: 'Set `thirdColor` to the 3rd item in `colors`.',
    hints: ["Arrays start at index 0", "3rd item is index 2", "colors[2]"],
    testCode: 'thirdColor',
    expectedOutput: 'blue',
    initialCode: 'const colors = ["red", "green", "blue", "yellow"];\nlet thirdColor;\n',
  },
  {
    id: 'prob-objects',
    title: 'Challenge: Update',
    instruction: 'Fix `user.name` to "Gregory" and add `user.isAdmin = true`.',
    hints: ["user.name = 'Gregory'", "user.isAdmin = true", "Use dot notation"],
    testCode: 'JSON.stringify(user)',
    expectedOutput: '{"name":"Gregory","id":1,"isAdmin":true}',
    initialCode: 'const user = {\n  name: "Greggery",\n  id: 1\n};\n',
  },
  {
    id: 'prob-map',
    title: 'Challenge: Map',
    instruction: 'Map `nums` to a new array `squares` (value * value).',
    hints: ["nums.map(n => ...)", "Return n * n", "Assign to squares"],
    testCode: 'JSON.stringify(squares)',
    expectedOutput: '[1,4,9,16]',
    initialCode: 'const nums = [1, 2, 3, 4];\nlet squares;\n',
  },
  {
    id: 'prob-filter',
    title: 'Challenge: Filter Negatives',
    instruction: 'Use `.filter()` to create a new array `positives` that keeps only numbers greater than or equal to 0.',
    hints: ["values.filter(n => ...)", "Check if n >= 0", "Assign to positives"],
    testCode: 'JSON.stringify(positives)',
    expectedOutput: '[10,5,0,3]',
    initialCode: 'const values = [10, -5, 5, 0, -2, 3];\nlet positives;\n',
  },
  {
    id: 'prob-func-basic',
    title: 'Challenge: Converter',
    instruction: 'Write a function `toSeconds(minutes)` that takes minutes and returns the equivalent seconds.',
    hints: ["Multiply minutes by 60", "Use return keyword", "return minutes * 60"],
    testCode: 'toSeconds(10)',
    expectedOutput: '600',
    initialCode: 'function toSeconds(minutes) {\n  // Return the result here\n}',
  },
  {
    id: 'prob-closures',
    title: 'Challenge: Simple Counter',
    instruction: 'Complete the `createCounter` function. It should return a function that increments `count` by 1 every time it is called and returns the new value.',
    hints: ["Return a function", "Inside: count++", "Return count"],
    testCode: '(() => { const c = createCounter(); c(); return c(); })()',
    expectedOutput: '2',
    initialCode: 'function createCounter() {\n  let count = 0;\n  return function() {\n    // Increment count and return it\n  };\n}',
  },
  {
    id: 'prob-destructure',
    title: 'Challenge: Destructuring',
    instruction: 'Use object destructuring to extract `city` and `zip` from the `address` object into their own variables.',
    hints: ["const { city, zip } = address", "Use curly braces {}", "Variable names match keys"],
    testCode: 'city + " " + zip',
    expectedOutput: 'Paris 75000',
    initialCode: 'const address = {\n  street: "Rue de Rivoli",\n  city: "Paris",\n  zip: "75000"\n};\n\n// const { ... } = address;\nlet city, zip; // Remove this line when you use destructuring',
  },
  {
    id: 'prob-classes',
    title: 'Challenge: RPG Character',
    instruction: 'Create a class `Character` with a constructor that takes `name`. Add a method `greet()` that returns "I am [name]".',
    hints: ["Add greet() { ... }", "Use this.name", "return `I am ${this.name}`"],
    testCode: 'new Character("Link").greet()',
    expectedOutput: 'I am Link',
    initialCode: 'class Character {\n  // Add constructor\n\n  // Add greet method\n}',
  }
];

export const iconMap = {
  BookOpen,
  Zap,
  Layers,
  Code,
  Terminal
};

export const getLessonList = () => {
  return fullCurriculum.flatMap(course => course.lessons);
};

export const mockCode = (id) => {
    switch(id) {
        case 'c1-l1': return `console.log("Hello World!");`;
        case 'c1-l2': return `let score = 100;\nscore = 105; // OK\nconst PI = 3.14;`;
        case 'c1-l3': return `let name = "Dev";\nlet active = true;`;
        case 'c1-l4': return `let sum = 10 + 5;\nlet mod = 10 % 3;`;
        case 'c1-l5': return `let item = "Apple";\nconsole.log(\`One \${item}\`);`;
        case 'c2-l1': return `console.log(5 === 5); // true`;
        case 'c2-l2': return `if (score > 50) {\n  console.log("Pass");\n}`;
        case 'c2-l3': return `if (loggedIn && hasAccess) {\n  showDashboard();\n}`;
        case 'c2-l4': return `let type = age >= 18 ? "Adult" : "Child";`;
        case 'c2-l5': return `for (let i=0; i<5; i++) {\n  console.log(i);\n}`;
        case 'c3-l1': return `const data = [10, 20, 30];`;
        case 'c3-l2': return `const list = [];\nlist.push("A");`;
        case 'c3-l3': return `const person = { name: "Jo" };`;
        case 'c3-l4': return `const d = [1,2].map(n => n*2);`;
        case 'c3-l5': return `const evens = [1,2,3].filter(n => n%2===0);`;
        case 'c4-l1': return `function add(a,b) { return a+b; }`;
        case 'c4-l2': return `const add = (a,b) => a+b;`;
        case 'c4-l3': return `let global = 1;\nfunction f() { let local = 2; }`;
        case 'c4-l4': return `function outer() {\n  let x = 10;\n  return () => x;\n}`;
        case 'c5-l1': return `const el = document.querySelector(".box");`;
        case 'c5-l2': return `el.textContent = "Updated";`;
        case 'c5-l3': return `btn.addEventListener("click", () => {});`;
        case 'c6-l1': return `const {id} = user;`;
        case 'c6-l2': return `async function getData() {\n  const d = await fetch(url);\n}`;
        case 'c6-l3': return `class Dog {\n  bark() { console.log("Woof"); }\n}`;
        default: return `// Example code`;
    }
}
