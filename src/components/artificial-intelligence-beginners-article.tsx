import { Link } from "react-router";
import { artificialIntelligenceBeginnersFaqs } from "../lib/artificial-intelligence-beginners-faqs";

const BLOG_UTM = "?utm_source=website&utm_medium=blog&utm_campaign=organic";
const CAMPAIGN_URL = `https://course.aptechwhitefield.com/zero-to-hero/${BLOG_UTM}`;
const CAMPAIGN_URL_TEXT = "https://course.aptechwhitefield.com/zero-to-hero/";
const imageDirectory = "/assets/blog-images/artificial-intelligence_pic/";

const internalLinks: Record<string, string> = {
  "artificial intelligence course in bangalore": `/courses/ai-machine-learning${BLOG_UTM}`,
  "ai ml course in whitefield": `/courses/ai-machine-learning${BLOG_UTM}`,
  "basic computer course in whitefield": `/courses${BLOG_UTM}`,
  "computer course for beginners": `/courses${BLOG_UTM}`,
  "it for beginners course": `/courses${BLOG_UTM}`,
  "which computer course is best after 12th": `/blogs/which-computer-course-is-best-after-12th-guide${BLOG_UTM}`,
  "computer institute in whitefield": `/contact${BLOG_UTM}`,
  "computer training institute in whitefield bangalore": `/contact${BLOG_UTM}`,
  "computer classes in whitefield": `/courses${BLOG_UTM}`,
  "it training institute near itpl": `/contact${BLOG_UTM}`,
};

const externalLinks: Record<string, string> = {
  "zero to hero campaign": CAMPAIGN_URL,
  [CAMPAIGN_URL_TEXT]: CAMPAIGN_URL,
};

const linkTargets = { ...internalLinks, ...externalLinks };
const linkedPhrases = new RegExp(
  `(${Object.keys(linkTargets)
    .sort((a, b) => b.length - a.length)
    .map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")})`,
  "gi",
);

function renderLinkedText(text: string) {
  return text.split(linkedPhrases).map((part, index) => {
    const destination =
      linkTargets[part.toLowerCase()] ??
      (part === CAMPAIGN_URL_TEXT ? CAMPAIGN_URL : undefined);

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
  | { type: "p" | "h2" | "h3"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | {
      type: "image";
      src: string;
      alt: string;
      title: string;
      caption: string;
      linkText: string;
      height?: number;
      loading?: "eager" | "lazy";
    };

const articleContent: ArticleBlock[] = [
  { type: "h2", text: "Introduction" },
  {
    type: "p",
    text: "Artificial intelligence is becoming part of everyday life. From voice assistants and recommendation systems to language tools and automated customer support, AI is influencing how people search for information, communicate and complete tasks.",
  },
  {
    type: "p",
    text: "For students, graduates and working professionals, this creates an important question: where should a beginner start?",
  },
  {
    type: "p",
    text: "You do not need to understand every technical concept before exploring artificial intelligence. A better approach is to build your understanding step by step. Start with basic computer knowledge, learn how data is used, understand simple programming concepts and gradually explore how AI systems identify patterns and generate outputs.",
  },
  {
    type: "p",
    text: "If you are exploring an artificial intelligence course in bangalore, this guide explains the fundamentals, beginner requirements and practical considerations that can help you choose a learning direction.",
  },
  {
    type: "image",
    src: `${imageDirectory}artificial-intelligence-for-beginners-bangalore.png`,
    alt: "Beginner exploring artificial intelligence applications on a laptop.",
    title: "Artificial Intelligence for Beginners",
    caption:
      "AI is already part of many digital experiences, from language tools to online recommendations.",
    linkText: "Explore beginner AI learning.",
    height: 630,
    loading: "eager",
  },
  {
    type: "h2",
    text: "What Should Beginners Know About Artificial Intelligence?",
  },
  {
    type: "p",
    text: "Artificial intelligence is a field of technology focused on creating systems that perform tasks commonly associated with human intelligence, such as recognising patterns, understanding language and making predictions. Beginners can start by understanding basic computer operations, data, programming concepts and everyday AI applications before progressing to more technical topics.",
  },
  { type: "h2", text: "1. What Is Artificial Intelligence?" },
  {
    type: "p",
    text: "Artificial intelligence, commonly called AI, refers to computer systems designed to perform tasks that normally require human-like cognitive abilities. These tasks may include:",
  },
  {
    type: "ul",
    items: [
      "Understanding written or spoken language.",
      "Identifying objects in images.",
      "Recognising patterns in information.",
      "Making recommendations.",
      "Generating text or other content.",
      "Supporting decisions using data.",
    ],
  },
  {
    type: "p",
    text: "AI does not mean that a computer thinks exactly like a human. AI systems process information using programmed methods, models and data to produce outputs.",
  },
  { type: "h3", text: "Simple example" },
  {
    type: "p",
    text: "Imagine an online shopping platform that recommends products. The system may examine product categories, browsing activity and previous interactions to identify patterns. It then uses those patterns to recommend products that may be relevant.",
  },
  {
    type: "p",
    text: "This is one example of how AI-related technologies can support digital services.",
  },
  { type: "h2", text: "2. Where Do We See AI in Everyday Life?" },
  {
    type: "p",
    text: "You may already interact with AI without consciously recognising it.",
  },
  {
    type: "table",
    headers: ["Everyday Application", "How AI May Be Used"],
    rows: [
      ["Voice assistants", "Interpreting spoken requests"],
      ["Email services", "Identifying possible spam"],
      ["Shopping platforms", "Recommending products"],
      ["Navigation applications", "Estimating routes and travel conditions"],
      ["Translation tools", "Processing and translating language"],
      ["Customer support", "Responding to common questions"],
      ["Image applications", "Recognising or categorising visual content"],
    ],
  },
  {
    type: "p",
    text: "These examples show that AI is not limited to research laboratories or large technology companies. It is used in different digital environments.",
  },
  {
    type: "h2",
    text: "3. Understanding AI, Machine Learning and Deep Learning",
  },
  {
    type: "p",
    text: "People often use AI, machine learning and deep learning as if they mean exactly the same thing. They are related, but they describe different levels of technology.",
  },
  { type: "h3", text: "Artificial Intelligence" },
  {
    type: "p",
    text: "AI is the broader field concerned with building systems that can perform tasks associated with intelligent behaviour.",
  },
  { type: "h3", text: "Machine Learning" },
  {
    type: "p",
    text: "Machine learning is an area within AI. It involves methods that allow computer systems to identify patterns from data and use those patterns to make predictions or decisions.",
  },
  { type: "h3", text: "Deep Learning" },
  {
    type: "p",
    text: "Deep learning is a specialised area of machine learning that uses multi-layered neural networks to learn patterns from data.",
  },
  { type: "p", text: "A simple way to understand the relationship:" },
  {
    type: "table",
    headers: ["Concept", "Meaning"],
    rows: [
      ["Artificial Intelligence", "The broader field"],
      ["Machine Learning", "A method within AI that learns patterns from data"],
      [
        "Deep Learning",
        "A specialised machine learning approach using neural networks",
      ],
    ],
  },
  {
    type: "image",
    src: `${imageDirectory}ai-machine-learning-deep-learning-relationship.png`,
    alt: "Diagram showing deep learning within machine learning and machine learning within artificial intelligence.",
    title: "Relationship Between AI, Machine Learning and Deep Learning",
    caption:
      "Deep learning is a specialised part of machine learning, which sits within the broader field of AI.",
    linkText: "Explore AI and data learning.",
  },
  {
    type: "p",
    text: "Understanding this relationship gives beginners a useful foundation before exploring technical AI topics.",
  },
  {
    type: "h2",
    text: "4. What Skills Should a Beginner Learn Before Studying AI?",
  },
  {
    type: "p",
    text: "You do not need to master advanced mathematics or programming before becoming interested in AI. However, some foundational skills can make the learning process easier.",
  },
  { type: "h3", text: "Basic computer knowledge" },
  { type: "p", text: "Start by becoming comfortable with:" },
  {
    type: "ul",
    items: [
      "Using a computer and operating system.",
      "Managing files and folders.",
      "Browsing the internet safely.",
      "Using documents and spreadsheets.",
      "Installing and opening software where appropriate.",
    ],
  },
  {
    type: "p",
    text: "Someone searching for a basic computer course in whitefield may be looking for this kind of foundation before progressing to specialised technology subjects.",
  },
  { type: "h3", text: "Logical thinking" },
  {
    type: "p",
    text: "AI-related learning often involves understanding problems and breaking them into smaller steps. Practising logical reasoning can help you approach technical tasks systematically.",
  },
  { type: "h3", text: "Data awareness" },
  {
    type: "p",
    text: "Many AI systems depend on data. Learn what data looks like, how it is organised and why quality matters.",
  },
  { type: "h3", text: "Programming fundamentals" },
  {
    type: "p",
    text: "Programming helps learners understand how instructions are given to computers. Python is one language commonly used in data and AI learning environments, although the right starting sequence depends on the programme.",
  },
  {
    type: "p",
    text: "A computer course for beginners or an it for beginners course may be relevant when you need to establish general technology familiarity before exploring advanced topics.",
  },
  { type: "h2", text: "5. How Does AI Use Data?" },
  {
    type: "p",
    text: "Data is an important part of many AI systems. It provides information that can be analysed to identify patterns.",
  },
  {
    type: "p",
    text: "Consider a simple example: a collection of house records containing details such as location, size and number of rooms. A machine learning model may use relevant historical data to identify relationships between these factors and house prices. It can then estimate a possible price for another property.",
  },
  { type: "p", text: "A simplified learning process looks like this:" },
  {
    type: "ol",
    items: [
      "Collect relevant data.",
      "Organise and review the data.",
      "Identify patterns and relationships.",
      "Train a suitable model.",
      "Evaluate how well the model performs.",
      "Use the model carefully for a relevant task.",
    ],
  },
  {
    type: "p",
    text: "The quality and suitability of data matter. Incomplete, inaccurate or unrepresentative information can lead to unreliable results.",
  },
  { type: "h2", text: "6. What Can Beginners Do with AI Knowledge?" },
  {
    type: "p",
    text: "AI knowledge can help learners understand and work with technology in different contexts. The specific opportunities depend on the skills they develop and the level of technical experience they gain.",
  },
  {
    type: "p",
    text: "Examples of areas where AI concepts are used include:",
  },
  {
    type: "ul",
    items: [
      "Data analysis: Identifying patterns in structured information.",
      "Business automation: Supporting repetitive digital processes.",
      "Language technology: Processing and generating human language.",
      "Image recognition: Analysing visual information.",
      "Recommendation systems: Suggesting relevant content or products.",
      "Predictive analysis: Estimating possible outcomes from historical information.",
    ],
  },
  {
    type: "p",
    text: "Learning the fundamentals does not automatically make someone an AI specialist. Practical experience, technical depth and continued learning are important.",
  },
  {
    type: "h2",
    text: "7. Is Artificial Intelligence Suitable for Students and Non-IT Learners?",
  },
  {
    type: "p",
    text: "AI can be explored by learners from different educational backgrounds. The starting point should depend on their current knowledge and learning goals.",
  },
  { type: "h3", text: "Students after Class 12" },
  {
    type: "p",
    text: "Students may be comparing technology options and asking which computer course is best after 12th. The answer depends on their interests, academic background and the kind of work they want to explore. Someone interested in logical problem-solving, data and technology may wish to investigate AI and related subjects.",
  },
  { type: "h3", text: "Graduates from non-IT backgrounds" },
  {
    type: "p",
    text: "Non-IT graduates can begin by understanding basic computer concepts, data and programming. They should avoid assuming that they must learn every advanced topic immediately.",
  },
  { type: "h3", text: "Working professionals" },
  {
    type: "p",
    text: "Professionals may explore AI to understand how automation, data and intelligent applications relate to their current industry.",
  },
  {
    type: "p",
    text: "The important point is to choose a learning path that matches your starting level rather than selecting a course only because AI is popular.",
  },
  {
    type: "h2",
    text: "8. How to Choose an AI Learning Programme in Bangalore",
  },
  {
    type: "p",
    text: "Before selecting an artificial intelligence course in bangalore, compare the learning experience rather than relying only on the course title. Use the following checklist:",
  },
  {
    type: "table",
    headers: ["What to Check", "Questions to Ask"],
    rows: [
      ["Beginner suitability", "Does the programme explain prerequisites clearly?"],
      ["Learning sequence", "Are foundational topics introduced before advanced concepts?"],
      ["Practical learning", "Are there exercises or projects to apply concepts?"],
      ["Programming requirements", "Which programming knowledge is expected?"],
      ["Data fundamentals", "Does the learning path explain data concepts?"],
      ["Trainer support", "Who explains the technical topics?"],
      ["Course details", "Are duration, fees and syllabus clearly documented?"],
      ["Learning outcomes", "Are the expected outcomes realistic and clearly explained?"],
    ],
  },
  {
    type: "p",
    text: "If you are comparing an ai ml course in whitefield, ask the provider to explain exactly what AI and machine learning topics are included. Do not assume that every programme with an AI-related name covers the same material.",
  },
  {
    type: "h2",
    text: "9. Finding a Suitable Learning Environment in Whitefield",
  },
  {
    type: "p",
    text: "Location can be an important consideration when comparing technology education options. Learners searching for a computer institute in whitefield may want to understand the available learning formats, programme details and support before enrolling.",
  },
  {
    type: "p",
    text: "You may also encounter searches such as computer training institute in whitefield bangalore, computer classes in whitefield and it training institute near itpl when exploring nearby learning options.",
  },
  { type: "p", text: "Rather than choosing based on location alone, consider:" },
  {
    type: "ul",
    items: [
      "Whether the programme matches your current skill level.",
      "Whether the course structure is explained clearly.",
      "Whether practical learning is included.",
      "Whether the schedule suits your availability.",
      "Whether the provider can explain the learning outcomes.",
      "Whether you can ask questions before making a decision.",
    ],
  },
  {
    type: "p",
    text: "Aptech Learning Whitefield provides the context for exploring technology learning options through its Zero to Hero campaign. Review the current programme information directly before deciding whether it matches your requirements.",
  },
  {
    type: "image",
    src: `${imageDirectory}beginner-artificial-intelligence-learning-roadmap.png`,
    alt: "Five-stage beginner roadmap from computer fundamentals to introductory artificial intelligence concepts.",
    title: "Beginner AI Learning Roadmap",
    caption:
      "Build foundational skills first, then progress towards data, programming and AI concepts.",
    linkText: "Explore the Zero to Hero learning journey.",
  },
  { type: "h2", text: "10. How Can You Start Learning AI?" },
  {
    type: "p",
    text: "A beginner does not need to study everything at once. A gradual approach can make the subject easier to understand.",
  },
  { type: "h3", text: "Step 1: Understand computer fundamentals" },
  {
    type: "p",
    text: "Become comfortable with everyday computer operations, files, software and online tools.",
  },
  { type: "h3", text: "Step 2: Explore basic logic" },
  {
    type: "p",
    text: "Practise breaking everyday problems into clear steps. This builds a useful foundation for programming.",
  },
  { type: "h3", text: "Step 3: Understand data" },
  {
    type: "p",
    text: "Learn how information is collected, organised and interpreted. Try working with a small spreadsheet.",
  },
  { type: "h3", text: "Step 4: Explore programming" },
  {
    type: "p",
    text: "Understand how programming instructions work. If Python is part of your learning path, begin with basic syntax and simple exercises.",
  },
  { type: "h3", text: "Step 5: Explore AI concepts" },
  {
    type: "p",
    text: "Learn what machine learning does, how models use data and why outputs need evaluation.",
  },
  { type: "h3", text: "Step 6: Practise responsibly" },
  {
    type: "p",
    text: "Use sample datasets and beginner exercises. Be careful with personal information, confidential documents and AI-generated answers. Always review outputs rather than assuming they are correct.",
  },
  {
    type: "image",
    src: `${imageDirectory}beginner-practising-artificial-intelligence-concepts.png`,
    alt: "Beginner practising data and programming concepts on a laptop.",
    title: "Practising AI Fundamentals",
    caption:
      "Small, practical exercises can help beginners connect computer knowledge, data and programming concepts.",
    linkText: "Start exploring beginner learning resources.",
  },
  { type: "h2", text: "Conclusion" },
  {
    type: "p",
    text: "Artificial intelligence is a broad and evolving field, but beginners can approach it through a structured learning process. Understanding computer fundamentals, logical thinking, data and programming can make more advanced concepts easier to explore.",
  },
  {
    type: "p",
    text: "If you are considering an artificial intelligence course in bangalore, take time to understand the programme structure, prerequisites, practical learning opportunities and expected outcomes before making a decision. The right starting point is not necessarily the most advanced course. It is the learning path that matches your current knowledge and helps you build the next skill with confidence.",
  },
  {
    type: "p",
    text: "Interested in understanding AI, data and programming from the beginning? Explore the Aptech Learning Whitefield Zero to Hero campaign to review the available beginner resources and learning information.",
  },
  {
    type: "p",
    text: "Interested in understanding AI, data and programming from the beginning? Explore the Aptech Learning Whitefield Zero to Hero campaign to review the available beginner resources and learning information.",
  },
  {
    type: "p",
    text: `Start here: ${CAMPAIGN_URL_TEXT}`,
  },
  {
    type: "p",
    text: "Review the programme details and choose your next learning step based on your interests and current skill level.",
  },
];

function renderBlock(block: ArticleBlock, index: number) {
  switch (block.type) {
    case "p":
      return <p key={index}>{renderLinkedText(block.text)}</p>;
    case "h2":
      return <h2 key={index}>{block.text}</h2>;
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
                      {renderLinkedText(cell)}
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
          <a
            href={CAMPAIGN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm font-semibold text-blue-700 underline"
          >
            {block.linkText}
          </a>
        </figure>
      );
  }
}

export default function ArtificialIntelligenceBeginnersArticle() {
  return (
    <article className="blog-article max-w-none text-slate-700">
      <div className="space-y-6">{articleContent.map(renderBlock)}</div>

      <section aria-labelledby="ai-beginners-faq-heading" className="mt-12">
        <h2 id="ai-beginners-faq-heading">FAQs</h2>
        <div className="space-y-3">
          {artificialIntelligenceBeginnersFaqs.map((faq) => (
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
