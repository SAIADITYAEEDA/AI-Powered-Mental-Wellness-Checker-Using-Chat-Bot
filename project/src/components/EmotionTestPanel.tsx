import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Brain, CheckCircle, AlertCircle } from 'lucide-react';
import { emotionAnalyzer, EmotionResult } from '../utils/emotionAnalysis';

const EmotionTestPanel: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState<Array<{
    text: string;
    result: EmotionResult;
    expected?: string;
  }>>([]);

  const testCases = [
    { text: "I cry myself to sleep some nights.", expected: "sadness" },
    { text: "It feels like nobody would care if I disappeared.", expected: "sadness" },
    { text: "I'm having panic attacks and can't breathe properly.", expected: "anxiety" },
    { text: "I feel worthless and like a complete failure.", expected: "sadness" },
    { text: "I want to hurt myself because the pain is too much.", expected: "sadness" },
    { text: "I'm so excited about my new job opportunity!", expected: "joy" },
    { text: "I love spending time with my family on weekends.", expected: "love" },
    { text: "This situation is making me incredibly angry.", expected: "anger" },
    { text: "I'm terrified of what might happen tomorrow.", expected: "fear" },
    { text: "What a wonderful surprise this is!", expected: "surprise" },
    { text: "This makes me feel sick and disgusted.", expected: "disgust" },
    { text: "I'm so anxious about the presentation tomorrow.", expected: "anxiety" },
    { text: "I hate everything about my life right now.", expected: "anger" },
    { text: "I feel empty and numb inside, like nothing matters.", expected: "sadness" },
    { text: "I'm overwhelmed with stress and pressure.", expected: "anxiety" }
  ];

  const runTests = async () => {
    setIsRunning(true);
    setTestResults([]);

    const results = [];
    for (const testCase of testCases) {
      try {
        const result = await emotionAnalyzer.analyzeEmotion(testCase.text);
        results.push({
          text: testCase.text,
          result,
          expected: testCase.expected
        });
        setTestResults([...results]); // Update UI progressively
      } catch (error) {
        console.error('Test failed:', error);
      }
    }

    setIsRunning(false);
  };

  const getAccuracyColor = (detected: string, expected?: string) => {
    if (!expected) return 'text-gray-600';
    
    // Check if detected emotion is close to expected
    const emotionGroups = {
      positive: ['joy', 'love', 'gratitude', 'excitement', 'admiration'],
      negative: ['sadness', 'anger', 'fear', 'disappointment', 'grief'],
      neutral: ['surprise', 'neutral', 'confusion']
    };

    const getGroup = (emotion: string) => {
      for (const [group, emotions] of Object.entries(emotionGroups)) {
        if (emotions.includes(emotion)) return group;
      }
      return 'other';
    };

    const detectedGroup = getGroup(detected);
    const expectedGroup = getGroup(expected);

    if (detected === expected) return 'text-green-600';
    if (detectedGroup === expectedGroup) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900 flex items-center">
          <Brain className="h-5 w-5 text-purple-600 mr-2" />
          Emotion Detection Test Suite
        </h2>
        <button
          onClick={runTests}
          disabled={isRunning}
          className="bg-gradient-to-r from-purple-600 to-teal-600 text-white px-4 py-2 rounded-lg font-medium hover:from-purple-700 hover:to-teal-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          {isRunning ? (
            <>
              <Brain className="h-4 w-4 animate-spin" />
              <span>Running Tests...</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4" />
              <span>Run Tests</span>
            </>
          )}
        </button>
      </div>

      {testResults.length > 0 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 mb-4">
            <div className="bg-green-50 p-3 rounded-lg text-center">
              <div className="text-2xl font-bold text-green-600">
                {testResults.filter(r => r.result.emotion === r.expected).length}
              </div>
              <div className="text-sm text-green-700">Exact Matches</div>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {testResults.filter(r => {
                  const emotionGroups = {
                    positive: ['joy', 'love', 'gratitude', 'excitement', 'admiration'],
                    negative: ['sadness', 'anger', 'fear', 'disappointment', 'grief']
                  };
                  const getGroup = (emotion: string) => {
                    for (const [group, emotions] of Object.entries(emotionGroups)) {
                      if (emotions.includes(emotion)) return group;
                    }
                    return 'other';
                  };
                  return getGroup(r.result.emotion) === getGroup(r.expected || '') && r.result.emotion !== r.expected;
                }).length}
              </div>
              <div className="text-sm text-yellow-700">Category Matches</div>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg text-center">
              <div className="text-2xl font-bold text-blue-600">
                {(testResults.reduce((sum, r) => sum + r.result.confidence, 0) / testResults.length * 100).toFixed(1)}%
              </div>
              <div className="text-sm text-blue-700">Avg Confidence</div>
            </div>
          </div>

          <div className="max-h-96 overflow-y-auto space-y-3">
            {testResults.map((test, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="flex items-start justify-between mb-2">
                  <p className="text-sm text-gray-800 flex-1 mr-4">"{test.text}"</p>
                  <div className="flex items-center space-x-2">
                    {test.result.emotion === test.expected ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-yellow-600" />
                    )}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                  <div>
                    <span className="font-medium text-gray-600">Expected: </span>
                    <span className="capitalize text-gray-800">{test.expected}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Detected: </span>
                    <span className={`capitalize font-medium ${getAccuracyColor(test.result.emotion, test.expected)}`}>
                      {test.result.emotion}
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-600">Confidence: </span>
                    <span className="font-medium text-gray-800">
                      {(test.result.confidence * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>

                <div className="mt-2">
                  <span className="font-medium text-gray-600 text-sm">Sentiment: </span>
                  <span className={`text-sm font-medium ${
                    test.result.sentiment === 'positive' ? 'text-green-600' :
                    test.result.sentiment === 'negative' ? 'text-red-600' :
                    'text-gray-600'
                  }`}>
                    {test.result.sentiment}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {testResults.length === 0 && !isRunning && (
        <div className="text-center py-8 text-gray-500">
          <Brain className="h-12 w-12 mx-auto mb-4 text-gray-300" />
          <p>Click "Run Tests" to evaluate emotion detection accuracy</p>
          <p className="text-sm mt-2">Tests include challenging cases for sadness, anxiety, and complex emotions</p>
        </div>
      )}
    </div>
  );
};

export default EmotionTestPanel;