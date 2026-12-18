import { Link } from "react-router";
import { beginnerItSkillsFaqs } from "../lib/beginner-it-skills-faqs";

const BLOG_UTM = "?utm_source=website&utm_medium=blog&utm_campaign=organic";
const CAMPAIGN_URL = `https://course.aptechwhitefield.com/zero-to-hero/${BLOG_UTM}`;
const imageDirectory =
  "/assets/blog-images/a-beginner-guide-to choosing-skills/";

const targetKeywords = [
  "it for beginners course",
  "computer course for beginners",
  "basic computer course in whitefield",
  "python course in whitefield",
  "data science course in whitefield",
  "ai ml course in whitefield",
  "artificial intelligence course in bangalore",
  "computer institute in whitefield",
  "computer classes in whitefield",
  "it training institute near itpl",
];

const targetKeywordPattern = new RegExp(
  `\\b(${targetKeywords
    .sort((a, b) => b.length - a.length)
    .map((keyword) => keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")})\\b`,
  "gi",
);

const linkedPhrases: Record<string, string> = {
  "it for beginners course": CAMPAIGN_URL,
  "computer course for beginners": CAMPAIGN_URL,
  "python course in whitefield": CAMPAIGN_URL,
  "data science course in whitefield": CAMPAIGN_URL,
  "artificial intelligence course in bangalore": CAMPAIGN_URL,
  "zero to hero campaign page": CAMPAIGN_URL,
};

const linkedPhrasePattern = new RegExp(
  `(${Object.keys(linkedPhrases)
    .sort((a, b) => b.length - a.length)
    .map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")})`,
  "gi",
);

type ArticleBlock =
  | { type: "p" | "h2" | "h3"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; headers?: string[]; rows: string[][] }
  | {
      type: "image";
      src: string;
      alt: string;
      title: string;
      caption: string;
      linkText: string;
      width: number;
      height: number;
      loading?: "eager" | "lazy";
    }
  | { type: "cta"; text: string };

const articleContent: ArticleBlock[] = [
  {
    type: "p",
    text: "Technology is no longer limited to people who study computer science or work in software companies. Businesses across different industries use digital applications, programming, data and artificial intelligence in their everyday operations.",
  },
  {
    type: "p",
    text: "For someone considering a move into technology, the first challenge is often deciding what to learn.",
  },
  {
    type: "p",
    text: "Should you start with computer fundamentals? Is Python a good first programming language? What does data science involve? And how is artificial intelligence different from machine learning?",
  },
  {
    type: "p",
    text: "These subjects are connected, but they do not all serve the same purpose. Understanding their differences can help you make a more informed learning decision.",
  },
  {
    type: "p",
    text: "An it for beginners course can be a starting point for exploring technology concepts. However, before selecting a course, it is useful to understand the skills involved and identify which subject matches your current knowledge and interests.",
  },
  {
    type: "image",
    src: `${imageDirectory}choosing-first-it-skills-beginners.png`,
    alt: "Beginner exploring computer basics, Python, data science and artificial intelligence learning options.",
    title: "Choosing Your First Technology Skills",
    caption:
      "Understanding your interests and current skills is a useful first step when exploring IT.",
    linkText: "Explore beginner IT learning.",
    width: 1200,
    height: 630,
    loading: "eager",
  },
  { type: "h2", text: "Which IT Skills Should a Beginner Explore First?" },
  {
    type: "p",
    text: "Beginners should first assess their computer knowledge and learning goals. Those unfamiliar with computers can explore digital fundamentals. Learners interested in coding can consider Python, while people curious about information and patterns can explore data science. AI and machine learning are further areas to investigate once their basic concepts are understood.",
  },
  {
    type: "h2",
    text: "1. Start by Understanding Your Current Computer Skills",
  },
  {
    type: "p",
    text: "Before selecting a specialised technology subject, consider how comfortable you are with everyday computer tasks.",
  },
  {
    type: "p",
    text: "Being able to use a smartphone or browse the internet does not necessarily mean you understand how computer systems, files, applications and software work.",
  },
  {
    type: "p",
    text: "Computer fundamentals help build that understanding.",
  },
  { type: "h3", text: "What are computer fundamentals?" },
  {
    type: "p",
    text: "Computer fundamentals cover the basic concepts involved in using and understanding computers.",
  },
  { type: "p", text: "They may include:" },
  {
    type: "ul",
    items: [
      "Understanding hardware and software.",
      "Learning how operating systems work.",
      "Managing files and folders.",
      "Using common computer applications.",
      "Understanding internet and browser usage.",
      "Learning basic digital safety practices.",
      "Becoming familiar with common technology terminology.",
    ],
  },
  {
    type: "p",
    text: "A computer course for beginners may be relevant to learners who want to develop confidence with these concepts before exploring more specialised subjects.",
  },
  {
    type: "h3",
    text: "Who should consider starting with computer basics?",
  },
  {
    type: "table",
    headers: ["Learner background", "Why computer fundamentals may help"],
    rows: [
      ["School students", "Builds familiarity with computer-based learning"],
      ["College students", "Helps develop general digital knowledge"],
      [
        "Non-IT graduates",
        "Provides a foundation before exploring technical subjects",
      ],
      ["Working professionals", "Helps strengthen everyday computer skills"],
      [
        "Career explorers",
        "Offers an opportunity to assess their comfort with technology",
      ],
    ],
  },
  {
    type: "p",
    text: "If you are comparing a basic computer course in whitefield, review the actual topics, practical activities and expected starting level. Do not assume every course covers the same subjects.",
  },
  {
    type: "h2",
    text: "2. Explore Programming If You Enjoy Logic and Problem-Solving",
  },
  {
    type: "p",
    text: "Programming is the process of writing instructions that a computer can execute.",
  },
  {
    type: "p",
    text: "It is useful for people who enjoy logical thinking, solving problems and understanding how software works.",
  },
  {
    type: "p",
    text: "A beginner does not need to know several programming languages at the same time. It is often more practical to understand basic programming concepts before comparing different languages.",
  },
  { type: "h3", text: "What can you learn through Python?" },
  {
    type: "p",
    text: "Python is a programming language used in different areas of technology.",
  },
  { type: "p", text: "A beginner learning pathway may introduce:" },
  {
    type: "ol",
    items: [
      "Variables and data types.",
      "Operators and expressions.",
      "Conditional statements.",
      "Loops.",
      "Functions.",
      "Lists and dictionaries.",
      "Basic problem-solving exercises.",
    ],
  },
  {
    type: "image",
    src: `${imageDirectory}beginner-python-programming-practice.png`,
    alt: "Beginner practising Python programming on a laptop with handwritten coding notes.",
    title: "Practising Python Programming",
    caption:
      "Programming becomes clearer through writing, testing and understanding code.",
    linkText: "Explore Python learning.",
    width: 1200,
    height: 675,
  },
  {
    type: "p",
    text: "These concepts introduce how a programme receives information, processes it and produces an output.",
  },
  { type: "h3", text: "Why do beginners consider Python?" },
  {
    type: "p",
    text: "Python is commonly explored by beginners because its syntax is relatively readable. It is also used in areas such as automation, data analysis and machine learning.",
  },
  {
    type: "p",
    text: "A learner considering a python course in whitefield should check whether the course explains programming fundamentals, includes practice and is suitable for their current knowledge.",
  },
  {
    type: "h3",
    text: "What should you understand before learning Python?",
  },
  { type: "p", text: "You should be prepared to:" },
  {
    type: "ul",
    items: [
      "Follow step-by-step instructions.",
      "Think about problems logically.",
      "Practise writing and reading code.",
      "Understand that errors are part of programming.",
      "Spend time testing and correcting programmes.",
    ],
  },
  {
    type: "p",
    text: "You do not need to master advanced mathematics before exploring basic programming concepts. The level of mathematics required depends on the technical subject you pursue later.",
  },
  {
    type: "h2",
    text: "3. Explore Data Science If You Are Curious About Information",
  },
  {
    type: "p",
    text: "Businesses collect information from sales, customer interactions, websites, transactions and other activities.",
  },
  {
    type: "p",
    text: "Data science involves methods for examining information, identifying patterns and supporting decisions.",
  },
  {
    type: "p",
    text: "It is not simply about creating charts. It can involve understanding data, preparing it, analysing it and communicating findings.",
  },
  { type: "h3", text: "What does data science involve?" },
  {
    type: "table",
    rows: [
      [
        "Understanding data",
        "Identify what information represents and how it is organised.",
      ],
      [
        "Preparing data",
        "Review information for missing, duplicate or inconsistent values.",
      ],
      [
        "Analysing data",
        "Examine information to understand patterns and relationships.",
      ],
      [
        "Visualising data",
        "Use suitable charts and graphs to communicate findings.",
      ],
      [
        "Interpreting results",
        "Understand what the analysis shows and what it does not establish.",
      ],
    ],
  },
  { type: "h3", text: "Example: Understanding sales information" },
  {
    type: "p",
    text: "Imagine a retail business wants to understand its monthly sales.",
  },
  { type: "p", text: "It may examine:" },
  {
    type: "ul",
    items: [
      "Sales by product category.",
      "Changes in sales over time.",
      "Differences between store locations.",
      "Frequently purchased products.",
      "Customer purchasing patterns.",
    ],
  },
  {
    type: "p",
    text: "The purpose is to turn business information into findings that people can understand and use.",
  },
  {
    type: "image",
    src: `${imageDirectory}beginner-data-science-dataset-analysis.png`,
    alt: "Learner examining a retail dataset and chart while exploring data analysis.",
    title: "Exploring Data Through Analysis",
    caption:
      "Data analysis starts with understanding the information and asking useful questions.",
    linkText: "Explore data science learning.",
    width: 1200,
    height: 675,
  },
  { type: "h3", text: "Who may enjoy learning data science?" },
  { type: "p", text: "Data science may interest people who enjoy:" },
  {
    type: "ul",
    items: [
      "Working with information.",
      "Identifying patterns.",
      "Asking analytical questions.",
      "Understanding charts and trends.",
      "Combining programming with problem-solving.",
    ],
  },
  {
    type: "p",
    text: "If you are evaluating a data science course in whitefield, check whether its learning content introduces data concepts, preparation, analysis and visualisation. Also verify the actual tools and topics included before enrolling.",
  },
  {
    type: "h2",
    text: "4. Understand Artificial Intelligence and Machine Learning",
  },
  {
    type: "p",
    text: "Artificial intelligence is an area of technology concerned with building systems that can perform tasks associated with aspects of human intelligence.",
  },
  {
    type: "p",
    text: "Examples of such tasks include recognising patterns, processing language, identifying objects and generating responses.",
  },
  {
    type: "p",
    text: "Machine learning is one area within AI. It focuses on methods that allow systems to identify patterns from data.",
  },
  {
    type: "h3",
    text: "What is the difference between AI and machine learning?",
  },
  {
    type: "table",
    headers: ["Concept", "Meaning", "Simple example"],
    rows: [
      [
        "Artificial Intelligence",
        "Broader field of intelligent computer systems",
        "A system that responds to questions",
      ],
      [
        "Machine Learning",
        "Methods that allow systems to learn patterns from data",
        "A model identifying patterns in transaction records",
      ],
      [
        "Data Science",
        "Working with data to generate insights",
        "Analysing monthly sales information",
      ],
      [
        "Python",
        "A programming language used in different technical areas",
        "Writing code to process a dataset",
      ],
    ],
  },
  {
    type: "image",
    src: `${imageDirectory}ai-machine-learning-data-relationship.png`,
    alt: "Educational diagram showing the relationship between artificial intelligence, machine learning and data.",
    title: "Understanding AI and Machine Learning",
    caption:
      "AI, machine learning and data science are connected, but they describe different concepts.",
    linkText: "Explore AI and machine learning.",
    width: 1200,
    height: 675,
  },
  { type: "h3", text: "Should beginners start directly with AI?" },
  {
    type: "p",
    text: "Beginners can explore AI concepts without immediately learning advanced technical methods.",
  },
  {
    type: "p",
    text: "However, understanding computer fundamentals, programming logic and basic data concepts can make deeper AI learning easier to follow.",
  },
  {
    type: "p",
    text: "When evaluating an ai ml course in whitefield, check the actual course requirements and whether the learning content is appropriate for your current level.",
  },
  {
    type: "p",
    text: "Similarly, people searching for an artificial intelligence course in bangalore should compare the subject coverage, practical components, expected prior knowledge and learning support.",
  },
  {
    type: "p",
    text: "Do not choose an AI programme only because the subject is popular. Understand what you will actually study.",
  },
  { type: "h2", text: "5. Compare the Main IT Learning Directions" },
  {
    type: "p",
    text: "Once you understand the basic concepts, compare the subjects based on what you enjoy doing.",
  },
  {
    type: "table",
    headers: ["Learning area", "Main focus", "May interest learners who enjoy"],
    rows: [
      [
        "Computer Fundamentals",
        "Understanding computers and digital tools",
        "Practical computer use",
      ],
      [
        "Python Programming",
        "Writing instructions and solving problems through code",
        "Logic and programming",
      ],
      [
        "Data Science",
        "Analysing and interpreting information",
        "Data and patterns",
      ],
      [
        "Artificial Intelligence",
        "Understanding intelligent systems and applications",
        "Emerging technology and problem-solving",
      ],
      [
        "Machine Learning",
        "Understanding how systems learn patterns from data",
        "Models, data and experimentation",
      ],
    ],
  },
  { type: "h3", text: "How do you identify a suitable starting point?" },
  { type: "p", text: "Use these questions to reflect on your interests." },
  {
    type: "ul",
    items: [
      "Do you want to become more comfortable using computers?",
      "Are you interested in writing code?",
      "Do you enjoy examining information and finding patterns?",
      "Are you curious about how AI applications work?",
      "Do you prefer practical computer tasks or analytical problem-solving?",
    ],
  },
  {
    type: "p",
    text: "Your answers can help you identify which subject to explore first. They are not a substitute for checking the actual course structure or entry requirements.",
  },
  {
    type: "image",
    src: `${imageDirectory}compare-it-learning-interests-beginners.png`,
    alt: "Comparison of computer fundamentals, Python programming, data science and artificial intelligence learning interests.",
    title: "Compare Different IT Learning Interests",
    caption:
      "Different technology subjects involve different skills and ways of thinking.",
    linkText: "Explore the Zero to Hero learning journey.",
    width: 1200,
    height: 675,
  },
  {
    type: "h2",
    text: "6. What Should You Check Before Choosing an IT Course?",
  },
  {
    type: "p",
    text: "Understanding a subject is only one part of selecting a course. You should also evaluate the actual programme and the learning environment.",
  },
  { type: "h3", text: "Course-selection checklist" },
  {
    type: "table",
    headers: ["What to check", "Questions to ask"],
    rows: [
      ["Course content", "What subjects and topics are covered?"],
      [
        "Entry level",
        "Is it designed for beginners or learners with prior knowledge?",
      ],
      [
        "Learning method",
        "Are concepts explained through demonstrations and practice?",
      ],
      ["Practical activities", "What exercises or projects are included?"],
      ["Trainer support", "What guidance is available during learning?"],
      ["Duration", "How long does the programme take?"],
      ["Fees", "What is the total fee and what does it include?"],
      ["Next steps", "What further learning options are available?"],
    ],
  },
  {
    type: "p",
    text: "These details should be confirmed directly with the institute. Course structures, fees and eligibility requirements can differ.",
  },
  { type: "h3", text: "How to evaluate a local learning institute" },
  {
    type: "p",
    text: "If you are looking for a computer institute in whitefield, compare the institute's course information, teaching approach, facilities and available learner support.",
  },
  {
    type: "p",
    text: "If you are searching for computer classes in whitefield, also check the class format, schedule and whether the teaching level matches your experience.",
  },
  {
    type: "p",
    text: "For people comparing an it training institute near itpl, location may be convenient, but it should not be the only deciding factor. Course suitability and learning support matter too.",
  },
  {
    type: "h2",
    text: "7. Explore Beginner Learning Options at Aptech Learning Whitefield",
  },
  {
    type: "p",
    text: "Choosing a technology subject becomes easier when you understand your current level and the areas you want to explore.",
  },
  {
    type: "p",
    text: "Aptech Learning Whitefield's Zero to Hero campaign is positioned around AI, Data and Python for beginner learners.",
  },
  { type: "p", text: "The campaign page provides access to:" },
  {
    type: "ul",
    items: [
      "A free webinar.",
      "A two-minute self-test.",
      "A free seven-day WhatsApp challenge.",
      "Demo Day.",
      "Beginner resources.",
      "Career counselling.",
    ],
  },
  {
    type: "p",
    text: "These are the activities identified on the campaign page. Check the page for the current details, participation conditions and availability.",
  },
  {
    type: "p",
    text: "Before choosing a learning programme, use the available resources to understand your interests and discuss your learning requirements through the counselling option.",
  },
  { type: "h2", text: "Conclusion" },
  {
    type: "p",
    text: "Choosing an IT subject is easier when you understand what each area involves.",
  },
  {
    type: "p",
    text: "Computer fundamentals help you become familiar with digital systems. Python introduces programming concepts. Data science focuses on understanding information, while artificial intelligence explores systems that perform intelligent tasks.",
  },
  {
    type: "p",
    text: "An it for beginners course can provide a starting point for exploring these areas, but the right choice depends on your current knowledge, interests and learning objectives.",
  },
  {
    type: "p",
    text: "Take time to compare course content, starting requirements, practical learning and available support before making a decision.",
  },
  {
    type: "p",
    text: "If you are exploring beginner technology learning in Whitefield, visit Aptech Learning Whitefield's Zero to Hero campaign page to review the available learning resources and counselling options.",
  },
  {
    type: "p",
    text: "Not sure which technology subject to explore first?",
  },
  {
    type: "p",
    text: "Start by understanding your interests and reviewing the available beginner learning resources.",
  },
  {
    type: "cta",
    text: "Book a Free Consultation with Aptech Learning Whitefield today!",
  },
];

function renderKeywordText(text: string) {
  const keywords = new Set(targetKeywords);

  return text
    .split(targetKeywordPattern)
    .map((part, index) =>
      keywords.has(part.toLowerCase()) ? (
        <strong key={`${part}-${index}`}>{part}</strong>
      ) : (
        part
      ),
    );
}

function renderLinkedText(text: string) {
  return text.split(linkedPhrasePattern).map((part, index) => {
    const destination = linkedPhrases[part.toLowerCase()];
    if (!destination) return renderKeywordText(part);

    const content = renderKeywordText(part);
    return destination.startsWith("http") ? (
      <a
        key={`${part}-${index}`}
        href={destination}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-blue-700 underline"
      >
        {content}
      </a>
    ) : (
      <Link
        key={`${part}-${index}`}
        to={destination}
        className="font-semibold text-blue-700 underline"
      >
        {content}
      </Link>
    );
  });
}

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
            {block.headers && (
              <thead>
                <tr>
                  {block.headers.map((header) => (
                    <th key={header} className="border-b border-slate-200 p-3">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={`${row[0]}-${rowIndex}`}>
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
          <a
            href={CAMPAIGN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={block.linkText}
          >
            <img
              src={block.src}
              alt={block.alt}
              title={block.title}
              loading={block.loading ?? "lazy"}
              width={block.width}
              height={block.height}
              className="h-auto w-full rounded-xl"
            />
          </a>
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
    case "cta":
      return (
        <a
          key={index}
          href={CAMPAIGN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-lg bg-blue-700 px-5 py-3 font-semibold !text-white !no-underline"
        >
          {block.text}
        </a>
      );
  }
}

export default function BeginnerGuideChoosingItSkillsArticle() {
  return (
    <article className="blog-article max-w-none text-slate-700">
      <div className="space-y-6">{articleContent.map(renderBlock)}</div>

      <section
        aria-labelledby="beginner-it-skills-faq-heading"
        className="mt-12"
      >
        <h2 id="beginner-it-skills-faq-heading">FAQs</h2>
        <div className="space-y-3">
          {beginnerItSkillsFaqs.map((faq) => (
            <details
              key={faq.q}
              className="rounded-xl border border-slate-200 p-4"
            >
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
