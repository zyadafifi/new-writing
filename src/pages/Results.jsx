import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Layout from "../components/Layout";

// Mock grammar checker response (simulating Grammarly-like functionality)
const mockGrammarCheck = (text) => {
  // Simulate some common grammar issues and corrections
  const issues = [
    {
      type: "grammar",
      original: "I think this topic are important",
      suggestion: "I think this topic is important",
      explanation:
        "Subject-verb agreement: 'topic' is singular, so use 'is' instead of 'are'",
      position: { start: 15, end: 18 },
    },
    {
      type: "style",
      original: "very very important",
      suggestion: "extremely important",
      explanation: "Avoid repetition. Use 'extremely' for stronger impact",
      position: { start: 50, end: 69 },
    },
    {
      type: "clarity",
      original: "It's good because it's good",
      suggestion: "It's beneficial because it provides valuable insights",
      explanation: "Be more specific and avoid circular reasoning",
      position: { start: 100, end: 127 },
    },
  ];

  // Apply corrections to text (simplified)
  let correctedText = text;
  issues.forEach((issue) => {
    correctedText = correctedText.replace(issue.original, issue.suggestion);
  });

  return {
    correctedText,
    issues,
    overallScore: 85, // Out of 100
    improvements: [
      "Great use of specific examples",
      "Good paragraph structure",
      "Consider varying sentence length for better flow",
      "Strong conclusion ties everything together",
    ],
  };
};

export default function Results() {
  const { topicId } = useParams();
  const [compiledArticle, setCompiledArticle] = useState("");
  const [grammarResult, setGrammarResult] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showOriginal, setShowOriginal] = useState(false);

  useEffect(() => {
    // Get answers from sessionStorage
    const answersJson = sessionStorage.getItem("userAnswers");
    if (!answersJson) {
      setIsLoading(false);
      return;
    }

    const answers = JSON.parse(answersJson);

    // Simulate article compilation and grammar checking
    const timer = setTimeout(() => {
      // Compile answers into an article
      const compiledText = compileAnswersIntoArticle(answers);
      setCompiledArticle(compiledText);

      // Check grammar
      const grammarCheck = mockGrammarCheck(compiledText);
      setGrammarResult(grammarCheck);

      setIsLoading(false);
    }, 3000); // Simulate processing time

    return () => clearTimeout(timer);
  }, []);

  const compileAnswersIntoArticle = (answers) => {
    const sections = {
      why: [],
      what: [],
      when: [],
      where: [],
      who: [],
      how: [],
    };

    // Group answers by category
    Object.entries(answers).forEach(([key, answer]) => {
      if (answer.trim()) {
        const [category] = key.split("-");
        if (sections[category]) {
          sections[category].push(answer.trim());
        }
      }
    });

    // Compile into article format
    let article = "My Reflection on This Topic\n\n";

    if (sections.why.length > 0) {
      article += "Why This Matters to Me\n";
      article += sections.why.join(" ") + "\n\n";
    }

    if (sections.what.length > 0) {
      article += "What I've Learned\n";
      article += sections.what.join(" ") + "\n\n";
    }

    if (sections.when.length > 0) {
      article += "My Experience with This Topic\n";
      article += sections.when.join(" ") + "\n\n";
    }

    if (sections.where.length > 0) {
      article += "Where I See the Impact\n";
      article += sections.where.join(" ") + "\n\n";
    }

    if (sections.who.length > 0) {
      article += "The People Involved\n";
      article += sections.who.join(" ") + "\n\n";
    }

    if (sections.how.length > 0) {
      article += "How I Plan to Apply This\n";
      article += sections.how.join(" ") + "\n\n";
    }

    article +=
      "In conclusion, this reflection has helped me gain deeper insights into this topic and how it relates to my personal experience and future goals.";

    return article;
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Article Column */}
          <div className="lg:col-span-2">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Your Compiled Article
              </h1>
              {grammarResult && (
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">
                      Grammar Score:
                    </span>
                    <div className="flex items-center space-x-1">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                        style={{
                          background:
                            grammarResult.overallScore >= 90
                              ? "linear-gradient(to right, #10b981, #059669)"
                              : grammarResult.overallScore >= 75
                              ? "linear-gradient(to right, #f59e0b, #d97706)"
                              : "linear-gradient(to right, #ef4444, #dc2626)",
                        }}
                      >
                        {grammarResult.overallScore}
                      </div>
                      <span className="text-sm text-gray-500">/100</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowOriginal(!showOriginal)}
                    className="text-sm text-blue-600 hover:text-blue-800 underline cursor-pointer"
                  >
                    {showOriginal
                      ? "Show Corrected Version"
                      : "Show Original Version"}
                  </button>
                </div>
              )}
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
              {isLoading ? (
                <div className="text-center py-12">
                  <div
                    className="animate-spin rounded-full h-8 w-8 border-b-2 mx-auto mb-4"
                    style={{ borderColor: "#63a29b" }}
                  ></div>
                  <p className="text-gray-600">
                    Compiling your article and checking grammar...
                  </p>
                </div>
              ) : compiledArticle ? (
                <div className="prose prose-lg max-w-none">
                  <div className="whitespace-pre-line text-gray-700 leading-relaxed">
                    {showOriginal
                      ? compiledArticle
                      : grammarResult?.correctedText || compiledArticle}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-600">
                    No answers found. Please go back and answer some questions
                    first.
                  </p>
                  <Link
                    to={`/questions/${topicId}`}
                    className="mt-4 inline-block text-blue-600 hover:text-blue-800 underline"
                  >
                    Answer Questions
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Grammar Feedback Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-8">
              <div className="flex items-center mb-4">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center mr-3"
                  style={{ backgroundColor: "#63a29b" }}
                >
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Writing Feedback
                </h3>
              </div>

              {isLoading ? (
                <div className="text-center py-8">
                  <div
                    className="animate-spin rounded-full h-6 w-6 border-b-2 mx-auto mb-4"
                    style={{ borderColor: "#63a29b" }}
                  ></div>
                  <p className="text-gray-500 text-sm">
                    Analyzing your writing...
                  </p>
                </div>
              ) : grammarResult ? (
                <div className="space-y-4">
                  {/* Grammar Issues */}
                  {grammarResult.issues.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">
                        Issues Found:
                      </h4>
                      <div className="space-y-2">
                        {grammarResult.issues.map((issue, index) => (
                          <div
                            key={index}
                            className={`p-3 rounded border text-sm ${
                              issue.type === "grammar"
                                ? "bg-red-50 border-red-200"
                                : issue.type === "style"
                                ? "bg-yellow-50 border-yellow-200"
                                : "bg-blue-50 border-blue-200"
                            }`}
                          >
                            <div className="font-medium mb-1">
                              {issue.type.charAt(0).toUpperCase() +
                                issue.type.slice(1)}
                            </div>
                            <div className="mb-1">
                              <span className="line-through text-red-600">
                                {issue.original}
                              </span>
                              {" → "}
                              <span className="text-green-600 font-medium">
                                {issue.suggestion}
                              </span>
                            </div>
                            <div className="text-xs text-gray-600">
                              {issue.explanation}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Positive Feedback */}
                  {grammarResult.improvements.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">
                        What You Did Well:
                      </h4>
                      <div className="space-y-2">
                        {grammarResult.improvements.map(
                          (improvement, index) => (
                            <div
                              key={index}
                              className="p-3 rounded border bg-green-50 border-green-200 text-sm"
                            >
                              <div className="text-green-800">
                                ✓ {improvement}
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500 text-sm">
                    No feedback available.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-12 text-center space-x-4">
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-900 font-medium rounded-lg transition-colors cursor-pointer"
          >
            Try Another Topic
          </Link>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center px-6 py-3 font-medium rounded-lg transition-colors text-white shadow-lg cursor-pointer"
            style={{
              background: "linear-gradient(to right, #63a29b, #275151)",
            }}
          >
            Save/Print Article
          </button>
        </div>
      </div>
    </Layout>
  );
}
