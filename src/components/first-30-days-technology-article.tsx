import { Link } from "react-router";
import { first30DaysTechnologyFaqs } from "../lib/first-30-days-technology-faqs";

const BLOG_UTM = "?utm_source=website+&utm_medium=blog&utm_campaign=organic";
const CAMPAIGN_URL = `https://course.aptechwhitefield.com/zero-to-hero/${BLOG_UTM}`;
const imageDirectory =
  "/assets/blog-images/your-first-30-days-in technology_pic/";

const linkTargets: Record<string, string> = {
  "it for beginners course": `/courses${BLOG_UTM}`,
  "computer course for beginners": `/courses${BLOG_UTM}`,
  "basic computer course in whitefield": `/courses${BLOG_UTM}`,
  "python course in whitefield": `/blogs/your-first-python-program${BLOG_UTM}`,
  "data science course in whitefield": `/blogs/data-science-beginners-guide${BLOG_UTM}`,
  "ai ml course in whitefield": `/courses/ai-machine-learning${BLOG_UTM}`,
  "artificial intelligence course in bangalore": `/courses/ai-machine-learning${BLOG_UTM}`,
  "computer institute in whitefield": `/contact${BLOG_UTM}`,
  "computer classes in whitefield": `/courses${BLOG_UTM}`,
  "it training institute near itpl": `/contact${BLOG_UTM}`,
  "course.aptechwhitefield.com/zero-to-hero/": CAMPAIGN_URL,
};

const linkedPhrases = new RegExp(
  `(${Object.keys(linkTargets)
    .sort((a, b) => b.length - a.length)
    .map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")})`,
  "gi",
);

function renderLinkedText(text: string) {
  return text.split(linkedPhrases).map((part, index) => {
    const destination = linkTargets[part.toLowerCase()];
    if (!destination) {
      return part;
    }

    return destination.startsWith("http") ? (
      <a
        key={`${part}-${index}`}
        href={destination}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-blue-700 underline"
      >
        {part}
      </a>
    ) : (
      <Link
        key={`${part}-${index}`}
        to={destination}
        className="font-semibold text-blue-700 underline"
      >
        {part}
      </Link>
    );
  });
}

type ArticleBlock =
  | { type: "p" | "h2" | "h3" | "code"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | {
      type: "image";
      src: string;
      alt: string;
      title: string;
      caption: string;
      linkText?: string;
      height?: number;
      loading?: "eager" | "lazy";
    };

const articleContent: ArticleBlock[] = [
  {
    type: "image",
    src: `${imageDirectory}first-30-days-technology-learning-beginners.png`,
    alt: "Beginner starting a technology learning journey at a computer desk.",
    title: "Your First 30 Days in Technology",
    caption:
      "A structured first month can help beginners build confidence with essential technology concepts.",
    linkText: "Explore beginner technology learning.",
    height: 630,
    loading: "eager",
  },
  { type: "h2", text: "Introduction" },
  {
    type: "p",
    text: "Starting something new in technology can feel confusing. You may hear about Python, data science, artificial intelligence, machine learning and automation, but it is not always clear which subject to learn first.",
  },
  {
    type: "p",
    text: "Some beginners start with programming immediately. Others spend time exploring AI tools without understanding the computer and data concepts behind them. Both approaches can become frustrating when the foundations are missing.",
  },
  {
    type: "p",
    text: "The better approach is to follow a simple learning sequence. Begin with computer fundamentals, understand how digital information works, explore basic programming and gradually discover data and AI. An it for beginners course can provide a structured starting point for people who want to understand technology without assuming that they already have an IT background.",
  },
  {
    type: "p",
    text: "This guide breaks your first 30 days into four manageable learning stages. It is not a promise that you will master every subject in one month. Instead, it gives you a practical framework for building familiarity, practising consistently and deciding what to learn next.",
  },
  { type: "h2", text: "What Should You Learn in Your First 30 Days of IT?" },
  {
    type: "p",
    text: "Beginners can divide their first 30 days into four stages: computer fundamentals in week one, digital tools and logical thinking in week two, introductory programming in week three, and basic data and AI concepts in week four. This sequence builds familiarity gradually and helps learners identify the technology subjects they want to explore further.",
  },
  {
    type: "h2",
    text: "1. Why Do Beginners Need a Structured Technology Learning Plan?",
  },
  {
    type: "p",
    text: "Technology is a broad field. Trying to learn several subjects simultaneously can make it difficult to understand how they connect. For example, a learner might try Python, artificial intelligence and data science in the same week. Without understanding basic computer operations and logical thinking, even simple exercises can feel challenging.",
  },
  {
    type: "p",
    text: "A structured plan solves this problem by establishing priorities. A good beginner plan should help you:",
  },
  {
    type: "ul",
    items: [
      "Understand the basic functions of a computer.",
      "Become comfortable with everyday digital tools.",
      "Organise files and information.",
      "Develop logical thinking.",
      "Understand what programming does.",
      "Explore how data is organised.",
      "Recognise how AI is used in everyday applications.",
      "Identify a suitable next learning step.",
    ],
  },
  {
    type: "p",
    text: "The purpose of the first month is to build familiarity, not to become an expert in every technology subject. A computer course for beginners should therefore be evaluated by how clearly it introduces foundational skills and connects them to the learner's next stage.",
  },
  { type: "h2", text: "2. Before Day 1: Understand Your Starting Point" },
  {
    type: "p",
    text: "Before creating a learning schedule, identify what you already know.",
  },
  {
    type: "p",
    text: "You do not need to complete a formal examination. A simple self-assessment is enough to identify your starting level.",
  },
  {
    type: "table",
    headers: ["Skill", "Question to Ask Yourself"],
    rows: [
      ["Computer usage", "Can I comfortably operate a computer?"],
      ["File management", "Can I create, save and organise folders?"],
      [
        "Internet usage",
        "Can I search for information and identify reliable websites?",
      ],
      ["Documents", "Can I create and edit a basic document?"],
      ["Spreadsheets", "Can I enter information into rows and columns?"],
      [
        "Logical thinking",
        "Can I break a simple task into smaller steps?",
      ],
      ["Programming", "Have I tried writing a computer instruction?"],
      ["Data awareness", "Do I understand how information can be organised?"],
    ],
  },
  {
    type: "p",
    text: "You do not need to answer yes to every question. If you are new to computers, spend more time on foundational learning. If you already use digital tools regularly, you may be ready to explore programming and data sooner.",
  },
  {
    type: "p",
    text: "For learners exploring a basic computer course in whitefield, this self-assessment can help identify which fundamentals need attention before moving to specialised subjects.",
  },
  {
    type: "h2",
    text: "3. Your First 30 Days: The Four-Week Learning Roadmap",
  },
  {
    type: "p",
    text: "The following roadmap is designed to introduce one group of related skills at a time.",
  },
  {
    type: "table",
    headers: ["Week", "Learning Focus", "Main Objective"],
    rows: [
      [
        "Week 1: Days 1–7",
        "Computer fundamentals",
        "Become comfortable with everyday computer operations",
      ],
      [
        "Week 2: Days 8–14",
        "Digital tools and logical thinking",
        "Organise information and understand step-by-step problem-solving",
      ],
      [
        "Week 3: Days 15–21",
        "Programming introduction",
        "Understand basic programming concepts",
      ],
      [
        "Week 4: Days 22–30",
        "Data and AI introduction",
        "Explore how data and intelligent systems are used",
      ],
    ],
  },
  {
    type: "p",
    text: "The sequence is flexible. Beginners may need more time for some topics, and that is normal.",
  },
  {
    type: "h2",
    text: "Week 1: Days 1–7 — Build Computer Fundamentals",
  },
  {
    type: "p",
    text: "Your first week should focus on becoming comfortable with the computer itself.",
  },
  {
    type: "p",
    text: "Learn the basic parts of a computer and understand how the operating system helps you interact with files and applications.",
  },
  { type: "p", text: "Suggested learning activities:" },
  {
    type: "ul",
    items: [
      "Day 1: Identify basic computer components and their functions.",
      "Day 2: Practise using the keyboard, mouse and desktop environment.",
      "Day 3: Create folders and organise files.",
      "Day 4: Open, save, rename and retrieve documents.",
      "Day 5: Explore internet browsing and search techniques.",
      "Day 6: Create and format a simple document.",
      "Day 7: Review the week's activities independently.",
    ],
  },
  { type: "h3", text: "Practical exercise" },
  {
    type: "p",
    text: 'Create a folder named "My Technology Learning". Inside it, create separate folders for notes, practice files and projects. Save a simple document explaining what you learned during the week. This exercise introduces a useful habit: keeping learning materials organised.',
  },
  {
    type: "h2",
    text: "Week 2: Days 8–14 — Learn Digital Tools and Logical Thinking",
  },
  {
    type: "p",
    text: "Once you are comfortable with basic computer operations, start using digital tools to organise and interpret information. The goal is to move beyond simply operating a computer and begin understanding how technology can help complete tasks.",
  },
  { type: "p", text: "Suggested learning activities:" },
  {
    type: "ul",
    items: [
      "Day 8: Understand document formatting and page organisation.",
      "Day 9: Practise entering information into a spreadsheet.",
      "Day 10: Learn basic spreadsheet rows, columns and cells.",
      "Day 11: Sort and organise a small sample dataset.",
      "Day 12: Understand simple formulas and calculations.",
      "Day 13: Break an everyday task into smaller logical steps.",
      "Day 14: Complete a small digital organisation exercise.",
    ],
  },
  { type: "h3", text: "Practical exercise: Organise a sample expense list" },
  {
    type: "p",
    text: "Create a fictional monthly expense sheet with columns such as:",
  },
  {
    type: "table",
    headers: ["Category", "Planned Amount", "Actual Amount"],
    rows: [
      ["Travel", "2,000", "1,800"],
      ["Food", "3,000", "2,750"],
      ["Learning", "1,500", "1,500"],
      ["Supplies", "1,000", "850"],
    ],
  },
  {
    type: "p",
    text: "These are illustrative sample values, not financial recommendations. Practise entering information, formatting the table and calculating the difference between planned and actual amounts. The exercise introduces the idea that digital information can be organised and interpreted.",
  },
  {
    type: "image",
    src: `${imageDirectory}beginner-spreadsheet-and-logical-thinking-practice.jpg`,
    alt: "Beginner practising spreadsheet organisation and logical thinking with sample data.",
    title: "Learning Digital Tools and Logical Thinking",
    caption:
      "Spreadsheets and simple step-by-step exercises help beginners understand how digital information is organised.",
    linkText: "Explore beginner IT learning.",
  },
  { type: "h3", text: "Why logical thinking matters" },
  {
    type: "p",
    text: "Programming and data-related subjects often require learners to break a problem into smaller steps. For example, imagine you want to identify whether a student has passed an examination. The logic could be:",
  },
  {
    type: "ol",
    items: [
      "Read the student's marks.",
      "Compare the marks with the required passing threshold.",
      'If the marks meet the threshold, display "Pass".',
      'Otherwise, display "Needs Improvement".',
    ],
  },
  {
    type: "p",
    text: "This simple process introduces the idea of conditions used in programming.",
  },
  {
    type: "h2",
    text: "Week 3: Days 15–21 — Take Your First Steps into Programming",
  },
  {
    type: "p",
    text: "After learning basic computer operations and logical thinking, you can explore programming. Programming is the process of writing instructions that tell a computer how to perform a task. You do not need to begin with complex applications. Start with small instructions and understand how a program works.",
  },
  { type: "h3", text: "Why explore Python?" },
  {
    type: "p",
    text: "Python is a programming language used in several areas of software development, automation, data analysis and AI-related work. It is often introduced to learners through simple examples because its syntax can be relatively readable.",
  },
  { type: "p", text: "Suggested learning activities:" },
  {
    type: "ul",
    items: [
      "Day 15: Understand what programming languages do.",
      "Day 16: Explore Python's basic syntax.",
      "Day 17: Understand variables and simple data types.",
      "Day 18: Practise basic input and output.",
      "Day 19: Learn simple conditional statements.",
      "Day 20: Explore loops through small examples.",
      "Day 21: Write and review a simple program.",
    ],
  },
  { type: "h3", text: "Example: Your first Python program" },
  {
    type: "code",
    text: 'name = input("Enter your name: ")\nprint("Welcome to technology learning,", name)',
  },
  {
    type: "image",
    src: `${imageDirectory}first-python-program-beginner-learning.png`,
    alt: "Beginner Python welcome program displayed in a simple code editor.",
    title: "Writing Your First Python Program",
    caption:
      "A short program can introduce beginners to input, output and programming instructions.",
  },
  {
    type: "p",
    text: "This program asks the user to enter a name and then displays a welcome message. The example introduces two basic ideas:",
  },
  {
    type: "ul",
    items: [
      "input() receives information from the user.",
      "print() displays information on the screen.",
    ],
  },
  { type: "h3", text: "Small programming exercises" },
  { type: "p", text: "Try these beginner activities:" },
  {
    type: "ol",
    items: [
      "Display a welcome message.",
      "Ask the user to enter their name.",
      "Add two numbers.",
      "Check whether a number is positive or negative.",
      "Display a simple sequence using a loop.",
    ],
  },
  {
    type: "p",
    text: "Do not rush through these exercises. Focus on understanding what each instruction does.",
  },
  {
    type: "p",
    text: "If you want to explore a python course in whitefield, check whether the learning programme introduces programming fundamentals gradually and includes opportunities to practise simple examples.",
  },
  { type: "h3", text: "What should you achieve by the end of Week 3?" },
  {
    type: "p",
    text: "You should aim to understand what a program is, recognise basic Python instructions and write a few simple examples independently. You do not need to build a complete application during your first programming week.",
  },
  {
    type: "h2",
    text: "Week 4: Days 22–30 — Explore Data Science and Artificial Intelligence",
  },
  {
    type: "p",
    text: "Once you have experienced basic programming, explore how computers work with information. This week introduces two connected areas: data science and artificial intelligence. They are broad subjects, so your objective is to understand the fundamentals rather than attempt advanced technical work.",
  },
  { type: "h3", text: "Days 22–24: Understand data" },
  { type: "p", text: "Learn:" },
  {
    type: "ul",
    items: [
      "What data means.",
      "How information is collected.",
      "How rows and columns organise information.",
      "Why data quality matters.",
      "How simple charts communicate patterns.",
    ],
  },
  {
    type: "p",
    text: "Practical activity: Create a small fictional table of product categories and quantities. Organise the information and create a basic chart.",
  },
  { type: "h3", text: "Days 25–27: Discover data science" },
  {
    type: "p",
    text: "Data science involves working with data to understand patterns, answer questions and support decisions. For example, a business may examine historical sales information to understand which products sell more frequently.",
  },
  {
    type: "p",
    text: "A beginner exploring a data science course in whitefield should look for explanations of data handling, basic analysis and the relationship between data and decision-making.",
  },
  { type: "h3", text: "Days 28–30: Understand AI and machine learning" },
  {
    type: "p",
    text: "Artificial intelligence is a broad field focused on systems that perform tasks associated with human-like intelligence. Machine learning is an area within AI that uses data to identify patterns and support predictions or decisions.",
  },
  { type: "p", text: "Begin by exploring:" },
  {
    type: "ul",
    items: [
      "Everyday examples of AI.",
      "The relationship between AI and machine learning.",
      "How data supports machine learning.",
      "Why AI-generated outputs need to be checked.",
      "Responsible use of AI tools.",
    ],
  },
  {
    type: "p",
    text: "If you are considering an ai ml course in whitefield or an artificial intelligence course in bangalore, review the prerequisites and learning sequence carefully. Confirm whether the programme begins with fundamentals or expects prior technical knowledge.",
  },
  {
    type: "image",
    src: `${imageDirectory}beginner-data-science-artificial-intelligence-learning.png`,
    alt: "Educational diagram connecting structured data with data analysis and machine learning.",
    title: "Understanding Data Science and AI",
    caption:
      "Data is important to both data analysis and many machine learning applications, but the fields have different purposes.",
    linkText: "Explore AI and data learning.",
  },
  { type: "h3", text: "Your Day 30 review" },
  {
    type: "p",
    text: "At the end of the month, review your learning rather than judging yourself only by the number of topics completed. Ask:",
  },
  {
    type: "ul",
    items: [
      "Can I operate a computer confidently?",
      "Can I organise files and digital information?",
      "Can I create a basic spreadsheet?",
      "Do I understand simple logical instructions?",
      "Can I read and write a small Python program?",
      "Do I understand what data science involves?",
      "Can I explain the difference between AI and machine learning?",
    ],
  },
  {
    type: "p",
    text: "Your answers will help you identify the next subject to study.",
  },
  {
    type: "h2",
    text: "4. How Much Time Should You Spend Learning Every Day?",
  },
  {
    type: "p",
    text: "Consistency is more important than trying to complete too many topics at once. A beginner can use a manageable daily study structure and adjust it according to their availability.",
  },
  { type: "p", text: "Example daily study routine" },
  {
    type: "table",
    headers: ["Activity", "Suggested Time"],
    rows: [
      ["Review previous learning", "10 minutes"],
      ["Learn one new concept", "20 minutes"],
      ["Practise an exercise", "20 minutes"],
      ["Write notes or review mistakes", "10 minutes"],
      ["Total", "60 minutes"],
    ],
  },
  {
    type: "p",
    text: "This is an illustrative schedule, not a compulsory requirement. If you have less time, divide the activities across multiple sessions. If a topic is difficult, spend additional time practising it before moving forward.",
  },
  { type: "h2", text: "5. What Should You Build During Your First Month?" },
  {
    type: "p",
    text: "A useful way to measure learning is to complete small practical activities. You do not need to build a complex application or advanced AI model. Consider these beginner-level outputs:",
  },
  {
    type: "table",
    headers: ["Learning Stage", "Suggested Practice Output"],
    rows: [
      ["Computer fundamentals", "Organised folder structure"],
      ["Digital tools", "Formatted document"],
      ["Spreadsheet learning", "Fictional expense table"],
      ["Logical thinking", "Step-by-step decision exercise"],
      ["Python", "Simple welcome program"],
      ["Data fundamentals", "Small organised dataset"],
      ["AI introduction", "Written explanation of an everyday AI application"],
    ],
  },
  {
    type: "p",
    text: "These outputs help you see what you have understood and where you need more practice.",
  },
  {
    type: "h2",
    text: "6. How to Choose a Beginner Technology Course in Whitefield",
  },
  {
    type: "p",
    text: "Self-learning can help you explore new concepts, but some learners prefer a structured environment where topics are introduced in a planned sequence. If you are comparing a computer institute in whitefield, consider the following factors.",
  },
  { type: "h3", text: "Check the learning sequence" },
  {
    type: "p",
    text: "Does the programme explain the basics before introducing specialised topics?",
  },
  { type: "h3", text: "Understand the prerequisites" },
  {
    type: "p",
    text: "Ask whether the course is suitable for someone with limited or no previous IT experience.",
  },
  { type: "h3", text: "Review practical activities" },
  {
    type: "p",
    text: "Look for opportunities to practise computer operations, programming and data-related concepts.",
  },
  { type: "h3", text: "Ask about the course structure" },
  {
    type: "p",
    text: "Confirm the syllabus, duration, fees, schedule and expected learning outcomes directly with the provider.",
  },
  { type: "h3", text: "Understand the available support" },
  {
    type: "p",
    text: "Ask how learners can clarify questions and receive guidance when they find a topic difficult.",
  },
  {
    type: "p",
    text: "People searching for computer classes in whitefield or an it training institute near itpl should compare the actual programme details rather than choosing based only on proximity or the course title.",
  },
  {
    type: "h2",
    text: "7. How Does Aptech Learning Whitefield Fit into Your Learning Journey?",
  },
  {
    type: "p",
    text: "Aptech Learning Whitefield has a Zero to Hero campaign page focused on the beginner learning journey around AI, Data and Python. The campaign page provides a starting point for exploring its learning information and beginner resources.",
  },
  {
    type: "p",
    text: "Before deciding whether a programme is appropriate, review the current information on the campaign page. Check the available learning details, prerequisites and next steps rather than assuming that every subject is suitable for every beginner. The aim should be to identify a learning path that matches your existing skills and interests.",
  },
  {
    type: "h2",
    text: "8. Common Mistakes Beginners Should Avoid",
  },
  { type: "h3", text: "Trying to learn everything at once" },
  {
    type: "p",
    text: "Python, data science and AI are connected, but they are not the same subject. Learn the fundamentals before moving between topics.",
  },
  { type: "h3", text: "Skipping computer fundamentals" },
  {
    type: "p",
    text: "If file management, software usage and digital organisation are unfamiliar, start there.",
  },
  { type: "h3", text: "Watching lessons without practising" },
  {
    type: "p",
    text: "Watching a demonstration is not the same as completing an exercise. Practise each concept yourself.",
  },
  { type: "h3", text: "Comparing your progress with advanced learners" },
  {
    type: "p",
    text: "Someone with previous programming experience will naturally move through beginner topics differently. Focus on your own understanding.",
  },
  {
    type: "h3",
    text: "Treating AI-generated answers as automatically correct",
  },
  {
    type: "p",
    text: "AI tools can produce inaccurate or incomplete outputs. Check important information and avoid sharing confidential data.",
  },
  { type: "h3", text: "Choosing a course only because of its title" },
  {
    type: "p",
    text: "Understand what the programme actually teaches, what prerequisites it expects and how practical learning is included.",
  },
  {
    type: "image",
    src: `${imageDirectory}first-month-technology-learning-review-projects.png`,
    alt: "Beginner reviewing computer, Python and data practice materials after a month of learning.",
    title: "Reviewing Your First Month of Technology Learning",
    caption:
      "Review your practical exercises to identify what you understand and what you want to learn next.",
    linkText: "Explore the Zero to Hero learning journey.",
  },
  { type: "h2", text: "Conclusion" },
  {
    type: "p",
    text: "Starting a technology learning journey does not require mastering every subject immediately. A structured approach can help you build confidence one skill at a time. Use the first week to understand computer fundamentals, the second to practise digital tools and logical thinking, the third to explore programming and the fourth to discover data science and AI.",
  },
  {
    type: "p",
    text: "An it for beginners course can be a useful starting point when its learning sequence matches your current knowledge and goals. The most important outcome of your first 30 days is clarity: understanding what you have learned, what you enjoy practising and which technology subject you want to explore next.",
  },
  {
    type: "p",
    text: "You do not need to understand every technology subject before beginning. Start with the fundamentals, practise consistently and explore the subjects that interest you.",
  },
  {
    type: "p",
    text: "Visit the Aptech Learning Whitefield Zero to Hero campaign page to explore the available beginner resources and learning information.",
  },
  {
    type: "p",
    text: "Explore the learning journey: course.aptechwhitefield.com/zero-to-hero/",
  },
];

export default function First30DaysTechnologyArticle() {
  const renderBlock = (block: ArticleBlock, index: number) => {
    switch (block.type) {
      case "p":
        return <p key={index}>{renderLinkedText(block.text)}</p>;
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
          <pre
            key={index}
            className="overflow-x-auto rounded-lg bg-slate-950 p-4 text-slate-50"
          >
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
              loading={block.loading ?? "lazy"}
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
    }
  };

  return (
    <article className="blog-article max-w-none text-slate-700">
      <div className="space-y-6">{articleContent.map(renderBlock)}</div>
      <section aria-labelledby="technology-faq-heading" className="mt-12">
        <h2 id="technology-faq-heading">FAQs</h2>
        <div className="space-y-3">
          {first30DaysTechnologyFaqs.map((faq) => (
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
