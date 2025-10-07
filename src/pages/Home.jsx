import { Link } from "react-router-dom";

// 25 topics with SNA-inspired calming colors
const topics = [
  // Row 1 - Soft teal and sage variations
  {
    id: "personal-growth",
    title: "Personal Growth",
    bg: "bg-slate-100",
    textColor: "text-gray-800",
  },
  {
    id: "career-development",
    title: "Career Development",
    bg: "bg-teal-100",
    textColor: "text-teal-800",
  },
  {
    id: "relationships",
    title: "Relationships",
    bg: "bg-emerald-100",
    textColor: "text-emerald-800",
  },
  {
    id: "health-wellness",
    title: "Health & Wellness",
    bg: "bg-cyan-100",
    textColor: "text-cyan-800",
  },
  {
    id: "finance-money",
    title: "Finance & Money",
    bg: "bg-sna-800",
    textColor: "text-white",
  },

  // Row 2 - Complementary soft colors
  {
    id: "creativity-innovation",
    title: "Creativity & Innovation",
    bg: "bg-stone-100",
    textColor: "text-stone-700",
  },
  {
    id: "productivity",
    title: "Productivity",
    bg: "bg-teal-50",
    textColor: "text-teal-700",
  },
  {
    id: "mindfulness",
    title: "Mindfulness",
    bg: "bg-slate-50",
    textColor: "text-slate-700",
  },
  {
    id: "communication",
    title: "Communication",
    bg: "bg-emerald-50",
    textColor: "text-emerald-700",
  },
  {
    id: "leadership",
    title: "Leadership",
    bg: "bg-cyan-50",
    textColor: "text-cyan-700",
  },

  // Row 3 - Medium tones
  {
    id: "problem-solving",
    title: "Problem Solving",
    bg: "bg-gray-100",
    textColor: "text-gray-700",
  },
  {
    id: "stress-management",
    title: "Stress Management",
    bg: "bg-sna-500",
    textColor: "text-white",
  },
  {
    id: "work-life-balance",
    title: "Work-Life Balance",
    bg: "bg-teal-200",
    textColor: "text-teal-800",
  },
  {
    id: "goal-setting",
    title: "Goal Setting",
    bg: "bg-emerald-200",
    textColor: "text-emerald-800",
  },
  {
    id: "learning",
    title: "Learning",
    bg: "bg-cyan-200",
    textColor: "text-cyan-800",
  },

  // Row 4 - Balanced variations
  {
    id: "technology",
    title: "Technology",
    bg: "bg-slate-200",
    textColor: "text-slate-800",
  },
  {
    id: "social-impact",
    title: "Social Impact",
    bg: "bg-stone-200",
    textColor: "text-stone-800",
  },
  {
    id: "travel",
    title: "Travel",
    bg: "bg-gray-50",
    textColor: "text-gray-700",
  },
  {
    id: "hobbies",
    title: "Hobbies",
    bg: "bg-teal-100",
    textColor: "text-teal-700",
  },
  {
    id: "culture",
    title: "Culture",
    bg: "bg-emerald-100",
    textColor: "text-emerald-700",
  },

  // Row 5 - Final harmonious set
  {
    id: "environment",
    title: "Environment",
    bg: "bg-cyan-100",
    textColor: "text-cyan-700",
  },
  {
    id: "sports",
    title: "Sports",
    bg: "bg-slate-100",
    textColor: "text-slate-700",
  },
  {
    id: "education",
    title: "Education",
    bg: "bg-stone-100",
    textColor: "text-stone-700",
  },
  {
    id: "family",
    title: "Family",
    bg: "bg-teal-50",
    textColor: "text-teal-700",
  },
  {
    id: "entrepreneurship",
    title: "Entrepreneurship",
    bg: "bg-emerald-50",
    textColor: "text-emerald-700",
  },
];

// Simple illustrations for each topic
const getIllustration = (title, index) => {
  const illustrations = {
    "Personal Growth": (
      <svg
        className="w-16 h-16 mx-auto"
        viewBox="0 0 100 100"
        fill="currentColor"
      >
        <path
          d="M20 80 L30 80 L30 70 L40 70 L40 60 L50 60 L50 50 L60 50 L60 40 L70 40 L70 30 L80 30"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="25" cy="75" r="2" />
      </svg>
    ),
    "Career Development": (
      <svg
        className="w-16 h-16 mx-auto"
        viewBox="0 0 100 100"
        fill="currentColor"
      >
        <rect x="30" y="45" width="40" height="25" rx="2" />
        <circle cx="50" cy="30" r="8" />
        <rect x="35" y="38" width="30" height="3" />
      </svg>
    ),
    Relationships: (
      <svg
        className="w-16 h-16 mx-auto"
        viewBox="0 0 100 100"
        fill="currentColor"
      >
        <path d="M30 50 Q40 40, 50 50 Q60 40, 70 50 Q60 60, 50 50 Q40 60, 30 50" />
      </svg>
    ),
    "Health & Wellness": (
      <svg
        className="w-16 h-16 mx-auto"
        viewBox="0 0 100 100"
        fill="currentColor"
      >
        <circle cx="50" cy="30" r="8" />
        <path d="M35 45 Q50 35, 65 45 Q50 55, 35 45" />
        <circle cx="40" cy="60" r="3" />
        <circle cx="60" cy="60" r="3" />
      </svg>
    ),
    "Finance & Money": (
      <svg
        className="w-16 h-16 mx-auto"
        viewBox="0 0 100 100"
        fill="currentColor"
      >
        <rect x="20" y="70" width="60" height="10" />
        <path d="M50 70 Q45 60, 40 50 Q45 40, 50 30 Q55 40, 60 50 Q55 60, 50 70" />
        <circle cx="30" cy="75" r="3" />
        <circle cx="70" cy="75" r="3" />
      </svg>
    ),
  };

  return (
    illustrations[title] || (
      <div className="w-16 h-16 mx-auto rounded-full bg-current opacity-20 flex items-center justify-center">
        <span className="text-2xl font-bold opacity-60">{title.charAt(0)}</span>
      </div>
    )
  );
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            SNA Insightful Reads
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            Select a theme for your reflection. Each topic provides a unique set
            of questions to guide your thoughts.
          </p>
        </div>

        {/* Topics Grid - 25 topics */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {topics.map((topic, index) => (
            <Link
              key={topic.id}
              to={`/article/${topic.id}`}
              className="group block rounded-2xl hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer"
            >
              <div
                className={`${topic.bg} aspect-square p-6 flex flex-col items-center justify-center text-center relative`}
              >
                <div className="mb-4 opacity-60">
                  {getIllustration(topic.title, index)}
                </div>
                <h3
                  className={`text-lg font-semibold ${topic.textColor} group-hover:scale-105 transition-transform`}
                >
                  {topic.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
