import { useState } from "react";
import { Link } from "react-router";
import { blog_posts } from "virtual:content";
import { zeroToHeroFaqs } from "../lib/zero-to-hero-faqs";

const BLOG_UTM = "?utm_source=website+&utm_medium=blog&utm_campaign=organic";
const CTA_URL = `https://course.aptechwhitefield.com/zero-to-hero/${BLOG_UTM}`;

const internalLinks: Record<string, string> = {
  "it for beginners course": `/courses${BLOG_UTM}`,
  "computer course for beginners": `/courses${BLOG_UTM}`,
  "artificial intelligence course in bangalore": `/courses${BLOG_UTM}`,
  "data science course in whitefield": `/blogs/data-science-vs-data-analytics${BLOG_UTM}`,
  "python course in whitefield": `/blogs/python-for-beginners-whitefield${BLOG_UTM}`,
  "ai ml course in whitefield": `/courses${BLOG_UTM}`,
  "basic computer course in whitefield": `/courses${BLOG_UTM}`,
  "computer institute in whitefield": `/contact${BLOG_UTM}`,
  "computer classes in whitefield": `/courses${BLOG_UTM}`,
  "it training institute near itpl": `/contact${BLOG_UTM}`,
};

const internalLinkPattern = new RegExp(
  `\\b(${Object.keys(internalLinks)
    .sort((a, b) => b.length - a.length)
    .join("|")})\\b`,
  "gi",
);

function renderLinkedText(text: string) {
  return text.split(internalLinkPattern).map((part, index) => {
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
  | { type: "p" | "h3"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "callout"; text: string }
  | {
      type: "cta";
      heading: string;
      text: string;
      buttonText: string;
      url: string;
    };

const articleContent: ArticleBlock[] = [
  {
    type: "p",
    text: "Technology is changing the way people work, communicate, learn and solve everyday problems. From Artificial Intelligence-powered applications to data-driven business decisions, digital skills are becoming increasingly relevant across industries.",
  },
  {
    type: "p",
    text: "But what if you have no technical background? What if you have never written a line of code, worked with databases or understood how Artificial Intelligence works?",
  },
  {
    type: "p",
    text: "The good news is that learning technology does not have to begin with advanced programming or complicated concepts. You can start with the basics, understand how different technologies work and gradually develop practical skills.",
  },
  {
    type: "p",
    text: "An it for beginners course can provide a structured starting point for individuals who want to explore technology without assuming that they already have programming knowledge.",
  },
  {
    type: "p",
    text: "At Aptech Learning Whitefield, the Zero to Hero learning initiative focuses on three important technology areas: AI, Data and Python. Instead of trying to learn everything at once, beginners can explore each subject, understand its applications and identify a suitable learning direction. This guide explains how to begin your technology journey, what to learn first and how to progress from basic understanding towards practical skills.",
  },
  {
    type: "h2",
    id: "how-to-start",
    text: "How Can a Complete Beginner Start Learning AI, Data and Python?",
  },
  {
    type: "callout",
    text: "A complete beginner can start by understanding basic computer operations, learning programming fundamentals through Python, exploring how data is collected and analysed, and then understanding Artificial Intelligence and Machine Learning concepts. A structured learning programme, regular practice and beginner-level projects can help build confidence and technical knowledge progressively.",
  },
  {
    type: "h2",
    id: "why-start",
    text: "1. Why Should Beginners Start Learning Technology?",
  },
  {
    type: "p",
    text: "Technology is no longer limited to software developers or IT professionals. Businesses across different sectors use digital systems to manage operations, communicate with customers, analyse information and improve processes. For example:",
  },
  {
    type: "ul",
    items: [
      "Retail businesses use data to understand customer preferences.",
      "Banks use digital systems to process transactions.",
      "Healthcare organisations use technology to manage information.",
      "Educational institutions use digital platforms for learning.",
      "Manufacturing companies use automation to support operations.",
    ],
  },
  {
    type: "p",
    text: "This means technology knowledge can be useful across different educational and professional backgrounds.",
  },
  {
    type: "h3",
    text: "1.1 You Do Not Need to Know Programming Before Starting",
  },
  {
    type: "p",
    text: "One common misconception is that programming is only for engineering students or computer science graduates. In reality, programming can be learned step by step. Beginners can start with simple concepts such as variables, instructions, conditions and logical thinking. A suitable computer course for beginners should explain these fundamentals before introducing more complex technical topics.",
  },
  { type: "h3", text: "1.2 Develop Skills at Your Own Learning Level" },
  {
    type: "p",
    text: "Not everyone starts with the same knowledge. Some learners may already understand computer operations but have never programmed. Others may have experience using spreadsheets but no knowledge of databases. Understanding your starting level helps you select an appropriate learning path.",
  },
  { type: "h3", text: "1.3 Understand How Technology Solves Problems" },
  {
    type: "p",
    text: "Technology learning becomes more meaningful when you connect concepts with real situations. For example:",
  },
  {
    type: "ul",
    items: [
      "Python can automate repetitive tasks.",
      "Data analysis can help identify sales patterns.",
      "AI can support intelligent applications.",
      "Machine Learning can identify patterns from training data.",
    ],
  },
  {
    type: "p",
    text: "The objective is not simply to memorise definitions but to understand how technology is applied.",
  },
  { type: "h2", id: "what-are", text: "2. What Are AI, Data and Python?" },
  {
    type: "p",
    text: "Before selecting a technology learning path, it is useful to understand the three main subjects.",
  },
  {
    type: "h3",
    text: "2.1 Artificial Intelligence – Teaching Computers to Perform Intelligent Tasks",
  },
  {
    type: "p",
    text: "Artificial Intelligence, commonly called AI, refers to technologies that enable computer systems to perform tasks associated with human intelligence. Examples include:",
  },
  {
    type: "ul",
    items: [
      "Understanding language.",
      "Recognising images.",
      "Answering questions.",
      "Generating content.",
      "Supporting decision-making.",
      "Identifying patterns.",
    ],
  },
  {
    type: "p",
    text: "You may already interact with AI through digital assistants, recommendation systems and AI-powered applications. Learning AI fundamentals helps beginners understand how these systems work and where they are used. An artificial intelligence course in bangalore can be an option for learners who want to explore this technology through structured education.",
  },
  { type: "h3", text: "2.2 Data – Turning Information into Useful Insights" },
  {
    type: "p",
    text: "Data is information collected from different sources. It can include numbers, text, customer transactions, business records, survey responses and digital activity. But raw data alone does not always provide useful answers. It needs to be organised, processed and analysed.",
  },
  {
    type: "p",
    text: "For example, imagine a retail business with thousands of customer transactions. By analysing this information, the business may understand:",
  },
  {
    type: "ul",
    items: [
      "Which products sell frequently.",
      "Which months generate more sales.",
      "Which products customers purchase together.",
      "How customer buying patterns change.",
    ],
  },
  {
    type: "p",
    text: "This is where Data Analytics and Data Science become useful. A data science course in whitefield can introduce learners to programming, statistics, data processing and analytical concepts.",
  },
  {
    type: "h3",
    text: "2.3 Python – A Programming Language for Building Solutions",
  },
  {
    type: "p",
    text: "Python is a widely used programming language. Its readable syntax makes it a popular choice for introductory programming education. Python is used in:",
  },
  {
    type: "ul",
    items: [
      "Data analysis.",
      "Artificial Intelligence.",
      "Machine Learning.",
      "Automation.",
      "Web development.",
      "Software applications.",
    ],
  },
  {
    type: "p",
    text: "For example, a beginner can learn to write a simple Python programme that adds two numbers, processes a list or performs a basic calculation. As knowledge develops, learners can explore more complex applications. A python course in whitefield can help learners understand programming fundamentals and progress towards practical coding exercises.",
  },
  {
    type: "h2",
    id: "which-first",
    text: "3. Which Technology Should You Learn First?",
  },
  {
    type: "p",
    text: "A common question among beginners is whether they should start with AI, Data or Python. The answer depends on your current knowledge and learning objectives. Here is a practical comparison.",
  },
  {
    type: "table",
    headers: ["Technology", "What You Learn", "Beginner Focus"],
    rows: [
      ["Python", "Programming and coding logic", "Write simple programmes"],
      [
        "Data",
        "Collecting and analysing information",
        "Understand and interpret data",
      ],
      ["AI", "Intelligent computer systems", "Understand AI applications"],
      [
        "Machine Learning",
        "Pattern recognition from data",
        "Explore introductory models",
      ],
    ],
  },
  { type: "h3", text: "3.1 Why Python Can Be a Good Starting Point" },
  {
    type: "p",
    text: "Python introduces programming through relatively readable syntax. Beginners can understand how instructions work, how variables store information and how programmes execute tasks. Once these fundamentals become familiar, Python can also support further learning in Data Science and AI.",
  },
  { type: "h3", text: "3.2 Why Data Knowledge Matters" },
  {
    type: "p",
    text: "Data is an important foundation for many modern technology applications. Learning how information is collected, organised and interpreted can help beginners understand how organisations make decisions.",
  },
  { type: "h3", text: "3.3 Why AI Knowledge Is Important" },
  {
    type: "p",
    text: "Understanding AI helps learners recognise how intelligent applications operate. It also introduces important concepts such as Machine Learning, training data, algorithms and responsible AI use.",
  },
  { type: "p", text: "Recommended learning sequence:" },
  {
    type: "ol",
    items: [
      "Understand computer fundamentals.",
      "Develop programming logic.",
      "Learn Python basics.",
      "Understand data concepts.",
      "Explore AI and Machine Learning.",
      "Practise through guided projects.",
    ],
  },
  {
    type: "p",
    text: "This sequence is a suggested beginner pathway, not a mandatory order for every learner.",
  },
  {
    type: "h2",
    id: "python-from-zero",
    text: "4. How to Start Learning Python from Zero",
  },
  {
    type: "p",
    text: "Python can be a useful starting point for individuals who want to understand programming. You do not need to begin by creating complicated software applications. Start with simple concepts and gradually develop your understanding.",
  },
  { type: "h3", text: "4.1 Learn Basic Programming Concepts" },
  { type: "p", text: "Begin with:" },
  {
    type: "ul",
    items: [
      "Variables.",
      "Data types.",
      "Operators.",
      "Conditional statements.",
      "Loops.",
      "Functions.",
    ],
  },
  {
    type: "p",
    text: "These concepts explain how programmes store information, make decisions and execute instructions.",
  },
  { type: "h3", text: "4.2 Understand Programming Logic" },
  {
    type: "p",
    text: "Programming involves breaking a problem into smaller steps. For example, imagine creating a programme that calculates the total price of products. You need to:",
  },
  {
    type: "ol",
    items: [
      "Enter the product prices.",
      "Add the values.",
      "Calculate the total.",
      "Display the result.",
    ],
  },
  {
    type: "p",
    text: "Understanding this process helps develop logical thinking.",
  },
  { type: "h3", text: "4.3 Practise Small Python Projects" },
  {
    type: "p",
    text: "After learning the basics, try simple exercises. Examples include:",
  },
  {
    type: "ul",
    items: [
      "Calculator programmes.",
      "Number guessing games.",
      "Basic expense calculators.",
      "Simple data-processing scripts.",
      "Student mark calculations.",
    ],
  },
  {
    type: "p",
    text: "These exercises help connect programming concepts with practical applications.",
  },
  { type: "h3", text: "4.4 Progress Towards Advanced Concepts" },
  {
    type: "p",
    text: "Once the fundamentals are understood, learners can explore functions, modules, object-oriented programming and database integration. This creates a foundation for further study in software development, Data Science and AI.",
  },
  {
    type: "h2",
    id: "data-science",
    text: "5. How Beginners Can Understand Data Science",
  },
  {
    type: "p",
    text: "Data Science may sound complicated initially because it combines programming, mathematics and analytical thinking. However, beginners can understand its purpose through simple examples. Imagine an online store that records customer purchases. The business wants to know which products are selling well and when customers are most active. Data Science provides methods and tools for examining this information.",
  },
  { type: "h3", text: "5.1 Learn How Data Is Collected" },
  { type: "p", text: "Data can come from:" },
  {
    type: "ul",
    items: [
      "Business transactions.",
      "Customer surveys.",
      "Website activity.",
      "Financial records.",
      "Operational systems.",
    ],
  },
  {
    type: "p",
    text: "Understanding the source of information is the first step in data analysis.",
  },
  { type: "h3", text: "5.2 Learn Data Cleaning" },
  {
    type: "p",
    text: "Raw data may contain missing values, duplicate entries or inconsistent formats. Data cleaning helps organise information before analysis.",
  },
  { type: "h3", text: "5.3 Learn Data Analysis" },
  {
    type: "p",
    text: "Data analysis involves examining information to answer specific questions. For example:",
  },
  {
    type: "ul",
    items: [
      "What is the average monthly sales value?",
      "Which product has the highest sales?",
      "How does customer activity change over time?",
    ],
  },
  { type: "h3", text: "5.4 Learn Data Visualisation" },
  {
    type: "p",
    text: "Charts and graphs help communicate findings. Beginners can explore how bar charts, line graphs and other visualisations represent information.",
  },
  { type: "h3", text: "5.5 Explore Machine Learning Fundamentals" },
  {
    type: "p",
    text: "After understanding the basics, learners can explore how Machine Learning models identify patterns from data. A data science course in whitefield can be considered by learners who want to progress towards these subjects through a structured programme.",
  },
  {
    type: "h2",
    id: "ai-ml",
    text: "6. Understanding Artificial Intelligence and Machine Learning",
  },
  {
    type: "p",
    text: "Artificial Intelligence is a broad field that includes technologies designed to perform intelligent tasks. Machine Learning is one of the important areas within AI. It involves developing systems that learn patterns from data rather than relying entirely on manually written rules.",
  },
  { type: "h3", text: "6.1 Understand AI Fundamentals" },
  { type: "p", text: "Start by understanding:" },
  {
    type: "ul",
    items: [
      "What Artificial Intelligence means.",
      "How AI applications work.",
      "What algorithms do.",
      "How training data is used.",
      "Where AI is applied.",
    ],
  },
  { type: "h3", text: "6.2 Explore Machine Learning" },
  {
    type: "p",
    text: "Machine Learning helps computer systems identify patterns from examples. For example, a system can be trained using historical information to identify patterns in customer behaviour. Beginners should first understand the relationship between data, algorithms and model training.",
  },
  { type: "h3", text: "6.3 Discover Real-World AI Applications" },
  { type: "p", text: "AI is used in several areas:" },
  {
    type: "table",
    headers: ["Industry", "Example Application"],
    rows: [
      ["Banking", "Transaction monitoring"],
      ["Healthcare", "Medical image analysis support"],
      ["Retail", "Product recommendations"],
      ["Education", "Learning assistance"],
      ["Manufacturing", "Predictive maintenance"],
      ["Customer service", "Conversational assistants"],
    ],
  },
  {
    type: "p",
    text: "These examples help learners understand why AI is relevant across industries.",
  },
  { type: "h3", text: "6.4 Explore AI and ML Training" },
  {
    type: "p",
    text: "An ai ml course in whitefield can be explored by learners interested in understanding intelligent systems and Machine Learning concepts. Before enrolling, check the syllabus, prerequisites, programming requirements and practical components.",
  },
  {
    type: "h2",
    id: "who-can-learn",
    text: "7. Can Students and Non-IT Beginners Learn AI, Data and Python?",
  },
  {
    type: "p",
    text: "Yes. People from different academic backgrounds can begin exploring technology. The starting point should depend on their existing knowledge and learning goals.",
  },
  { type: "h3", text: "7.1 Students After School" },
  {
    type: "p",
    text: "Students can use this stage to explore programming fundamentals and different technology subjects before selecting a specialisation.",
  },
  { type: "h3", text: "7.2 Commerce Graduates" },
  {
    type: "p",
    text: "Commerce graduates may find connections between their existing knowledge of business and finance and the analytical applications of Data Science.",
  },
  { type: "h3", text: "7.3 Arts and Humanities Graduates" },
  {
    type: "p",
    text: "Students from non-technical backgrounds can begin with foundational computer knowledge and gradually explore programming and data concepts.",
  },
  { type: "h3", text: "7.4 Working Professionals" },
  {
    type: "p",
    text: "Working professionals can explore technology learning to develop additional skills or understand how digital tools relate to their existing industries.",
  },
  { type: "h3", text: "7.5 Complete Beginners" },
  {
    type: "p",
    text: "Individuals with limited computer knowledge can start with foundational digital skills before moving into programming. A basic computer course in whitefield may be worth considering if you need to develop computer fundamentals before progressing into specialised subjects.",
  },
  {
    type: "h2",
    id: "practical",
    text: "8. What Does Practical Technology Learning Look Like?",
  },
  {
    type: "p",
    text: "Reading about programming, Data Science and AI is useful, but practical experience helps learners understand how these subjects work. A good learning process should include explanations, demonstrations, exercises and projects.",
  },
  { type: "h3", text: "8.1 Python Practice" },
  { type: "p", text: "Try writing small programmes and correcting errors." },
  { type: "h3", text: "8.2 Data Exercises" },
  {
    type: "p",
    text: "Work with simple datasets and answer questions using basic calculations and charts.",
  },
  { type: "h3", text: "8.3 AI Exploration" },
  {
    type: "p",
    text: "Understand how AI applications process information and explore simple demonstrations.",
  },
  { type: "h3", text: "8.4 Project-Based Learning" },
  {
    type: "p",
    text: "Small projects can help learners connect different concepts. Examples:",
  },
  {
    type: "ul",
    items: [
      "A Python-based calculator.",
      "A basic sales analysis.",
      "A simple data visualisation.",
      "An introductory AI application exploration.",
    ],
  },
  {
    type: "p",
    text: "Projects should reflect the learner's actual knowledge level.",
  },
  {
    type: "h2",
    id: "choose-programme",
    text: "9. How to Choose the Right Learning Programme",
  },
  {
    type: "p",
    text: "Not every learner needs the same programme. Before selecting an it for beginners course, consider the following factors.",
  },
  { type: "h3", text: "9.1 Identify Your Starting Level" },
  {
    type: "p",
    text: "Are you comfortable using computers? Have you tried programming? Do you understand basic mathematics? Your answers can help determine the right starting point.",
  },
  { type: "h3", text: "9.2 Understand the Curriculum" },
  {
    type: "p",
    text: "Review the topics included in the programme. For example, a Python programme should explain programming fundamentals before introducing more complex applications.",
  },
  { type: "h3", text: "9.3 Check Practical Training" },
  {
    type: "p",
    text: "Ask whether the learning programme includes exercises, demonstrations and projects.",
  },
  { type: "h3", text: "9.4 Understand the Learning Schedule" },
  {
    type: "p",
    text: "Consider the available batch timings, course duration and time needed for independent practice.",
  },
  { type: "h3", text: "9.5 Verify Certification and Support" },
  {
    type: "p",
    text: "Ask about the certificate, assessment process, learning support and any career guidance included. Do not assume that all courses provide identical certification or placement assistance.",
  },
  {
    type: "h2",
    id: "roadmap",
    text: "10. Your Beginner Learning Roadmap: A Step-by-Step Approach",
  },
  {
    type: "p",
    text: "Here is a practical roadmap for someone starting from zero.",
  },
  {
    type: "table",
    headers: ["Stage", "Learning Focus", "Suggested Activity"],
    rows: [
      ["Stage 1", "Computer fundamentals", "Understand basic operations"],
      ["Stage 2", "Programming logic", "Practise simple instructions"],
      ["Stage 3", "Python basics", "Write beginner programmes"],
      ["Stage 4", "Data fundamentals", "Work with simple datasets"],
      ["Stage 5", "AI fundamentals", "Explore AI applications"],
      ["Stage 6", "Practical projects", "Apply what you have learned"],
    ],
  },
  {
    type: "p",
    text: "The time required for each stage depends on the learner's previous experience, available practice time and programme structure.",
  },
  {
    type: "h2",
    id: "aptech-journey",
    text: "11. Starting Your Zero to Hero Journey with Aptech Learning Whitefield",
  },
  {
    type: "p",
    text: "Starting a new technical subject can feel challenging when you do not know which course to choose. That is why the first step should be understanding your current knowledge and identifying the subjects you want to explore. Aptech Learning Whitefield's Zero to Hero initiative focuses on AI, Data and Python and provides several beginner-oriented ways to start. The campaign page currently presents these entry points:",
  },
  { type: "h3", text: "Free Webinar" },
  {
    type: "p",
    text: "An opportunity to explore the AI learning theme and understand introductory technology concepts.",
  },
  { type: "h3", text: "Two-Minute Self-Test" },
  {
    type: "p",
    text: "A short assessment designed to help learners identify their starting level.",
  },
  { type: "h3", text: "Free Seven-Day WhatsApp Challenge" },
  {
    type: "p",
    text: "A beginner activity with one small task each day through WhatsApp.",
  },
  { type: "h3", text: "Demo Day" },
  {
    type: "p",
    text: "An opportunity to experience a class at the Whitefield centre. Dates are confirmed through WhatsApp.",
  },
  { type: "h3", text: "Free Beginner Resources" },
  {
    type: "p",
    text: "The campaign lists learning resources including a roadmap, prompts, projects and a résumé template.",
  },
  { type: "h3", text: "Career Counselling" },
  {
    type: "p",
    text: "Learners can request a callback to discuss their learning interests and possible next steps.",
  },
  {
    type: "p",
    text: "These options can help beginners explore technology before deciding on a suitable learning programme. For someone looking for a computer institute in whitefield, the important considerations remain curriculum, learning support, practical training and suitability for individual goals.",
  },
  {
    type: "h2",
    id: "mistakes",
    text: "12. Common Mistakes Beginners Should Avoid",
  },
  {
    type: "p",
    text: "Starting technology learning is easier when you avoid a few common mistakes.",
  },
  { type: "h3", text: "Mistake 1: Trying to Learn Everything at Once" },
  {
    type: "p",
    text: "AI, Data and Python are interconnected, but they are different subjects. Focus on one concept at a time.",
  },
  { type: "h3", text: "Mistake 2: Ignoring Fundamentals" },
  {
    type: "p",
    text: "Skipping basic programming concepts can make advanced subjects more difficult. Build a foundation before progressing.",
  },
  { type: "h3", text: "Mistake 3: Only Watching Tutorials" },
  {
    type: "p",
    text: "Watching someone else write code does not replace practising it yourself. Write programmes, test them and understand the results.",
  },
  { type: "h3", text: "Mistake 4: Comparing Your Progress with Others" },
  {
    type: "p",
    text: "Every learner has a different starting point. Focus on improving your own understanding.",
  },
  {
    type: "h3",
    text: "Mistake 5: Selecting a Course Without Checking the Syllabus",
  },
  {
    type: "p",
    text: "Understand what the programme teaches, how practical training works and what learning support is available.",
  },
  {
    type: "h2",
    id: "local-support",
    text: "13. Why Local Learning Support Can Matter",
  },
  {
    type: "p",
    text: "Online resources can provide useful introductions to technology. However, some beginners benefit from structured classroom learning and direct interaction with instructors. When comparing computer classes in whitefield, consider:",
  },
  {
    type: "ul",
    items: [
      "Whether the syllabus matches your goals.",
      "Whether beginner-level instruction is available.",
      "Whether practical exercises are included.",
      "Whether instructors can clarify doubts.",
      "Whether batch timings suit your schedule.",
      "Whether the learning environment supports consistent practice.",
    ],
  },
  {
    type: "p",
    text: "Learners searching for an it training institute near itpl can also evaluate training options in the Whitefield area based on accessibility, curriculum and learning support.",
  },
  { type: "h2", id: "conclusion", text: "Conclusion" },
  {
    type: "p",
    text: "Learning technology does not require you to understand everything from the beginning. Start with the fundamentals. Develop programming logic. Explore Python. Understand how data works. Gradually discover Artificial Intelligence and Machine Learning.",
  },
  {
    type: "p",
    text: "The important thing is to follow a structured learning journey, practise consistently and choose subjects that match your interests. Whether you are a student, graduate, working professional or complete beginner, exploring an it for beginners course can be a starting point for developing your technology knowledge.",
  },
  {
    type: "p",
    text: "With its focus on AI, Data and Python, Aptech Learning Whitefield's Zero to Hero initiative provides several ways to explore the first steps of technology learning. You do not have to be a technology expert to begin. You simply have to take the first step.",
  },
  {
    type: "cta",
    heading: "Start Your Zero to Hero Journey Today",
    text: "Explore the beginner learning opportunities, take the two-minute self-test or register for the available free webinar.",
    buttonText: "Visit Aptech Learning Whitefield",
    url: CTA_URL,
  },
];

const headings = articleContent.filter(
  (block): block is Extract<ArticleBlock, { type: "h2" }> =>
    block.type === "h2",
);

export default function ZeroToHeroArticle() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const renderBlock = (block: ArticleBlock, index: number) => {
    switch (block.type) {
      case "p":
        return <p key={index}>{renderLinkedText(block.text)}</p>;
      case "h2":
        return (
          <h2 id={block.id} key={index} className="scroll-mt-24">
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
              <li key={item}>{item}</li>
            ))}
          </List>
        );
      }
      case "table":
        return (
          <div className="my-6 overflow-x-auto" key={index}>
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr>
                  {block.headers.map((header) => (
                    <th key={header}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case "callout":
        return (
          <aside
            key={index}
            className="my-6 rounded-xl border-l-4 border-blue-600 bg-blue-50 p-5 text-slate-800"
          >
            {block.text}
          </aside>
        );
      case "cta":
        return (
          <aside
            key={index}
            className="my-10 rounded-2xl bg-slate-900 p-7 text-center text-white"
          >
            <h2>{block.heading}</h2>
            <p>{block.text}</p>
            <a
              href={block.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex rounded-lg bg-white px-5 py-3 font-semibold text-slate-900"
            >
              {block.buttonText}
            </a>
          </aside>
        );
    }
  };

  const relatedPosts = blog_posts
    .filter(
      (post) =>
        post.category === "IT Training" &&
        post.slug !== "zero-to-hero-ai-data-python-beginners",
    )
    .slice(0, 3);

  return (
    <article className="blog-article max-w-none text-slate-700">
      <details className="mb-6 rounded-xl border border-slate-200 p-4 lg:hidden">
        <summary className="cursor-pointer font-semibold">
          Table of contents
        </summary>
        <nav aria-label="Table of contents" className="mt-3">
          <ul>
            {headings.map(({ id, text }) => (
              <li key={id}>
                <a href={`#${id}`}>{text}</a>
              </li>
            ))}
          </ul>
        </nav>
      </details>
      <div className="space-y-6">{articleContent.map(renderBlock)}</div>

      <section aria-labelledby="faq-heading" className="mt-12">
        <h2 id="faq-heading">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {zeroToHeroFaqs.map((faq, index) => (
            <div key={faq.q} className="rounded-xl border border-slate-200 p-4">
              <button
                type="button"
                aria-expanded={openFaq === index}
                aria-controls={`zero-to-hero-faq-${index}`}
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full text-left font-semibold"
              >
                {faq.q}
              </button>
              <p
                id={`zero-to-hero-faq-${index}`}
                hidden={openFaq !== index}
                className="mt-3"
              >
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {relatedPosts.length > 0 && (
        <section className="mt-12" aria-labelledby="related-heading">
          <h2 id="related-heading">Related posts</h2>
          <ul>
            {relatedPosts.map((post) => (
              <li key={post.id}>
                <Link to={`/blogs/${post.slug}${BLOG_UTM}`}>{post.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
