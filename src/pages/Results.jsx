import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "../components/Layout";
import { Button, Card, Badge } from "../components/ui";
import { 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  Info, 
  Download, 
  RotateCcw, 
  Star,
  TrendingUp,
  Award
} from "lucide-react";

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
          <motion.div 
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="mb-8"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center shadow-soft">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold font-display bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                    Your Reflection
                  </h1>
                  <p className="text-surface-600">Compiled from your responses</p>
                </div>
              </div>
              
              {grammarResult && (
                <motion.div 
                  className="flex items-center space-x-6 mb-6"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                >
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      <Award className="w-5 h-5 text-primary-600" />
                      <span className="text-sm font-medium text-surface-700">
                        Writing Score:
                      </span>
                    </div>
                    <motion.div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold text-white shadow-soft ${
                        grammarResult.overallScore >= 90
                          ? "bg-gradient-to-r from-green-500 to-emerald-600"
                          : grammarResult.overallScore >= 75
                          ? "bg-gradient-to-r from-yellow-500 to-orange-600"
                          : "bg-gradient-to-r from-red-500 to-pink-600"
                      }`}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      {grammarResult.overallScore}
                    </motion.div>
                    <span className="text-sm text-surface-500">/100</span>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowOriginal(!showOriginal)}
                    className="text-primary-600 hover:text-primary-800"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    {showOriginal ? "Show Corrected" : "Show Original"}
                  </Button>
                </motion.div>
              )}
            </motion.div>

            <Card className="p-8">
              {isLoading ? (
                <motion.div 
                  className="text-center py-16"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.div
                    className="w-16 h-16 border-4 border-primary-200 border-t-primary-500 rounded-full mx-auto mb-6"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.p 
                    className="text-surface-600 text-lg"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                  >
                    Compiling your reflection and analyzing your writing...
                  </motion.p>
                </motion.div>
              ) : compiledArticle ? (
                <motion.div 
                  className="prose prose-lg max-w-none"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <div className="whitespace-pre-line text-surface-700 leading-relaxed">
                    {showOriginal
                      ? compiledArticle
                      : grammarResult?.correctedText || compiledArticle}
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  className="text-center py-16"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="w-16 h-16 bg-surface-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <FileText className="w-8 h-8 text-surface-400" />
                  </div>
                  <p className="text-surface-600 mb-6">
                    No reflection found. Please go back and answer some questions first.
                  </p>
                  <Button as={Link} to={`/questions/${topicId}`}>
                    Start Reflection
                  </Button>
                </motion.div>
              )}
            </Card>
          </motion.div>

          {/* Feedback Sidebar */}
          <motion.div 
            className="lg:col-span-1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="p-6 sticky top-8">
              <motion.div 
                className="flex items-center mb-6"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.6 }}
              >
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center mr-3 shadow-soft">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-surface-900">
                  Writing Analysis
                </h3>
              </motion.div>

              {isLoading ? (
                <motion.div 
                  className="text-center py-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <motion.div
                    className="w-8 h-8 border-4 border-primary-200 border-t-primary-500 rounded-full mx-auto mb-4"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  <p className="text-surface-500 text-sm">
                    Analyzing your writing...
                  </p>
                </motion.div>
              ) : grammarResult ? (
                <motion.div 
                  className="space-y-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  {/* Grammar Issues */}
                  {grammarResult.issues.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-surface-900 mb-4 flex items-center">
                        <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
                        Areas to Improve
                      </h4>
                      <div className="space-y-3">
                        {grammarResult.issues.map((issue, index) => (
                          <motion.div
                            key={index}
                            className={`p-4 rounded-xl border text-sm ${
                              issue.type === "grammar"
                                ? "bg-red-50 border-red-200"
                                : issue.type === "style"
                                ? "bg-yellow-50 border-yellow-200"
                                : "bg-blue-50 border-blue-200"
                            }`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                          >
                            <div className="font-medium mb-2 flex items-center">
                              <Badge 
                                variant={issue.type === "grammar" ? "error" : issue.type === "style" ? "warning" : "info"}
                                size="sm"
                                className="mr-2"
                              >
                                {issue.type.charAt(0).toUpperCase() + issue.type.slice(1)}
                              </Badge>
                            </div>
                            <div className="mb-2">
                              <span className="line-through text-red-600">
                                {issue.original}
                              </span>
                              {" → "}
                              <span className="text-green-600 font-medium">
                                {issue.suggestion}
                              </span>
                            </div>
                            <div className="text-xs text-surface-600">
                              {issue.explanation}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Positive Feedback */}
                  {grammarResult.improvements.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-surface-900 mb-4 flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                        What You Did Well
                      </h4>
                      <div className="space-y-3">
                        {grammarResult.improvements.map(
                          (improvement, index) => (
                            <motion.div
                              key={index}
                              className="p-4 rounded-xl border bg-green-50 border-green-200 text-sm"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.3, delay: index * 0.1 }}
                            >
                              <div className="text-green-800 flex items-center">
                                <Star className="w-4 h-4 mr-2 text-green-600" />
                                {improvement}
                              </div>
                            </motion.div>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div 
                  className="text-center py-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <Info className="w-8 h-8 text-surface-400 mx-auto mb-4" />
                  <p className="text-surface-500 text-sm">
                    No analysis available.
                  </p>
                </motion.div>
              )}
            </Card>
          </motion.div>
        </div>

        {/* Action Buttons */}
        <motion.div 
          className="mt-12 text-center space-x-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          <Button
            as={Link}
            to="/"
            variant="secondary"
            size="lg"
          >
            Try Another Topic
          </Button>
          <Button
            onClick={() => window.print()}
            variant="gradient"
            size="lg"
          >
            <Download className="mr-2 w-5 h-5" />
            Save & Print
          </Button>
        </motion.div>
      </div>
    </Layout>
  );
}
