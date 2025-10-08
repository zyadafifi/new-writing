import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import Layout from "../components/Layout";
import { Button, Card } from "../components/ui";
import { ArrowRight, BookOpen, Clock } from "lucide-react";

// Sample articles for each topic (300 words each)
const articles = {
  "personal-growth": {
    title: "Personal Growth",
    content: `Personal growth is a lifelong journey of self-improvement and self-discovery. It involves developing your skills, expanding your knowledge, and becoming the best version of yourself. This process requires dedication, patience, and a willingness to step outside your comfort zone.

The foundation of personal growth lies in self-awareness. Understanding your strengths, weaknesses, values, and goals provides a roadmap for improvement. Regular self-reflection helps identify areas where growth is needed and celebrates progress made along the way.

Setting clear, achievable goals is crucial for personal development. These goals should be specific, measurable, and aligned with your values. Breaking larger objectives into smaller, manageable steps makes the journey less overwhelming and more rewarding.

Learning new skills and acquiring knowledge continuously keeps your mind sharp and opens new opportunities. Whether through formal education, online courses, reading, or hands-on experience, learning fuels personal growth and adaptability in an ever-changing world.

Building meaningful relationships and networking with others provides support, inspiration, and diverse perspectives. Surrounding yourself with positive influences and mentors can accelerate your growth journey and provide valuable guidance during challenging times.

Embracing failure as a learning opportunity rather than a setback is essential for growth. Each mistake offers valuable lessons and helps build resilience. Successful people understand that failure is part of the journey, not the destination.

Taking care of your physical and mental health is fundamental to personal growth. Regular exercise, proper nutrition, adequate sleep, and stress management create the foundation for peak performance and well-being.

Personal growth is not a destination but an ongoing process. It requires commitment, patience, and self-compassion. By focusing on continuous improvement and maintaining a growth mindset, you can unlock your full potential and create a fulfilling, meaningful life.`,
  },
  "career-development": {
    title: "Career Development",
    content: `Career development is a strategic approach to advancing your professional life through continuous learning, skill building, and strategic planning. In today's rapidly evolving job market, taking control of your career trajectory is more important than ever.

The first step in career development is conducting an honest self-assessment. Identify your strengths, interests, values, and career aspirations. Understanding what motivates you and where your talents lie helps guide your career decisions and ensures alignment between your work and personal fulfillment.

Setting clear career goals provides direction and purpose to your professional journey. These goals should be specific, measurable, and time-bound. Whether aiming for a promotion, career change, or skill enhancement, having defined objectives helps focus your efforts and track progress.

Continuous learning is the cornerstone of career advancement. Industries evolve rapidly, and staying current with trends, technologies, and best practices is crucial. Pursue relevant certifications, attend workshops, take online courses, or earn advanced degrees to remain competitive and valuable in your field.

Building a strong professional network opens doors to opportunities that might not be publicly advertised. Attend industry events, join professional associations, maintain relationships with colleagues, and leverage social media platforms like LinkedIn to expand your network and visibility.

Seeking mentorship and guidance from experienced professionals can accelerate your career growth. Mentors provide valuable insights, advice, and support while helping you navigate challenges and make informed decisions about your career path.

Taking on challenging projects and responsibilities demonstrates your capabilities and commitment to growth. Volunteer for cross-functional teams, lead initiatives, or take on stretch assignments that expand your skills and showcase your potential to leadership.

Regular performance reviews and feedback sessions with supervisors help identify areas for improvement and career advancement opportunities. Be proactive in seeking feedback and discussing your career goals with your manager to ensure alignment and support for your professional development journey.`,
  },
  relationships: {
    title: "Relationships",
    content: `Relationships form the cornerstone of human experience, providing connection, support, and meaning to our lives. Whether romantic, familial, or platonic, healthy relationships require effort, communication, and mutual respect to flourish and endure through life's challenges.

Effective communication is the foundation of all strong relationships. This involves not only expressing yourself clearly and honestly but also actively listening to others. Pay attention to both verbal and non-verbal cues, ask clarifying questions, and show empathy when others share their thoughts and feelings.

Trust serves as the bedrock of meaningful relationships. Building trust takes time and consistency, while rebuilding it after betrayal requires patience and commitment from both parties. Be reliable, keep your promises, and maintain confidentiality when others share personal information with you.

Setting healthy boundaries is essential for maintaining respect and preventing resentment in relationships. Clearly communicate your needs, limits, and expectations while respecting those of others. Boundaries help create safe spaces where individuals can be authentic without fear of judgment or exploitation.

Conflict is inevitable in any relationship, but how you handle disagreements determines the relationship's strength. Approach conflicts with a problem-solving mindset rather than a win-lose mentality. Focus on the issue at hand, avoid personal attacks, and seek compromises that honor both parties' needs.

Quality time and shared experiences strengthen relationship bonds. Make intentional efforts to connect regularly, whether through meaningful conversations, shared activities, or simply being present with one another. In our digital age, putting away devices and giving full attention shows care and respect.

Forgiveness plays a crucial role in relationship longevity. Holding grudges damages both the relationship and your own well-being. Learn to forgive others' mistakes while also being willing to apologize and make amends when you've caused harm.

Supporting each other's growth and dreams strengthens relationships over time. Celebrate successes, offer encouragement during challenges, and respect each other's individual journeys while maintaining your connection as a team.`,
  },
  "health-wellness": {
    title: "Health & Wellness",
    content: `Health and wellness encompass more than just the absence of disease; they represent a holistic approach to living that includes physical, mental, and emotional well-being. Achieving optimal health requires consistent effort and lifestyle choices that support your body and mind.

Physical fitness forms a crucial component of overall health. Regular exercise strengthens muscles, improves cardiovascular health, boosts immune function, and releases endorphins that enhance mood. Find activities you enjoy, whether it's walking, swimming, dancing, or playing sports, and aim for at least 150 minutes of moderate exercise weekly.

Nutrition plays a fundamental role in health and energy levels. Focus on consuming whole, unprocessed foods including fruits, vegetables, lean proteins, and whole grains. Stay hydrated by drinking plenty of water throughout the day, and limit processed foods, excessive sugar, and unhealthy fats that can contribute to chronic diseases.

Quality sleep is essential for physical recovery, mental clarity, and emotional regulation. Establish a consistent sleep schedule, create a relaxing bedtime routine, and ensure your sleep environment is cool, dark, and quiet. Most adults need 7-9 hours of sleep nightly for optimal functioning.

Mental health is equally important as physical health. Practice stress management techniques such as meditation, deep breathing, or mindfulness. Seek professional help when needed, and don't hesitate to discuss mental health concerns with healthcare providers or counselors.

Preventive healthcare helps detect and address health issues before they become serious problems. Schedule regular check-ups, screenings, and vaccinations as recommended by healthcare professionals. Stay informed about your family health history and discuss any concerns with your doctor.

Social connections and relationships significantly impact health and longevity. Maintain meaningful relationships, participate in community activities, and seek support when needed. Isolation and loneliness can negatively affect both physical and mental health.

Work-life balance is crucial for sustained wellness. Set boundaries between work and personal time, take regular breaks, and engage in activities that bring joy and relaxation. Chronic stress and burnout can undermine all other health efforts, making balance essential for long-term well-being.`,
  },
  "finance-money": {
    title: "Finance & Money",
    content: `Financial literacy and money management are essential life skills that significantly impact your quality of life, stress levels, and future opportunities. Developing healthy financial habits early can lead to long-term security and the freedom to pursue your goals and dreams.

Creating and maintaining a budget is the foundation of financial health. Track your income and expenses to understand where your money goes each month. Categorize spending into needs versus wants, and identify areas where you can reduce unnecessary expenses. Use budgeting apps or spreadsheets to make this process easier and more consistent.

Building an emergency fund should be a top financial priority. Aim to save three to six months' worth of living expenses in an easily accessible account. This safety net protects you from unexpected expenses like medical bills, car repairs, or job loss without resorting to high-interest debt.

Understanding and managing debt is crucial for financial wellness. Prioritize paying off high-interest debt first, such as credit cards, while making minimum payments on other debts. Consider debt consolidation or payment plans if you're struggling with multiple debts. Avoid taking on unnecessary debt and use credit responsibly.

Investing for the future helps your money grow over time through compound interest. Start investing early, even with small amounts, in diversified portfolios that match your risk tolerance and time horizon. Take advantage of employer-sponsored retirement plans, especially if they offer matching contributions.

Setting financial goals provides direction and motivation for your money management efforts. Whether saving for a home, education, vacation, or retirement, specific goals help you make informed spending decisions and stay committed to your financial plan.

Protecting your financial future through insurance is often overlooked but essential. Health, disability, life, and property insurance protect against catastrophic losses that could derail your financial progress. Review your insurance needs regularly and adjust coverage as your life circumstances change.

Continuously educating yourself about personal finance helps you make better money decisions. Read books, attend workshops, or consult with financial advisors to improve your financial knowledge and adapt to changing economic conditions and life circumstances.`,
  },
  // Add more articles for other topics...
  default: {
    title: "Selected Topic",
    content: `This is a sample article about your selected topic. In a real implementation, each topic would have its own comprehensive 300-word article covering the key aspects, benefits, challenges, and practical applications of the subject matter.

The article would provide valuable insights and information that help readers understand the topic better before they begin answering the guided questions. This reading phase is crucial as it gives context and background knowledge that will inform their responses.

Each article is carefully crafted to be engaging, informative, and thought-provoking, encouraging readers to reflect on how the topic relates to their own experiences and perspectives. The content serves as a foundation for the deeper exploration that follows in the question-answering phase.

The articles cover various aspects of the topic, including its importance, practical applications, common challenges, and potential benefits. This comprehensive approach ensures that readers have a well-rounded understanding before proceeding to share their own thoughts and experiences.

By reading the article first, users can provide more informed and thoughtful responses to the questions that follow, leading to a richer and more meaningful reflection experience. This structured approach helps maximize the learning and self-discovery potential of the platform.

The combination of reading and reflection creates a powerful learning experience that goes beyond simple question-and-answer formats. It encourages critical thinking, personal connection, and deeper understanding of important life topics.

This methodology has been proven effective in educational settings and personal development programs, making it an ideal approach for this platform's goals of promoting thoughtful reflection and personal growth through structured learning experiences.`,
  },
};

export default function Article() {
  const { topicId } = useParams();
  const article = articles[topicId] || articles["default"];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Article Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 text-sm text-surface-500 mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <BookOpen className="w-4 h-4" />
            <span>Reading Article</span>
            <Clock className="w-4 h-4" />
            <span>5 min read</span>
          </motion.div>
          
          <motion.h1 
            className="text-5xl font-bold font-display bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent mb-6"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {article.title}
          </motion.h1>
          
          <motion.p 
            className="text-xl text-surface-600 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Take a moment to read through this article. When you're ready, proceed to answer the guided questions that will help you reflect on the content.
          </motion.p>
        </motion.div>

        {/* Article Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <Card className="p-8 mb-12">
            <div className="prose prose-lg max-w-none">
              <motion.div 
                className="text-surface-700 leading-relaxed whitespace-pre-line"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.0 }}
              >
                {article.content}
              </motion.div>
            </div>
          </Card>
        </motion.div>

        {/* Next Button */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <Button
            as={Link}
            to={`/questions/${topicId}`}
            variant="gradient"
            size="lg"
            className="inline-flex items-center min-w-[200px]"
          >
            Continue to Questions
            <motion.div
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowRight className="ml-2 w-5 h-5" />
            </motion.div>
          </Button>
        </motion.div>
      </div>
    </Layout>
  );
}
