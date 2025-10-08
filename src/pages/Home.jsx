import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button, Card } from "../components/ui";
import { 
  TrendingUp, 
  Users, 
  Heart, 
  DollarSign, 
  Lightbulb, 
  Target, 
  Brain, 
  MessageCircle, 
  Crown, 
  Puzzle, 
  Shield, 
  Scale, 
  BookOpen, 
  Zap, 
  Globe, 
  Star, 
  Compass, 
  Camera, 
  Palette, 
  Leaf, 
  Trophy, 
  GraduationCap, 
  Home as HomeIcon, 
  Rocket 
} from "lucide-react";

// 25 topics with modern color schemes
const topics = [
  {
    id: "personal-growth",
    title: "Personal Growth",
    icon: TrendingUp,
    gradient: "from-blue-500 to-purple-600",
    bg: "bg-blue-50",
    textColor: "text-blue-800",
  },
  {
    id: "career-development",
    title: "Career Development",
    icon: Target,
    gradient: "from-green-500 to-teal-600",
    bg: "bg-green-50",
    textColor: "text-green-800",
  },
  {
    id: "relationships",
    title: "Relationships",
    icon: Users,
    gradient: "from-pink-500 to-rose-600",
    bg: "bg-pink-50",
    textColor: "text-pink-800",
  },
  {
    id: "health-wellness",
    title: "Health & Wellness",
    icon: Heart,
    gradient: "from-red-500 to-pink-600",
    bg: "bg-red-50",
    textColor: "text-red-800",
  },
  {
    id: "finance-money",
    title: "Finance & Money",
    icon: DollarSign,
    gradient: "from-yellow-500 to-orange-600",
    bg: "bg-yellow-50",
    textColor: "text-yellow-800",
  },
  {
    id: "creativity-innovation",
    title: "Creativity & Innovation",
    icon: Lightbulb,
    gradient: "from-purple-500 to-indigo-600",
    bg: "bg-purple-50",
    textColor: "text-purple-800",
  },
  {
    id: "productivity",
    title: "Productivity",
    icon: Zap,
    gradient: "from-cyan-500 to-blue-600",
    bg: "bg-cyan-50",
    textColor: "text-cyan-800",
  },
  {
    id: "mindfulness",
    title: "Mindfulness",
    icon: Brain,
    gradient: "from-indigo-500 to-purple-600",
    bg: "bg-indigo-50",
    textColor: "text-indigo-800",
  },
  {
    id: "communication",
    title: "Communication",
    icon: MessageCircle,
    gradient: "from-teal-500 to-green-600",
    bg: "bg-teal-50",
    textColor: "text-teal-800",
  },
  {
    id: "leadership",
    title: "Leadership",
    icon: Crown,
    gradient: "from-amber-500 to-yellow-600",
    bg: "bg-amber-50",
    textColor: "text-amber-800",
  },
  {
    id: "problem-solving",
    title: "Problem Solving",
    icon: Puzzle,
    gradient: "from-slate-500 to-gray-600",
    bg: "bg-slate-50",
    textColor: "text-slate-800",
  },
  {
    id: "stress-management",
    title: "Stress Management",
    icon: Shield,
    gradient: "from-emerald-500 to-green-600",
    bg: "bg-emerald-50",
    textColor: "text-emerald-800",
  },
  {
    id: "work-life-balance",
    title: "Work-Life Balance",
    icon: Scale,
    gradient: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
    textColor: "text-violet-800",
  },
  {
    id: "goal-setting",
    title: "Goal Setting",
    icon: Target,
    gradient: "from-orange-500 to-red-600",
    bg: "bg-orange-50",
    textColor: "text-orange-800",
  },
  {
    id: "learning",
    title: "Learning",
    icon: BookOpen,
    gradient: "from-sky-500 to-blue-600",
    bg: "bg-sky-50",
    textColor: "text-sky-800",
  },
  {
    id: "technology",
    title: "Technology",
    icon: Globe,
    gradient: "from-blue-500 to-cyan-600",
    bg: "bg-blue-50",
    textColor: "text-blue-800",
  },
  {
    id: "social-impact",
    title: "Social Impact",
    icon: Star,
    gradient: "from-rose-500 to-pink-600",
    bg: "bg-rose-50",
    textColor: "text-rose-800",
  },
  {
    id: "travel",
    title: "Travel",
    icon: Compass,
    gradient: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50",
    textColor: "text-emerald-800",
  },
  {
    id: "hobbies",
    title: "Hobbies",
    icon: Camera,
    gradient: "from-fuchsia-500 to-purple-600",
    bg: "bg-fuchsia-50",
    textColor: "text-fuchsia-800",
  },
  {
    id: "culture",
    title: "Culture",
    icon: Palette,
    gradient: "from-amber-500 to-orange-600",
    bg: "bg-amber-50",
    textColor: "text-amber-800",
  },
  {
    id: "environment",
    title: "Environment",
    icon: Leaf,
    gradient: "from-green-500 to-emerald-600",
    bg: "bg-green-50",
    textColor: "text-green-800",
  },
  {
    id: "sports",
    title: "Sports",
    icon: Trophy,
    gradient: "from-red-500 to-orange-600",
    bg: "bg-red-50",
    textColor: "text-red-800",
  },
  {
    id: "education",
    title: "Education",
    icon: GraduationCap,
    gradient: "from-blue-500 to-indigo-600",
    bg: "bg-blue-50",
    textColor: "text-blue-800",
  },
  {
    id: "family",
    title: "Family",
    icon: HomeIcon,
    gradient: "from-pink-500 to-rose-600",
    bg: "bg-pink-50",
    textColor: "text-pink-800",
  },
  {
    id: "entrepreneurship",
    title: "Entrepreneurship",
    icon: Rocket,
    gradient: "from-purple-500 to-pink-600",
    bg: "bg-purple-50",
    textColor: "text-purple-800",
  },
];

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1 
            className="text-6xl font-bold font-display bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent mb-6"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Insightful Writing
          </motion.h1>
          <motion.p 
            className="text-xl text-surface-600 max-w-3xl mx-auto leading-relaxed mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Choose a topic that resonates with you and embark on a journey of self-reflection through guided writing exercises.
          </motion.p>
          <motion.div
            className="inline-flex items-center space-x-2 text-sm text-surface-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="w-2 h-2 bg-accent-500 rounded-full animate-pulse"></div>
            <span>25 topics available</span>
          </motion.div>
        </motion.div>

        {/* Topics Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {topics.map((topic, index) => {
            const IconComponent = topic.icon;
            return (
              <motion.div
                key={topic.id}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <Link to={`/article/${topic.id}`} className="block">
                  <Card hover className="p-6 h-full">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <motion.div 
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${topic.gradient} flex items-center justify-center shadow-soft`}
                        whileHover={{ rotate: 5, scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                      >
                        <IconComponent className="w-8 h-8 text-white" />
                      </motion.div>
                      <h3 className="text-lg font-semibold text-surface-900 group-hover:text-primary-600 transition-colors">
                        {topic.title}
                      </h3>
                      <motion.div
                        className="w-full h-1 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        whileHover={{ scaleX: 1 }}
                        initial={{ scaleX: 0 }}
                      />
                    </div>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
