import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";

// 6 main questions, each with 3 sub-questions (18 total questions)
const questionsStructure = [
  {
    id: "why",
    category: "Why",
    subQuestions: [
      "Why is this topic important to you personally?",
      "Why do you think others should care about this topic?",
      "Why did you choose to explore this particular subject?",
    ],
  },
  {
    id: "what",
    category: "What",
    subQuestions: [
      "What are the main aspects of this topic that interest you most?",
      "What have you learned that you didn't know before?",
      "What would you like to explore further about this topic?",
    ],
  },
  {
    id: "when",
    category: "When",
    subQuestions: [
      "When did you first become interested in this topic?",
      "When do you typically engage with or think about this subject?",
      "When do you plan to apply what you've learned?",
    ],
  },
  {
    id: "where",
    category: "Where",
    subQuestions: [
      "Where do you see this topic having the most impact in your life?",
      "Where have you encountered this subject before?",
      "Where would you like to see improvements or changes related to this topic?",
    ],
  },
  {
    id: "who",
    category: "Who",
    subQuestions: [
      "Who are the people most affected by or involved in this topic?",
      "Who has influenced your understanding of this subject?",
      "Who would you share your knowledge about this topic with?",
    ],
  },
  {
    id: "how",
    category: "How",
    subQuestions: [
      "How do you plan to apply what you've learned in your daily life?",
      "How has your perspective on this topic changed after reading the article?",
      "How would you explain this topic to someone who knows nothing about it?",
    ],
  },
];

export default function Questions() {
  const navigate = useNavigate();
  const { topicId } = useParams();

  const [expandedQuestion, setExpandedQuestion] = useState(null);
  const [answers, setAnswers] = useState({});

  const handleQuestionToggle = (questionId) => {
    setExpandedQuestion(expandedQuestion === questionId ? null : questionId);
  };

  const handleAnswerChange = (questionKey, answer) => {
    setAnswers((prev) => ({ ...prev, [questionKey]: answer }));
  };

  const handleSubmit = () => {
    const validAnswers = Object.entries(answers).filter(
      ([_, answer]) => answer.trim().length > 0
    );

    if (validAnswers.length === 0) {
      alert("Please answer at least one question before proceeding.");
      return;
    }

    // Store answers in sessionStorage and navigate to results
    sessionStorage.setItem("userAnswers", JSON.stringify(answers));
    navigate(`/results/${topicId}`);
  };

  const answeredCount = Object.values(answers).filter(
    (answer) => answer.trim().length > 0
  ).length;
  const totalQuestions = questionsStructure.length * 3; // 18 total questions
  const canSubmit = answeredCount > 0;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Guided Response
          </h1>
          <p className="text-gray-600 mb-2">
            Answer the questions below based on the article you just read.
          </p>
          <div className="text-sm text-gray-500">
            Progress: {answeredCount} of {totalQuestions} questions answered
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="bg-gray-200 rounded-full h-2">
            <div
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: `${(answeredCount / totalQuestions) * 100}%`,
                background: "linear-gradient(to right, #63a29b, #275151)",
              }}
            ></div>
          </div>
        </div>

        {/* Questions Accordion */}
        <div className="space-y-4 mb-12">
          {questionsStructure.map((questionGroup) => (
            <div
              key={questionGroup.id}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              {/* Main Question Header */}
              <button
                onClick={() => handleQuestionToggle(questionGroup.id)}
                className="w-full px-6 py-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between cursor-pointer"
              >
                <span className="text-lg font-medium text-gray-900">
                  {questionGroup.category}
                </span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">
                    {
                      questionGroup.subQuestions.filter(
                        (_, index) =>
                          answers[`${questionGroup.id}-${index}`]?.trim()
                            .length > 0
                      ).length
                    }{" "}
                    / {questionGroup.subQuestions.length}
                  </span>
                  <svg
                    className={`w-5 h-5 text-gray-400 transition-transform ${
                      expandedQuestion === questionGroup.id ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </button>

              {/* Sub-questions */}
              {expandedQuestion === questionGroup.id && (
                <div className="border-t border-gray-200 bg-white">
                  {questionGroup.subQuestions.map((subQuestion, index) => (
                    <div
                      key={index}
                      className="p-6 border-b border-gray-100 last:border-b-0"
                    >
                      <p className="text-gray-800 font-medium mb-4">
                        {index + 1}. {subQuestion}
                      </p>
                      <textarea
                        className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 resize-none cursor-text"
                        rows={4}
                        placeholder="Write your answer here..."
                        value={answers[`${questionGroup.id}-${index}`] || ""}
                        onChange={(e) =>
                          handleAnswerChange(
                            `${questionGroup.id}-${index}`,
                            e.target.value
                          )
                        }
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className={`px-8 py-3 font-medium rounded-lg transition-colors ${
              canSubmit
                ? "text-white shadow-lg hover:shadow-xl cursor-pointer"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
            style={
              canSubmit
                ? {
                    background: "linear-gradient(to right, #63a29b, #275151)",
                  }
                : {}
            }
          >
            Submit All Answers
          </button>
        </div>
      </div>
    </Layout>
  );
}
