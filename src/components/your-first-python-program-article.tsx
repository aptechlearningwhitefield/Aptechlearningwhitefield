import { Link } from "react-router";
import { yourFirstPythonProgramFaqs } from "../lib/your-first-python-program-faqs";

const BLOG_UTM = "?utm_source=website&utm_medium=blog&utm_campaign=organic";
const CAMPAIGN_URL = `https://course.aptechwhitefield.com/zero-to-hero/${BLOG_UTM}`;

const internalLinks: Record<string, string> = {
  "python course in whitefield": `/blogs/python-for-beginners-whitefield${BLOG_UTM}`,
  "python training in bangalore": `/blogs/python-for-beginners-whitefield${BLOG_UTM}`,
  "aptech certified python developer": `/courses/python${BLOG_UTM}`,
  "python course fees in bangalore": `/courses${BLOG_UTM}`,
};

const linkedPhrases = new RegExp(
  `\\b(${Object.keys(internalLinks)
    .sort((a, b) => b.length - a.length)
    .join("|")})\\b`,
  "gi",
);

function renderLinkedText(text: string) {
  return text.split(linkedPhrases).map((part, index) => {
    const destination = internalLinks[part.toLowerCase()];
    return destination ? (
      <Link
        key={`${part}-${index}`}
        to={destination}
        className="font-semibold text-blue-700 underline"
      >
        {part}
      </Link>
    ) : (
      part
    );
  });
}

type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2" | "h3"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "code"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | {
      type: "image";
      src: string;
      alt: string;
      title: string;
      caption: string;
      linkText?: string;
      height?: number;
    }
  | { type: "cta"; heading: string; text: string };

const imageDirectory =
  "/assets/blog-images/your-first-python-program_pic/";

const articleContent: ArticleBlock[] = [
  { type: "h2", text: "Introduction" },
  {
    type: "image",
    src: `${imageDirectory}python-programming-for-beginners-first-coding.png`,
    alt: "Beginner learning Python programming on a computer in a technology classroom.",
    title: "Start Learning Python from Zero",
    caption:
      "Every programmer starts by understanding the basics and writing the first line of code.",
    linkText: "Explore Python and AI learning.",
    height: 630,
  },
  {
    type: "p",
    text: "Have you ever wondered how websites work, how mobile applications process information or how computers perform repetitive tasks automatically?",
  },
  {
    type: "p",
    text: "Behind many of these technologies are programming languages that help developers communicate instructions to computers.",
  },
  {
    type: "p",
    text: "One language that has become popular among beginners and experienced developers is Python.",
  },
  {
    type: "p",
    text: "Python is used in application development, automation, Data Science and Artificial Intelligence. Its relatively readable syntax makes it an approachable language for people who are starting their programming journey.",
  },
  {
    type: "p",
    text: "However, learning to code can feel confusing when you do not know where to begin.",
  },
  {
    type: "p",
    text: "Should you learn programming logic first? Do you need a computer science degree? What should your first programme look like?",
  },
  {
    type: "p",
    text: "If you are considering a python course in whitefield, understanding these fundamentals can help you make a more informed learning decision.",
  },
  {
    type: "p",
    text: "At Aptech Learning Whitefield, the Zero to Hero initiative focuses on helping beginners explore technology through AI, Data and Python. This guide explains how to begin Python programming, practise simple coding exercises and gradually understand how Python connects with modern technologies.",
  },
  {
    type: "h2",
    text: "How Can a Beginner Start Learning Python?",
  },
  {
    type: "p",
    text: "A beginner can start learning Python by understanding programming logic, variables, data types, conditions, loops and functions. Practising small programmes such as calculators and number games helps develop coding confidence. Once the fundamentals are clear, learners can explore databases, automation, Data Science and AI applications.",
  },
  { type: "h2", text: "1. What Is Python Programming?" },
  {
    type: "p",
    text: "Python is a general-purpose programming language used to develop software applications, automate tasks, analyse information and build technology solutions.",
  },
  {
    type: "p",
    text: "It allows developers to write instructions that computers can execute.",
  },
  {
    type: "p",
    text: "For example, imagine you want a computer to calculate the total price of three products. Instead of calculating everything manually, you can write a Python programme that performs the addition and displays the result.",
  },
  { type: "p", text: "Python is commonly used in:" },
  {
    type: "ul",
    items: [
      "Web and application development.",
      "Data analysis.",
      "Artificial Intelligence.",
      "Machine Learning.",
      "Task automation.",
      "Scientific computing.",
      "Database-related applications.",
    ],
  },
  {
    type: "p",
    text: "One reason beginners explore Python is its comparatively readable syntax. A person learning programming for the first time can focus on understanding the logic behind instructions rather than immediately dealing with complicated syntax.",
  },
  { type: "h2", text: "2. Why Is Python a Good Starting Point for Beginners?" },
  {
    type: "p",
    text: "Python offers several characteristics that make it useful for introductory programming education.",
  },
  { type: "h3", text: "2.1 Readable Syntax" },
  {
    type: "p",
    text: "Python code is generally concise and easy to read compared with many programming languages.",
  },
  { type: "p", text: "For example:" },
  { type: "code", text: 'print("Hello, World!")' },
  {
    type: "p",
    text: "This simple instruction displays a message on the screen. It introduces an important programming concept: giving instructions to a computer.",
  },
  { type: "h3", text: "2.2 Multiple Applications" },
  {
    type: "p",
    text: "Python is not restricted to one industry or type of software. It can be used in different technology areas, including Data Science, AI, automation and application development.",
  },
  { type: "h3", text: "2.3 A Progressive Learning Path" },
  {
    type: "p",
    text: "Beginners can start with basic instructions and gradually explore advanced programming concepts. They do not need to understand everything on the first day.",
  },
  { type: "h3", text: "2.4 Practical Learning Opportunities" },
  {
    type: "p",
    text: "Python allows learners to practise through small projects. Examples include:",
  },
  {
    type: "ul",
    items: [
      "Simple calculators.",
      "Number guessing games.",
      "Expense trackers.",
      "Basic data-processing programmes.",
      "File management scripts.",
    ],
  },
  {
    type: "p",
    text: "These projects help convert theoretical knowledge into practical understanding.",
  },
  { type: "h2", text: "3. What Should You Learn First in Python?" },
  {
    type: "p",
    text: "Before developing applications, beginners should understand a few important programming concepts.",
  },
  { type: "h3", text: "3.1 Variables" },
  { type: "p", text: "Variables are used to store information." },
  { type: "p", text: "Example:" },
  {
    type: "code",
    text: 'name = "Arun"\nage = 21\n\nprint(name)\nprint(age)',
  },
  {
    type: "p",
    text: "Here, the programme stores a person's name and age and displays the values.",
  },
  { type: "h3", text: "3.2 Data Types" },
  { type: "p", text: "Python supports different types of data." },
  { type: "p", text: "Common examples include:" },
  {
    type: "table",
    headers: ["Data Type", "Example", "Purpose"],
    rows: [
      ["String", '"Hello"', "Text"],
      ["Integer", "25", "Whole numbers"],
      ["Float", "12.5", "Decimal numbers"],
      ["Boolean", "True", "Logical values"],
      ["List", "", "Collection of values"],
    ],
  },
  {
    type: "p",
    text: "Understanding data types helps learners organise information correctly.",
  },
  { type: "h3", text: "3.3 Conditional Statements" },
  {
    type: "p",
    text: "Conditional statements allow a programme to make decisions.",
  },
  { type: "p", text: "Example:" },
  {
    type: "code",
    text: 'marks = 75\n\nif marks >= 40:\n    print("Pass")\nelse:\n    print("Try again")',
  },
  {
    type: "p",
    text: "The programme checks a condition and displays the appropriate result.",
  },
  { type: "h3", text: "3.4 Loops" },
  { type: "p", text: "Loops help repeat instructions." },
  { type: "p", text: "For example:" },
  {
    type: "code",
    text: "for number in range(1, 6):\n    print(number)",
  },
  {
    type: "p",
    text: "This programme displays numbers from 1 to 5.",
  },
  { type: "h3", text: "3.5 Functions" },
  {
    type: "p",
    text: "Functions allow developers to organise reusable blocks of code.",
  },
  { type: "p", text: "Example:" },
  {
    type: "code",
    text: 'def greet():\n    print("Welcome to Python")\n\ngreet()',
  },
  {
    type: "p",
    text: "Functions help make programmes more organised and manageable.",
  },
  { type: "h2", text: "4. Your First Python Programme: A Simple Example" },
  {
    type: "p",
    text: "The best way to understand programming is to start writing code.",
  },
  { type: "p", text: "Let's consider a simple example." },
  {
    type: "p",
    text: "Imagine you want to create a programme that adds two numbers.",
  },
  {
    type: "code",
    text: 'number1 = 10\nnumber2 = 20\n\ntotal = number1 + number2\n\nprint("Total:", total)',
  },
  { type: "p", text: "Output:" },
  { type: "code", text: "Total: 30" },
  { type: "p", text: "What happens here?" },
  {
    type: "ol",
    items: [
      "The programme stores the first number.",
      "It stores the second number.",
      "It adds the two values.",
      "It displays the result.",
    ],
  },
  {
    type: "p",
    text: "This simple exercise introduces variables, arithmetic operations and output instructions.",
  },
  {
    type: "p",
    text: "After understanding this example, you can experiment with different numbers and modify the programme. The objective is to understand why each instruction is used.",
  },
  {
    type: "h2",
    text: "5. Five Beginner-Friendly Python Projects to Practise",
  },
  {
    type: "p",
    text: "Once you understand basic programming concepts, start working on small exercises.",
  },
  { type: "h3", text: "Project 1: Simple Calculator" },
  {
    type: "p",
    text: "Create a programme that performs addition, subtraction, multiplication and division.",
  },
  { type: "p", text: "Skills involved:" },
  {
    type: "p",
    text: "Variables, operators and conditional statements.",
  },
  { type: "h3", text: "Project 2: Number Guessing Game" },
  {
    type: "p",
    text: "Create a game in which the user tries to guess a selected number.",
  },
  { type: "p", text: "Skills involved:" },
  { type: "p", text: "Loops, conditions and user input." },
  { type: "h3", text: "Project 3: Student Marks Calculator" },
  {
    type: "p",
    text: "Develop a programme that calculates total marks and average scores.",
  },
  { type: "p", text: "Skills involved:" },
  { type: "p", text: "Variables, arithmetic operations and conditions." },
  { type: "h3", text: "Project 4: Personal Expense Calculator" },
  {
    type: "p",
    text: "Create a simple programme that accepts expenses and calculates the total amount.",
  },
  { type: "p", text: "Skills involved:" },
  { type: "p", text: "Lists, loops and calculations." },
  { type: "h3", text: "Project 5: Basic To-Do List" },
  {
    type: "p",
    text: "Create a simple application that stores and displays tasks.",
  },
  { type: "p", text: "Skills involved:" },
  { type: "p", text: "Lists, functions and user interaction." },
  {
    type: "p",
    text: "These are introductory exercises. They can be expanded as programming knowledge improves.",
  },
  {
    type: "image",
    src: `${imageDirectory}python-beginner-projects-calculator-games.png`,
    alt: "Beginner Python project examples including calculator, number game, expense tracker and task list.",
    title: "Five Python Projects for Beginners",
    caption:
      "Small coding projects help beginners practise programming concepts.",
    linkText: "Python beginner learning journey.",
  },
  {
    type: "h2",
    text: "6. How Python Connects with Data Science and AI",
  },
  {
    type: "p",
    text: "Python is not just a language for writing simple programmes. It also plays an important role in modern technology fields.",
  },
  { type: "h3", text: "6.1 Python and Data Science" },
  {
    type: "p",
    text: "Data Science involves collecting, processing and analysing information. Python is commonly used for these activities.",
  },
  {
    type: "p",
    text: "For example, a business may have thousands of sales records. Python can help process this information, calculate totals and support data analysis.",
  },
  { type: "p", text: "As learners progress, they can explore libraries such as:" },
  {
    type: "ul",
    items: ["Pandas.", "NumPy.", "Matplotlib."],
  },
  {
    type: "p",
    text: "These tools support different aspects of data processing, numerical operations and visualisation.",
  },
  { type: "h3", text: "6.2 Python and Artificial Intelligence" },
  {
    type: "p",
    text: "Python is also widely used in AI development. Developers use Python-based tools and libraries to work with Machine Learning models, process data and develop intelligent applications.",
  },
  { type: "h3", text: "6.3 Python and Machine Learning" },
  {
    type: "p",
    text: "Machine Learning involves systems that learn patterns from data. Python provides tools that support model development and experimentation.",
  },
  {
    type: "p",
    text: "Learners should understand basic programming and data concepts before progressing towards advanced Machine Learning topics.",
  },
  {
    type: "p",
    text: "This is why Python can form an important foundation for people exploring the AI, Data and Python learning pathway promoted through Aptech Whitefield's Zero to Hero campaign.",
  },
  {
    type: "image",
    src: `${imageDirectory}python-beginner-to-advanced-learning-roadmap.png`,
    alt: "Python learning roadmap from programming basics to Data Science and AI applications.",
    title: "Python Learning Progression",
    caption:
      "Build programming fundamentals before exploring advanced Python applications.",
  },
  { type: "h2", text: "7. How to Choose a Python Training Programme" },
  {
    type: "p",
    text: "Learning independently through online tutorials can help beginners understand introductory concepts. However, some learners prefer structured instruction, guided practice and classroom support.",
  },
  {
    type: "p",
    text: "If you are comparing python training in bangalore, consider the following factors.",
  },
  { type: "h3", text: "7.1 Course Curriculum" },
  { type: "p", text: "Check whether the programme covers:" },
  {
    type: "ul",
    items: [
      "Python fundamentals.",
      "Variables and data types.",
      "Conditional statements.",
      "Loops and functions.",
      "Object-oriented programming.",
      "Practical coding exercises.",
      "Relevant application areas.",
    ],
  },
  { type: "p", text: "The exact syllabus should be confirmed with the training centre." },
  { type: "h3", text: "7.2 Practical Assignments" },
  {
    type: "p",
    text: "Ask whether learners get opportunities to write programmes, solve exercises and complete projects.",
  },
  { type: "h3", text: "7.3 Trainer Support" },
  {
    type: "p",
    text: "Understand how instructors explain concepts and help students resolve programming difficulties.",
  },
  { type: "h3", text: "7.4 Course Duration" },
  {
    type: "p",
    text: "Check the total learning duration, batch timings and time required for independent practice.",
  },
  { type: "h3", text: "7.5 Certification" },
  {
    type: "p",
    text: "Ask what certification is provided, who issues it and what assessments are required.",
  },
  {
    type: "image",
    src: `${imageDirectory}python-training-beginners-guided-coding-practice.png`,
    alt: "Instructor helping a beginner practise Python programming in a computer classroom.",
    title: "Guided Python Programming Practice",
    caption:
      "Structured guidance and hands-on exercises help learners understand programming concepts.",
    linkText: "Aptech Whitefield Zero to Hero programme.",
  },
  { type: "h2", text: "8. What Should You Know About Python Course Fees?" },
  {
    type: "p",
    text: "Course fees can differ depending on the curriculum, duration, training format and programme structure.",
  },
  {
    type: "p",
    text: "People searching for python course fees in bangalore should compare the complete programme rather than considering only the advertised fee.",
  },
  { type: "p", text: "Before enrolling, ask:" },
  {
    type: "ol",
    items: [
      "What topics are covered?",
      "How long is the programme?",
      "Are practical assignments included?",
      "Are learning materials provided?",
      "What certification is awarded?",
      "Are there additional charges?",
      "What payment options are available?",
    ],
  },
  {
    type: "p",
    text: "The latest fee details should be obtained directly from the institute. Do not assume that every Python programme offers the same syllabus or learning support.",
  },
  { type: "h2", text: "9. Who Can Learn Python?" },
  {
    type: "p",
    text: "Python is suitable for learners from different educational and professional backgrounds.",
  },
  { type: "h3", text: "Students" },
  {
    type: "p",
    text: "Students can explore programming to understand how software applications are developed.",
  },
  { type: "h3", text: "Commerce Graduates" },
  {
    type: "p",
    text: "Commerce graduates can use Python as a foundation for exploring data processing, analytics and automation.",
  },
  { type: "h3", text: "Non-IT Graduates" },
  {
    type: "p",
    text: "Learners without a computer science background can begin with programming fundamentals.",
  },
  { type: "h3", text: "Working Professionals" },
  {
    type: "p",
    text: "Professionals can explore Python to understand automation, data handling and technology applications relevant to their work.",
  },
  { type: "h3", text: "Complete Beginners" },
  {
    type: "p",
    text: "People who have never programmed can start with basic computer knowledge and introductory coding concepts.",
  },
  {
    type: "p",
    text: "The important factors are interest, practice and choosing a suitable learning level.",
  },
  { type: "h2", text: "10. How to Become a Better Python Programmer" },
  {
    type: "p",
    text: "Understanding the basics is only the beginning. Consistent practice is essential for developing programming skills.",
  },
  { type: "p", text: "Follow these steps:" },
  {
    type: "ol",
    items: [
      "Step 1: Practise every day. Spend time writing small programmes instead of only reading explanations.",
      "Step 2: Understand errors. When your code does not work, examine the error message and identify the cause.",
      "Step 3: Rewrite examples. Try modifying existing examples to understand how different instructions affect the output.",
      "Step 4: Build small projects. Start with simple applications and gradually increase complexity.",
      "Step 5: Explore new concepts. Once the fundamentals are clear, study functions, object-oriented programming and databases.",
      "Step 6: Maintain a project portfolio. Save your completed exercises and projects so you can demonstrate your learning progress.",
    ],
  },
  {
    type: "h2",
    text: "11. Explore Python Learning at Aptech Whitefield",
  },
  {
    type: "p",
    text: "Starting Python from zero becomes easier when you have a clear learning direction.",
  },
  {
    type: "p",
    text: "Aptech Learning Whitefield's Zero to Hero initiative focuses on three technology areas:",
  },
  {
    type: "ul",
    items: ["Artificial Intelligence.", "Data.", "Python."],
  },
  {
    type: "p",
    text: "The campaign provides several ways for beginners to explore technology learning.",
  },
  { type: "h3", text: "Free Webinar" },
  {
    type: "p",
    text: "Explore introductory technology concepts through the available webinar.",
  },
  { type: "h3", text: "Two-Minute Self-Test" },
  {
    type: "p",
    text: "Identify your starting level through the beginner assessment.",
  },
  { type: "h3", text: "Free Seven-Day WhatsApp Challenge" },
  {
    type: "p",
    text: "Take part in a beginner-focused activity with one small task each day.",
  },
  { type: "h3", text: "Demo Day" },
  {
    type: "p",
    text: "Explore a class at the Whitefield centre. Demo Day dates are confirmed through WhatsApp.",
  },
  { type: "h3", text: "Free Beginner Resources" },
  {
    type: "p",
    text: "Access the campaign's listed learning resources, including a roadmap, prompts, projects and résumé template.",
  },
  { type: "h3", text: "Career Counselling" },
  {
    type: "p",
    text: "Request a callback to discuss learning interests and suitable next steps.",
  },
  {
    type: "image",
    src: `${imageDirectory}aptech-whitefield-zero-to-hero-python-learning.png`,
    alt: "Indian beginners exploring Python and technology learning in a Whitefield classroom.",
    title: "Begin Your Python Learning Journey",
    caption:
      "Start with the basics and explore where Python can take your technology learning.",
    linkText: "Aptech Whitefield Zero to Hero.",
  },
  {
    type: "p",
    text: "For learners researching an aptech certified python developer programme, it is important to confirm the exact certification name, eligibility, syllabus and issuing authority with Aptech before enrolling. The campaign page itself focuses on AI, Data and Python learning rather than specifying a particular Python certification.",
  },
  {
    type: "h2",
    text: "12. Common Mistakes Python Beginners Should Avoid",
  },
  { type: "h3", text: "Learning Too Many Concepts at Once" },
  {
    type: "p",
    text: "Do not try to understand advanced programming, AI and databases simultaneously. Start with the basics.",
  },
  { type: "h3", text: "Copying Code Without Understanding It" },
  {
    type: "p",
    text: "Writing code is not enough. Understand what each instruction does.",
  },
  { type: "h3", text: "Avoiding Practice" },
  {
    type: "p",
    text: "Programming is a practical skill. Regular exercises are important.",
  },
  { type: "h3", text: "Giving Up After Errors" },
  {
    type: "p",
    text: "Errors are part of programming. Learn to identify and correct them.",
  },
  { type: "h3", text: "Ignoring Projects" },
  {
    type: "p",
    text: "Small projects help demonstrate whether you understand the concepts you have learned.",
  },
  { type: "h2", text: "Conclusion" },
  {
    type: "p",
    text: "Learning Python does not require you to become a programmer overnight. Begin with a simple instruction. Understand variables, conditions and loops. Practise small programmes and gradually develop your coding knowledge.",
  },
  {
    type: "p",
    text: "Once you understand the fundamentals, Python can introduce you to wider areas such as Data Science, Artificial Intelligence and Machine Learning.",
  },
  {
    type: "p",
    text: "If you are exploring a python course in whitefield, take time to understand the syllabus, practical learning opportunities and support available before choosing a programme.",
  },
  {
    type: "p",
    text: "Aptech Learning Whitefield's Zero to Hero initiative provides an entry point for beginners interested in exploring AI, Data and Python.",
  },
  {
    type: "p",
    text: "Your first programme may be simple. Your learning journey can go much further.",
  },
  {
    type: "cta",
    heading: "Ready to Start Learning?",
    text: "Explore the Zero to Hero programme, take the two-minute self-test or register for the available beginner webinar.",
  },
  {
    type: "p",
    text: "Visit Aptech Learning Whitefield:",
  },
];

export default function YourFirstPythonProgramArticle() {
  const renderBlock = (block: ArticleBlock, index: number) => {
    switch (block.type) {
      case "p":
        return (
          <p key={index}>
            {renderLinkedText(block.text)}
            {block.text === "Visit Aptech Learning Whitefield:" && (
              <>
                {" "}
                <a
                  href={CAMPAIGN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-700 underline"
                >
                  https://course.aptechwhitefield.com/zero-to-hero/
                </a>
              </>
            )}
          </p>
        );
      case "h2":
        return (
          <h2 key={index} className="scroll-mt-24">
            {block.text}
          </h2>
        );
      case "h3":
        return <h3 key={index}>{block.text}</h3>;
      case "ul":
      case "ol": {
        const List = block.type;
        return (
          <List key={index}>
            {block.items.map((item) => (
              <li key={item}>{renderLinkedText(item)}</li>
            ))}
          </List>
        );
      }
      case "code":
        return (
          <pre key={index} className="overflow-x-auto rounded-lg bg-slate-950 p-4 text-slate-50">
            <code>{block.text}</code>
          </pre>
        );
      case "table":
        return (
          <div className="my-6 overflow-x-auto" key={index}>
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr>
                  {block.headers.map((header) => (
                    <th key={header} className="border-b border-slate-200 p-3">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, cellIndex) => (
                      <td
                        key={cellIndex}
                        className="border-b border-slate-100 p-3"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case "image":
        return (
          <figure key={index} className="my-8">
            <img
              src={block.src}
              alt={block.alt}
              title={block.title}
              loading="lazy"
              width={1200}
              height={block.height ?? 675}
              className="h-auto w-full rounded-xl"
            />
            <figcaption className="mt-2 text-sm text-slate-500">
              {block.caption}
            </figcaption>
            {block.linkText && (
              <a
                href={CAMPAIGN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-semibold text-blue-700 underline"
              >
                {block.linkText}
              </a>
            )}
          </figure>
        );
      case "cta":
        return (
          <aside
            key={index}
            className="my-10 rounded-2xl bg-slate-900 p-7 text-center text-white"
          >
            <h2>{block.heading}</h2>
            <p>{block.text}</p>
          </aside>
        );
    }
  };

  return (
    <article className="blog-article max-w-none text-slate-700">
      <div className="space-y-6">{articleContent.map(renderBlock)}</div>

      <section aria-labelledby="python-faq-heading" className="mt-12">
        <h2 id="python-faq-heading">FAQs</h2>
        <div className="space-y-3">
          {yourFirstPythonProgramFaqs.map((faq) => (
            <details key={faq.q} className="rounded-xl border border-slate-200 p-4">
              <summary className="cursor-pointer font-semibold">
                {faq.q}
              </summary>
              <p className="mt-3">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}
