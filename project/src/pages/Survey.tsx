import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';

interface SurveyResult {
  score: number;
  category: string;
  timestamp: Date;
}

const Survey = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [results, setResults] = useState<SurveyResult | null>(null);
  const { addMentalHealthScore } = useUser();
  const navigate = useNavigate();

  // PHQ-9 Questions
  const questions = [
    'Little interest or pleasure in doing things',
    'Feeling down, depressed, or hopeless',
    'Trouble falling or staying asleep, or sleeping too much',
    'Feeling tired or having little energy',
    'Poor appetite or overeating',
    'Feeling bad about yourself or that you are a failure or have let yourself or your family down',
    'Trouble concentrating on things, such as reading the newspaper or watching television',
    'Moving or speaking so slowly that other people could have noticed. Or the opposite being so fidgety or restless that you have been moving around a lot more than usual',
    'Thoughts that you would be better off dead, or of hurting yourself'
  ];

  const options = [
    { value: 0, label: 'Not at all' },
    { value: 1, label: 'Several days' },
    { value: 2, label: 'More than half the days' },
    { value: 3, label: 'Nearly every day' }
  ];

  const handleAnswer = (value: number) => {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate results
      const totalScore = newAnswers.reduce((sum, answer) => sum + answer, 0);
      const category = getDepressionCategory(totalScore);
      
      const result: SurveyResult = {
        score: totalScore,
        category: category,
        timestamp: new Date()
      };
      
      setResults(result);
      addMentalHealthScore(result);
      setIsComplete(true);
    }
  };

  const getDepressionCategory = (score: number) => {
    if (score >= 0 && score <= 4) return 'Minimal';
    if (score >= 5 && score <= 9) return 'Mild';
    if (score >= 10 && score <= 14) return 'Moderate';
    if (score >= 15 && score <= 19) return 'Moderately Severe';
    return 'Severe';
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Minimal': 'text-green-600 bg-green-50',
      'Mild': 'text-yellow-600 bg-yellow-50',
      'Moderate': 'text-orange-600 bg-orange-50',
      'Moderately Severe': 'text-red-600 bg-red-50',
      'Severe': 'text-red-700 bg-red-100'
    };
    return colors[category] || colors.Minimal;
  };

  const getCategoryIcon = (category: string) => {
    if (category === 'Minimal') return <CheckCircle className="h-5 w-5 text-green-600" />;
    if (category === 'Mild') return <TrendingUp className="h-5 w-5 text-yellow-600" />;
    return <AlertTriangle className="h-5 w-5 text-red-600" />;
  };

  const resetSurvey = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setIsComplete(false);
    setResults(null);
  };

  if (isComplete && results) {
    return (
      <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                {getCategoryIcon(results.category)}
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Assessment Complete
              </h1>
              <p className="text-lg text-gray-600">
                Thank you for taking the time to complete this mental health assessment.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-lg">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Results</h2>
                
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Total Score</span>
                      <TrendingUp className="h-4 w-4 text-gray-400" />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {results.score}/27
                    </div>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Category</span>
                      <ClipboardList className="h-4 w-4 text-gray-400" />
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(results.category)}`}>
                      {results.category}
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-teal-50 to-purple-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">Interpretation</h3>
                  <p className="text-gray-700">
                    {results.category === 'Minimal' && 'Your responses suggest minimal depression symptoms. Continue maintaining healthy habits and self-care practices.'}
                    {results.category === 'Mild' && 'Your responses indicate mild depression symptoms. Consider incorporating more wellness activities into your routine.'}
                    {results.category === 'Moderate' && 'Your responses suggest moderate depression symptoms. It may be helpful to speak with a mental health professional.'}
                    {results.category === 'Moderately Severe' && 'Your responses indicate moderately severe depression symptoms. We recommend consulting with a mental health professional.'}
                    {results.category === 'Severe' && 'Your responses suggest severe depression symptoms. Please consider reaching out to a mental health professional immediately.'}
                  </p>
                </div>

                {results.category !== 'Minimal' && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Resources</h3>
                    <p className="text-sm text-gray-700 mb-2">
                      If you're experiencing thoughts of self-harm, please reach out immediately:
                    </p>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• National Suicide Prevention Lifeline: 988</li>
                      <li>• Crisis Text Line: Text HOME to 741741</li>
                      <li>• Emergency Services: 911</li>
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={resetSurvey}
                  className="flex-1 bg-gradient-to-r from-teal-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-teal-700 hover:to-purple-700 transition-all duration-300"
                >
                  Take Again
                </button>
                <button
                  onClick={() => navigate('/recommendations')}
                  className="flex-1 bg-white text-teal-600 px-6 py-3 rounded-lg font-semibold border-2 border-teal-600 hover:bg-teal-50 transition-all duration-300"
                >
                  View Recommendations
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Mental Health Assessment
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            This PHQ-9 assessment helps evaluate your mental health. Please answer honestly 
            about how you've been feeling over the past two weeks.
          </p>
        </motion.div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <div className="flex items-center space-x-2">
                <ClipboardList className="h-4 w-4 text-teal-600" />
                <span className="text-sm text-teal-600">
                  {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
                </span>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-teal-600 to-purple-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Over the last 2 weeks, how often have you been bothered by:
            </h2>
            <p className="text-lg text-gray-800 mb-8 p-4 bg-gray-50 rounded-lg">
              {questions[currentQuestion]}
            </p>

            <div className="space-y-3">
              {options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(option.value)}
                  className="w-full p-4 text-left border border-gray-200 rounded-lg hover:border-teal-600 hover:bg-teal-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <div className="flex items-center">
                    <div className="w-4 h-4 border-2 border-gray-300 rounded-full mr-3 flex items-center justify-center">
                      <div className="w-2 h-2 bg-teal-600 rounded-full transition-opacity" />
                    </div>
                    <span className="font-medium text-gray-900">{option.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Survey;