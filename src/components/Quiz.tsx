import React, { useState } from 'react';
import { Brain, Heart, ArrowRight, CheckCircle, Star, RotateCcw, Play } from 'lucide-react';

const Quiz: React.FC = () => {
  const [currentQuiz, setCurrentQuiz] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [results, setResults] = useState<any>(null);

  const psychologyQuestions = [
    {
      question: "How often do you feel anxious or overwhelmed in your daily life?",
      options: ["Rarely or never", "Sometimes", "Often", "Almost always"]
    },
    {
      question: "How do you typically cope with stress and difficult emotions?",
      options: ["Healthy activities & support", "Talking to others", "Avoiding situations", "I struggle to cope effectively"]
    },
    {
      question: "Do you feel like you can control your emotions most days?",
      options: ["Yes, completely in control", "Mostly yes", "Sometimes", "Rarely or never"]
    },
    {
      question: "How often do you experience feelings of sadness or depression?",
      options: ["Rarely", "Occasionally", "Frequently", "Most days"]
    },
    {
      question: "Do you have a strong support network of family and friends?",
      options: ["Yes, very strong support", "Somewhat supportive", "Limited support", "No support system"]
    }
  ];

  const wellnessQuestions = [
    {
      question: "How often do you engage in physical exercise or movement?",
      options: ["Daily", "3-4 times per week", "1-2 times per week", "Rarely or never"]
    },
    {
      question: "How would you rate your sleep quality on most nights?",
      options: ["Excellent, restful sleep", "Good quality sleep", "Fair, some issues", "Poor, often disrupted"]
    },
    {
      question: "How satisfied are you with your current work-life balance?",
      options: ["Very satisfied", "Satisfied", "Somewhat dissatisfied", "Very dissatisfied"]
    },
    {
      question: "How often do you practice mindfulness or relaxation techniques?",
      options: ["Daily practice", "Several times per week", "Occasionally", "Never"]
    },
    {
      question: "How connected do you feel to your community and relationships?",
      options: ["Very connected", "Connected", "Somewhat isolated", "Very isolated"]
    }
  ];

  const calculateResults = (answers: number[], quizType: string) => {
    const totalScore = answers.reduce((sum, answer) => sum + answer, 0);
    const maxScore = answers.length * 3;
    const percentage = Math.round(((maxScore - totalScore) / maxScore) * 100);
    
    if (quizType === 'psychology') {
      if (percentage >= 80) {
        return {
          title: "Excellent Emotional Well-being",
          description: "You demonstrate strong emotional resilience and healthy coping mechanisms. You're in a great place mentally and emotionally.",
          color: "text-emerald-600",
          bgColor: "bg-emerald-50",
          score: percentage,
          recommendations: ["Continue your healthy practices", "Consider therapy for personal growth", "Share your strategies with others"]
        };
      } else if (percentage >= 60) {
        return {
          title: "Good Mental Health with Room for Growth",
          description: "You have solid emotional awareness but could benefit from additional support and coping strategies.",
          color: "text-blue-600",
          bgColor: "bg-blue-50",
          score: percentage,
          recommendations: ["Explore stress management techniques", "Consider counseling for support", "Build stronger support networks"]
        };
      } else if (percentage >= 40) {
        return {
          title: "Moderate Challenges - Support Recommended",
          description: "You're managing but facing some emotional challenges. Professional support could be very beneficial.",
          color: "text-amber-600",
          bgColor: "bg-amber-50",
          score: percentage,
          recommendations: ["Consider professional therapy", "Learn new coping strategies", "Prioritize self-care activities"]
        };
      } else {
        return {
          title: "Significant Challenges - Professional Support Needed",
          description: "You're facing considerable emotional challenges. Professional support is strongly recommended.",
          color: "text-rose-600",
          bgColor: "bg-rose-50",
          score: percentage,
          recommendations: ["Book a consultation immediately", "Consider regular therapy sessions", "Reach out to support networks"]
        };
      }
    } else {
      if (percentage >= 80) {
        return {
          title: "Excellent Overall Wellness",
          description: "You're maintaining a well-balanced, healthy lifestyle across multiple areas of wellness.",
          color: "text-emerald-600",
          bgColor: "bg-emerald-50",
          score: percentage,
          recommendations: ["Maintain current healthy habits", "Consider being a wellness advocate", "Fine-tune remaining areas"]
        };
      } else if (percentage >= 60) {
        return {
          title: "Good Wellness with Areas for Improvement",
          description: "You have many healthy habits but there are areas where improvements could enhance your well-being.",
          color: "text-blue-600",
          bgColor: "bg-blue-50",
          score: percentage,
          recommendations: ["Focus on sleep quality", "Add mindfulness practices", "Strengthen social connections"]
        };
      } else if (percentage >= 40) {
        return {
          title: "Moderate Wellness - Attention Needed",
          description: "Some aspects of your wellness need attention. Small changes can lead to significant improvements.",
          color: "text-amber-600",
          bgColor: "bg-amber-50",
          score: percentage,
          recommendations: ["Start with one healthy habit", "Consider holistic approaches", "Prioritize rest and self-care"]
        };
      } else {
        return {
          title: "Wellness Needs Immediate Attention",
          description: "Your current lifestyle may be impacting your health. Professional guidance is recommended.",
          color: "text-rose-600",
          bgColor: "bg-rose-50",
          score: percentage,
          recommendations: ["Book a wellness consultation", "Start basic self-care steps", "Consider comprehensive support"]
        };
      }
    }
  };

  const startQuiz = (quizType: string) => {
    setCurrentQuiz(quizType);
    setCurrentQuestion(0);
    setAnswers([]);
    setResults(null);
  };

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers, answerIndex];
    setAnswers(newAnswers);

    const questions = currentQuiz === 'psychology' ? psychologyQuestions : wellnessQuestions;
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const results = calculateResults(newAnswers, currentQuiz!);
      setResults(results);
    }
  };

  const resetQuiz = () => {
    setCurrentQuiz(null);
    setCurrentQuestion(0);
    setAnswers([]);
    setResults(null);
  };

  if (!currentQuiz) {
    return (
      <section id="quiz" className="py-20 bg-gradient-to-br from-purple-50 via-blue-50 to-emerald-50">
        <div className="max-w-6xl mx-auto px-6">
          
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Star className="w-6 h-6 text-yellow-500 animate-pulse" />
              <span className="text-blue-600 font-semibold uppercase tracking-wide text-sm">Interactive Assessment</span>
              <Star className="w-6 h-6 text-yellow-500 animate-pulse" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Discover Your 
              <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Wellness Journey
              </span>
            </h2>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Take our scientifically-designed quizzes to gain valuable insights into your mental health and wellness. 
              Get personalized recommendations to support your healing journey.
            </p>
          </div>

          {/* Quiz Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Psychology Quiz */}
            <div className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-blue-100">
              <div className="relative overflow-hidden rounded-2xl mb-8">
                <img
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Psychology Assessment"
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-600/80 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <Brain className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-2xl font-bold">Psychology</div>
                  <div className="text-blue-100">Mental Health Assessment</div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">Psychology Quiz</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Explore your emotional patterns, coping strategies, and psychological well-being through 
                    5 thoughtfully crafted questions designed to provide meaningful insights into your mental health.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="text-sm font-semibold text-gray-700 mb-2">What you'll discover:</div>
                  {["Emotional resilience level", "Coping mechanism effectiveness", "Support system strength"].map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-blue-500" />
                      <span className="text-sm text-gray-600">{item}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => startQuiz('psychology')}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-2xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-3 group"
                >
                  <Play className="w-5 h-5" />
                  Start Psychology Quiz
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </div>

            {/* Wellness Quiz */}
            <div className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-emerald-100">
              <div className="relative overflow-hidden rounded-2xl mb-8">
                <img
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Wellness Assessment"
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-600/80 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-2xl font-bold">Wellness</div>
                  <div className="text-emerald-100">Lifestyle Assessment</div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">Wellness Quiz</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Evaluate your lifestyle, self-care practices, and overall wellness through 
                    5 comprehensive questions that help identify areas for growth and improvement in your daily life.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="text-sm font-semibold text-gray-700 mb-2">What you'll discover:</div>
                  {["Physical wellness status", "Work-life balance assessment", "Self-care practice evaluation"].map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span className="text-sm text-gray-600">{item}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => startQuiz('wellness')}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-4 rounded-2xl font-bold text-lg hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-3 group"
                >
                  <Play className="w-5 h-5" />
                  Start Wellness Quiz
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (results) {
    return (
      <section className="py-20 bg-gradient-to-br from-purple-50 via-blue-50 to-emerald-50">
        <div className="max-w-4xl mx-auto px-6">
          <div className={`bg-white rounded-3xl p-8 shadow-2xl border-l-8 ${currentQuiz === 'psychology' ? 'border-blue-600' : 'border-emerald-600'}`}>
            
            {/* Results Header */}
            <div className="text-center mb-8">
              <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Star className="w-12 h-12 text-white" />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Your Personalized Results</h2>
              
              <div className="flex items-center justify-center gap-6 mb-6">
                <div className="text-center">
                  <div className="text-5xl font-bold text-gray-800 mb-2">{results.score}%</div>
                  <div className="text-gray-600 font-medium">Wellness Score</div>
                </div>
                <div className="w-32 h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${currentQuiz === 'psychology' ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-gradient-to-r from-emerald-500 to-teal-500'}`}
                    style={{ width: `${results.score}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Results Content */}
            <div className={`${results.bgColor} rounded-2xl p-8 mb-8`}>
              <h3 className={`text-2xl md:text-3xl font-bold ${results.color} mb-4`}>{results.title}</h3>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">{results.description}</p>
              
              <div className="space-y-4">
                <h4 className="font-bold text-gray-800 text-lg">Personalized Recommendations:</h4>
                {results.recommendations.map((rec: string, index: number) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 leading-relaxed">{rec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white px-8 py-4 rounded-full font-bold hover:from-blue-700 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Book Free Consultation
              </button>
              <button
                onClick={resetQuiz}
                className="bg-gray-100 text-gray-700 px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Take Another Quiz
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Quiz Questions
  const questions = currentQuiz === 'psychology' ? psychologyQuestions : wellnessQuestions;
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 via-blue-50 to-emerald-50">
      <div className="max-w-3xl mx-auto px-6">
        <div className="bg-white rounded-3xl p-8 shadow-2xl">
          
          {/* Progress Header */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 capitalize">
                {currentQuiz} Assessment
              </h2>
              <span className="text-gray-600 font-medium">
                {currentQuestion + 1} of {questions.length}
              </span>
            </div>
            
            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${currentQuiz === 'psychology' ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-gradient-to-r from-emerald-500 to-teal-500'}`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <div className="mb-8">
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-8 leading-relaxed">
              {questions[currentQuestion].question}
            </h3>
            
            <div className="space-y-4">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className="w-full p-6 text-left bg-gray-50 hover:bg-blue-50 rounded-2xl transition-all duration-300 border-2 border-gray-100 hover:border-blue-300 hover:shadow-md group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-6 h-6 border-2 border-gray-300 rounded-full group-hover:border-blue-500 transition-colors duration-300"></div>
                    <span className="text-gray-700 group-hover:text-blue-700 font-medium">
                      {option}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Exit Button */}
          <button
            onClick={resetQuiz}
            className="text-gray-500 hover:text-gray-700 transition-colors duration-300 font-medium"
          >
            ← Exit Assessment
          </button>
        </div>
      </div>
    </section>
  );
};

export default Quiz;