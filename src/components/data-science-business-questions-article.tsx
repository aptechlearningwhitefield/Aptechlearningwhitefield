import { Link } from "react-router";
import { dataScienceBusinessQuestionsFaqs } from "../lib/data-science-business-questions-faqs";

const BLOG_UTM = "?utm_source=website&utm_medium=blog&utm_campaign=organic";
const CAMPAIGN_URL = `https://course.aptechwhitefield.com/zero-to-hero/${BLOG_UTM}`;
const DATA_SCIENCE_COURSE_URL = `/courses/data-science${BLOG_UTM}`;
const imageDirectory =
  "/assets/blog-images/how-data-science-helps answer-business questions/";

function ArticleImage({
  src,
  alt,
  title,
  caption,
  height = 675,
  loading = "lazy",
  linkText,
}: {
  src: string;
  alt: string;
  title: string;
  caption: string;
  height?: number;
  loading?: "eager" | "lazy";
  linkText: string;
}) {
  return (
    <figure className="my-8">
      <Link to={CAMPAIGN_URL} aria-label={linkText} className="block">
        <img
          src={`${imageDirectory}${src}`}
          alt={alt}
          title={title}
          loading={loading}
          width={1200}
          height={height}
          className="block h-auto w-full rounded-xl"
        />
      </Link>
      <figcaption className="mt-2 text-sm text-slate-500">{caption}</figcaption>
    </figure>
  );
}

function DataTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="border border-slate-300 bg-slate-100 px-3 py-2 font-semibold text-slate-900"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={`${row[0]}-${rowIndex}`}>
              {row.map((cell, cellIndex) =>
                cellIndex === 0 ? (
                  <th
                    key={`${rowIndex}-${cellIndex}`}
                    scope="row"
                    className="border border-slate-300 px-3 py-2 font-semibold"
                  >
                    {cell}
                  </th>
                ) : (
                  <td
                    key={`${rowIndex}-${cellIndex}`}
                    className="border border-slate-300 px-3 py-2"
                  >
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function DataScienceBusinessQuestionsArticle() {
  return (
    <article className="blog-article max-w-none text-left text-slate-700">
      <p>
        Businesses collect information through sales, customer interactions,
        websites, transactions and everyday operations. But collecting
        information is only the beginning.
      </p>
      <p>
        The more important question is what that information can help us
        understand.
      </p>
      <p>
        For example, a retailer may have thousands of sales records. A school
        may maintain student attendance information. An online business may
        collect website activity data. Each dataset contains information, but
        understanding what it means requires careful analysis.
      </p>
      <p>This is where data science becomes useful.</p>
      <p>
        Data science brings together data preparation, analytical methods,
        programming and visualisation to help people investigate questions and
        interpret information.
      </p>
      <p>
        For learners exploring a{" "}
        <Link
          to={DATA_SCIENCE_COURSE_URL}
          className="font-semibold text-blue-700 underline"
        >
          data science course in whitefield
        </Link>
        , understanding how data science is applied to real questions can
        provide a clearer picture of the subject than simply memorising
        technical definitions.
      </p>
      <p>
        This article explains how data science can help turn business questions
        into structured analytical tasks.
      </p>

      <ArticleImage
        src="data-science-business-question-analysis.png"
        alt="Learner examining business records and charts to understand data science."
        title="From Business Questions to Data Analysis"
        caption="Data science begins with a question and the information needed to investigate it."
        height={630}
        loading="eager"
        linkText="Explore data science learning."
      />

      <h2>How Does Data Science Help Answer Business Questions?</h2>
      <p>
        Data science helps people investigate business questions by collecting
        relevant information, preparing datasets, analysing patterns and
        communicating findings through suitable visualisations. For example, a
        retailer can examine sales records to understand product performance or
        changes over time. The results support informed discussion, but they do
        not automatically establish the cause of every observed trend.
      </p>

      <h2>1. Why Do Businesses Need More Than Just Data?</h2>
      <p>
        Having information does not automatically mean that a business
        understands its performance.
      </p>
      <p>
        Consider a business that records daily sales. It may know the total
        amount sold, but that number alone does not explain everything.
      </p>
      <p>The business may also want to understand:</p>
      <ul>
        <li>Which products contribute most to sales?</li>
        <li>Are sales changing over time?</li>
        <li>Which categories show different patterns?</li>
        <li>Are there differences between locations?</li>
        <li>Which questions require further investigation?</li>
      </ul>
      <p>These are analytical questions.</p>
      <p>
        Data science provides methods for examining relevant information and
        exploring possible answers.
      </p>

      <h3>From a business question to an analytical task</h3>
      <DataTable
        headers={["Business question", "Information that may help"]}
        rows={[
          [
            "Which products sell more frequently?",
            "Product-level sales records",
          ],
          ["How are sales changing?", "Sales records across different periods"],
          [
            "Which categories perform differently?",
            "Category and transaction information",
          ],
          [
            "Where do customers interact with a business?",
            "Relevant customer interaction records",
          ],
          [
            "Are there unusual values in the dataset?",
            "Historical records and data-quality checks",
          ],
        ]}
      />
      <p>
        The information required depends on the question. Not every dataset can
        answer every business question.
      </p>

      <h2>2. Start with the Right Question Before Analysing Data</h2>
      <p>
        A common mistake when working with data is starting with a chart or
        spreadsheet before deciding what needs to be understood.
      </p>
      <p>A better approach is to define the question first.</p>
      <p>
        For example, imagine a retail business wants to understand why sales
        figures differ between two months.
      </p>
      <p>
        Instead of immediately creating multiple charts, the analyst should
        clarify:
      </p>
      <ol>
        <li>Which months are being compared?</li>
        <li>Are the same product categories included?</li>
        <li>Are the records complete?</li>
        <li>
          Is the comparison based on total sales or the number of transactions?
        </li>
        <li>Are there other factors that need to be considered?</li>
      </ol>
      <p>These questions help define the scope of the analysis.</p>

      <h3>How to frame an analytical question</h3>
      <p>A useful analytical question should be:</p>
      <ul>
        <li>Specific enough to investigate.</li>
        <li>Connected to a real information need.</li>
        <li>Supported by relevant data.</li>
        <li>Clear about what is being compared.</li>
        <li>
          Open to further investigation if the available data is insufficient.
        </li>
      </ul>

      <h3>Example: A retail sales question</h3>
      <p>Broad question: How is the business performing?</p>
      <p>
        More focused question: How did monthly sales differ across the product
        categories recorded during the selected period?
      </p>
      <p>
        The second question is easier to translate into a data-analysis task
        because it identifies the information and comparison required.
      </p>

      <h2>3. Understand the Data Before Drawing Conclusions</h2>
      <p>
        After defining the question, the next step is understanding the
        available dataset.
      </p>
      <p>
        A dataset is an organised collection of information. It may be arranged
        in rows and columns, with each row representing an observation and each
        column representing a field.
      </p>
      <p>For example, a retail transaction dataset may contain:</p>
      <DataTable
        headers={[
          "Transaction ID",
          "Product Category",
          "Quantity",
          "Transaction Date",
        ]}
        rows={[
          ["T001", "Electronics", "2", "10-11-2026"],
          ["T002", "Stationery", "5", "11-11-2026"],
          ["T003", "Home Products", "1", "12-11-2026"],
          ["T004", "Electronics", "3", "13-11-2026"],
        ]}
      />
      <ArticleImage
        src="understanding-data-science-dataset-structure.png"
        alt="Example dataset showing transaction records arranged into rows and columns."
        title="Understanding Dataset Structure"
        caption="Knowing what each field represents is an important step before analysing information."
        linkText="Explore data science fundamentals."
      />
      <p>These are illustrative records, not actual business data.</p>

      <h3>What should you examine in a dataset?</h3>
      <ol>
        <li>
          <strong>Column meanings</strong> — Understand what each field
          represents.
        </li>
        <li>
          <strong>Data types</strong> — Identify whether the information is
          text, numerical, date-based or another type.
        </li>
        <li>
          <strong>Missing values</strong> — Check whether some records lack
          required information.
        </li>
        <li>
          <strong>Duplicate records</strong> — Identify whether repeated entries
          are genuine or accidental duplicates.
        </li>
        <li>
          <strong>Inconsistent formats</strong> — Check whether dates,
          categories or other fields follow consistent formats.
        </li>
        <li>
          <strong>Relevance</strong> — Confirm whether the dataset contains the
          information needed to investigate the original question.
        </li>
      </ol>
      <p>
        Understanding the dataset before analysing it helps reduce avoidable
        interpretation errors.
      </p>

      <h2>4. Why Is Data Cleaning Important?</h2>
      <p>
        Raw information may contain missing, duplicate or inconsistent entries.
      </p>
      <p>
        If these issues are ignored, the results of an analysis may be
        misleading.
      </p>
      <p>
        Data cleaning is the process of identifying and addressing data-quality
        problems before using information for further analysis.
      </p>

      <h3>Common data-quality problems</h3>
      <DataTable
        headers={["Problem", "Example", "What to examine"]}
        rows={[
          [
            "Missing values",
            "No transaction date",
            "Determine whether the value can be recovered or should remain missing",
          ],
          [
            "Duplicate records",
            "Same transaction entered twice",
            "Check whether the records are genuinely duplicated",
          ],
          [
            "Inconsistent naming",
            '"Electronics" and "Electronic"',
            "Review whether the labels represent the same category",
          ],
          [
            "Incorrect data types",
            "Date stored as ordinary text",
            "Check whether the field should be converted",
          ],
          [
            "Invalid values",
            "Negative quantity in a context where it is not permitted",
            "Investigate the source and meaning of the value",
          ],
        ]}
      />

      <h3>Why should beginners learn data cleaning?</h3>
      <p>
        Data cleaning introduces an important habit: do not assume that
        information is correct simply because it appears in a table.
      </p>
      <p>Before analysing a dataset, learners should understand:</p>
      <ul>
        <li>Where the information came from.</li>
        <li>How the fields are defined.</li>
        <li>Which values are missing.</li>
        <li>Whether duplicate records exist.</li>
        <li>Whether the data is suitable for the question.</li>
      </ul>
      <p>
        Cleaning decisions should also be documented. Removing or changing
        information without understanding its meaning can create additional
        problems.
      </p>

      <h2>5. How Can Data Analysis Help Identify Patterns?</h2>
      <p>
        Once a dataset has been understood and prepared, it can be examined to
        identify patterns.
      </p>
      <p>
        Data analysis involves exploring information to answer questions,
        compare observations and understand relationships.
      </p>

      <h3>Example: Comparing product categories</h3>
      <p>
        Imagine a retailer wants to understand the number of units sold across
        three product categories.
      </p>
      <p>
        An analyst could group the records by category and calculate the total
        quantity.
      </p>
      <p>The resulting comparison may help answer:</p>
      <ul>
        <li>Which category has the highest recorded quantity?</li>
        <li>Which categories have similar results?</li>
        <li>Are there differences worth investigating?</li>
        <li>Is more information required to understand the reasons?</li>
      </ul>
      <ArticleImage
        src="data-science-product-category-comparison.png"
        alt="Illustrative bar chart comparing recorded quantities across product categories."
        title="Comparing Product Categories Through Data"
        caption="Visual comparisons can help identify differences that deserve further investigation."
        linkText="Explore practical data analysis learning."
      />

      <h3>Common analytical activities</h3>
      <DataTable
        headers={["Activity", "What it involves"]}
        rows={[
          [
            "Summarising data",
            "Calculate totals, averages, counts or other appropriate summaries.",
          ],
          [
            "Grouping information",
            "Organise records by category, location or time period.",
          ],
          ["Comparing values", "Examine differences between selected groups."],
          [
            "Identifying patterns",
            "Look for repeated relationships or changes in the available information.",
          ],
          [
            "Investigating unusual observations",
            "Check values that differ significantly from the rest of the dataset.",
          ],
        ]}
      />
      <p>
        A pattern is an observation, not automatically an explanation. Further
        investigation may be needed before drawing conclusions about why it
        occurred.
      </p>

      <h2>
        6. How Does Data Visualisation Make Findings Easier to Understand?
      </h2>
      <p>
        Analytical results can be difficult to communicate when they are
        presented only as long tables of numbers.
      </p>
      <p>
        Data visualisation uses charts and graphical representations to make
        information easier to examine.
      </p>
      <p>Different charts are suitable for different questions.</p>

      <h3>Common types of data visualisation</h3>
      <DataTable
        headers={["Visualisation", "Common use"]}
        rows={[
          ["Bar chart", "Comparing categories"],
          ["Line chart", "Examining changes over time"],
          ["Pie chart", "Showing parts of a whole when categories are limited"],
          ["Histogram", "Examining the distribution of numerical values"],
          [
            "Scatter plot",
            "Exploring relationships between two numerical variables",
          ],
        ]}
      />
      <ArticleImage
        src="data-science-chart-types-comparison.png"
        alt="Comparison of bar chart, line chart, histogram and scatter plot for data analysis."
        title="Choosing the Right Data Visualisation"
        caption="Select a chart based on the question and the type of information being examined."
        linkText="Explore data science learning."
      />

      <h3>Choosing an appropriate chart</h3>
      <p>The right chart depends on the information and the question.</p>
      <p>For example:</p>
      <ul>
        <li>Use a bar chart when comparing product categories.</li>
        <li>Use a line chart when examining changes across dates.</li>
        <li>
          Use a histogram when investigating how numerical values are
          distributed.
        </li>
        <li>
          Use a scatter plot when exploring whether two numerical variables
          appear related.
        </li>
      </ul>
      <p>
        A chart should make the information easier to understand, not make a
        weak conclusion look convincing.
      </p>

      <h3>What makes a useful visualisation?</h3>
      <p>A useful chart should have:</p>
      <ul>
        <li>A clear title.</li>
        <li>Correct labels.</li>
        <li>Appropriate scales.</li>
        <li>Readable text.</li>
        <li>A suitable chart type.</li>
        <li>Enough context to interpret the information.</li>
      </ul>
      <p>Avoid unnecessary decorative elements that distract from the data.</p>
      <ArticleImage
        src="communicating-data-analysis-findings.png"
        alt="Analyst explaining a data chart to colleagues during a business discussion."
        title="Communicating Data Analysis Findings"
        caption="Clear communication helps others understand what an analysis shows and what needs further investigation."
        linkText="Explore data science learning."
      />

      <h2>7. How Does Python Support Data Science?</h2>
      <p>
        Python is used in data science for tasks such as data preparation,
        analysis and visualisation.
      </p>
      <p>
        It can help learners move from manually examining information to writing
        programmes that process datasets systematically.
      </p>

      <h3>What can Python help with?</h3>
      <p>Depending on the task and tools being used, Python can support:</p>
      <ul>
        <li>Reading suitable data files.</li>
        <li>Organising records.</li>
        <li>Cleaning information.</li>
        <li>Performing calculations.</li>
        <li>Grouping and analysing data.</li>
        <li>Creating visualisations.</li>
        <li>Preparing data for further analysis.</li>
      </ul>

      <h3>Why should beginners understand programming concepts?</h3>
      <p>
        Before exploring more specialised data science tools, it is useful to
        understand programming fundamentals such as:
      </p>
      <ul>
        <li>Variables.</li>
        <li>Data types.</li>
        <li>Conditional statements.</li>
        <li>Loops.</li>
        <li>Functions.</li>
        <li>Lists and dictionaries.</li>
      </ul>
      <p>
        These concepts help learners understand how instructions are structured
        and how data can be processed through code.
      </p>
      <p>
        Python is one part of data science learning. Statistical understanding,
        data interpretation and the ability to ask appropriate questions are
        also important.
      </p>

      <h2>
        8. What Skills Should You Explore Before Choosing a Data Science Course?
      </h2>
      <p>
        Data science combines several areas of learning. A course should
        therefore be evaluated by looking beyond its title.
      </p>
      <h3>Areas worth understanding</h3>
      <DataTable
        headers={["Learning area", "What it helps you understand"]}
        rows={[
          [
            "Computer fundamentals",
            "Working with digital tools and information",
          ],
          ["Programming", "Writing instructions to process information"],
          ["Data preparation", "Understanding and improving data quality"],
          ["Data analysis", "Examining information and patterns"],
          ["Statistics", "Interpreting numerical information"],
          ["Data visualisation", "Communicating findings through charts"],
          ["Problem-solving", "Converting questions into analytical tasks"],
        ]}
      />
      <h3>What should you check in a course?</h3>
      <p>
        If you are considering a{" "}
        <Link
          to={DATA_SCIENCE_COURSE_URL}
          className="font-semibold text-blue-700 underline"
        >
          data science course in whitefield
        </Link>
        , review the following:
      </p>
      <ol>
        <li>Does the programme explain the foundations?</li>
        <li>What programming concepts are included?</li>
        <li>How are datasets introduced?</li>
        <li>Are data preparation and analysis covered?</li>
        <li>Are visualisation concepts included?</li>
        <li>What practical exercises or projects are provided?</li>
        <li>What support is available during learning?</li>
        <li>What are the course duration and fees?</li>
      </ol>
      <p>
        Confirm the current syllabus and programme details directly with the
        institute. Do not assume that every programme covers the same tools or
        topics.
      </p>

      <h2>
        9. How Should You Evaluate Data Science Courses With Placement Support?
      </h2>
      <p>
        Some learners search for a{" "}
        <Link
          to={DATA_SCIENCE_COURSE_URL}
          className="font-semibold text-blue-700 underline"
        >
          data science course in bangalore with placement
        </Link>{" "}
        because they want to understand whether a programme provides
        career-related support.
      </p>
      <p>
        When comparing courses, separate the academic learning experience from
        any employment-related services.
      </p>
      <h3>Questions to ask about placement support</h3>
      <ul>
        <li>Is placement assistance included?</li>
        <li>What exactly does the support involve?</li>
        <li>
          Are interview preparation or career guidance activities available?
        </li>
        <li>Are there eligibility conditions?</li>
        <li>Are there additional requirements for participating?</li>
        <li>Are any employment outcomes documented and verifiable?</li>
        <li>
          Does the programme make any guarantees, and are those guarantees
          formally documented?
        </li>
      </ul>
      <p>
        A course title or placement-related phrase should not be treated as
        proof of a job guarantee.
      </p>
      <p>
        Ask for written details and understand the conditions before making a
        decision.
      </p>

      <h3>What about Smart Pro Data Science at Aptech?</h3>
      <p>
        Learners searching for{" "}
        <Link
          to={DATA_SCIENCE_COURSE_URL}
          className="font-semibold text-blue-700 underline"
        >
          smart pro data science aptech
        </Link>{" "}
        should verify the current programme name, curriculum, eligibility,
        duration, fee structure and available support directly with Aptech.
      </p>
      <p>
        Do not assume that a particular tool, certification, project or
        placement service is included without confirming the current programme
        details.
      </p>

      <h2>10. Explore Data Science Learning at Aptech Learning Whitefield</h2>
      <p>
        Aptech Learning Whitefield's Zero to Hero campaign introduces a
        beginner-focused learning journey around AI, Data and Python.
      </p>
      <p>The campaign page provides access to:</p>
      <ul>
        <li>A free webinar.</li>
        <li>A two-minute self-test.</li>
        <li>A free seven-day WhatsApp challenge.</li>
        <li>Demo Day.</li>
        <li>Beginner resources.</li>
        <li>Career counselling.</li>
      </ul>
      <p>
        These are the activities identified on the campaign page. Check the page
        for current information, availability and participation conditions.
      </p>
      <p>
        If you are exploring data science as a technology learning direction,
        the available resources can help you understand the campaign and
        identify questions to discuss through the counselling option.
      </p>

      <h2>Conclusion</h2>
      <p>
        Data science is not simply about creating charts or working with large
        spreadsheets. It is about understanding a question, examining the
        available information, preparing the data, analysing relevant patterns
        and communicating findings responsibly.
      </p>
      <p>
        A data science course in whitefield should be evaluated by looking at
        its actual learning content, programming foundations, analytical
        concepts, practical exercises and available support.
      </p>
      <p>
        If you are comparing programmes, review the curriculum and confirm all
        course-related details before enrolling. If you are also considering a
        programme with placement support, ask for the exact terms and conditions
        rather than relying on the course title alone.
      </p>
      <p>
        Visit the Aptech Learning Whitefield{" "}
        <Link
          to={CAMPAIGN_URL}
          className="font-semibold text-blue-700 underline"
        >
          Zero to Hero campaign page
        </Link>{" "}
        to explore the available beginner resources and counselling options.
      </p>
      <p>Interested in exploring Data Science, AI and Python?</p>
      <p>
        Start by reviewing the available beginner resources and identifying the
        learning direction that matches your interests.
      </p>
      <p>
        Visit Aptech Learning Whitefield:{" "}
        <Link
          to={CAMPAIGN_URL}
          className="font-semibold text-blue-700 underline"
        >
          https://course.aptechwhitefield.com/zero-to-hero/
        </Link>
      </p>

      <h2>FAQs</h2>
      {dataScienceBusinessQuestionsFaqs.map(({ q, a }) => (
        <section key={q}>
          <h3>{q}</h3>
          <p>{a}</p>
        </section>
      ))}
    </article>
  );
}
