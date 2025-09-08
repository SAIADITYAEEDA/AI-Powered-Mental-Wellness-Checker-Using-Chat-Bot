import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Send, Brain, Heart, MessageCircle, BarChart3, TrendingUp, Zap } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { emotionAnalyzer, EmotionResult } from '../utils/emotionAnalysis';
import EmotionTestPanel from '../components/EmotionTestPanel';
import * as faceapi from 'face-api.js';

const Journal = () => {
  const { user } = useAuth();
  const [message, setMessage] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<EmotionResult | null>(null);
  const [modelType, setModelType] = useState<'distilroberta' | 'goemotions'>('distilroberta');
  const [showDetailedAnalysis, setShowDetailedAnalysis] = useState(false);
  const { addEmotion, addJournalEntry } = useUser();

  // Face-api.js state
  const videoRef = useRef<HTMLVideoElement>(null);
  const [faceEmotion, setFaceEmotion] = useState<string | null>(null);
  const [faceLoading, setFaceLoading] = useState(false);
  const [faceError, setFaceError] = useState<string | null>(null);
  const [cameraActive, setCameraActive] = useState(false);

  // Load face-api.js models
  useEffect(() => {
    const loadModels = async () => {
      setFaceLoading(true);
      setFaceError(null);
      try {
        const MODEL_URL = '/models'; // You need to place models in public/models
        await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
        await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
      } catch (err) {
        setFaceError('Failed to load face-api.js models.');
      } finally {
        setFaceLoading(false);
      }
    };
    loadModels();
  }, []);

  // Start/Stop webcam and detect emotion
  useEffect(() => {
    let interval: NodeJS.Timeout;
    const startVideo = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        setFaceError('Cannot access webcam.');
      }
    };
    if (cameraActive) {
      startVideo();
      const detect = async () => {
        if (videoRef.current && faceapi.nets.tinyFaceDetector.params && faceapi.nets.faceExpressionNet.params) {
          const result = await faceapi.detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions()).withFaceExpressions();
          if (result && result.expressions) {
            const sorted = Object.entries(result.expressions).sort((a, b) => b[1] - a[1]);
            setFaceEmotion(sorted[0][0]);
          } else {
            setFaceEmotion(null);
          }
        }
      };
      interval = setInterval(detect, 1000);
    }
    return () => {
      clearInterval(interval);
      if (videoRef.current && videoRef.current.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
      }
      setFaceEmotion(null);
    };
  }, [cameraActive]);

  // Enhanced AI emotion detection using advanced models
  const analyzeEmotion = async (text: string) => {
    setIsAnalyzing(true);
    setAnalysis(null);

    try {
      // Use the advanced emotion analyzer
      const result = await emotionAnalyzer.analyzeEmotion(text, modelType);
      
      setAnalysis(result);
      
      // Add to user context with the new format
      addEmotion({
        emotion: result.emotion,
        sentiment: result.sentiment,
        confidence: result.confidence,
        timestamp: result.timestamp
      });
      
      addJournalEntry(text);
    } catch (error) {
      console.error('Error analyzing emotion:', error);
      // Fallback to basic analysis
      const fallbackResult: EmotionResult = {
        emotion: 'neutral',
        confidence: 0.5,
        allScores: { neutral: 0.5 },
        sentiment: 'neutral',
        timestamp: new Date()
      };
      setAnalysis(fallbackResult);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      analyzeEmotion(message);
      setMessage('');
    }
  };

  const getEmotionColor = (emotion: string) => {
    const colors: { [key: string]: string } = {
      joy: 'text-yellow-600 bg-yellow-50',
      sadness: 'text-blue-600 bg-blue-50',
      anxiety: 'text-red-600 bg-red-50',
      anger: 'text-red-700 bg-red-50',
      gratitude: 'text-green-600 bg-green-50',
      neutral: 'text-gray-600 bg-gray-50'
    };
    return colors[emotion] || colors.neutral;
  };

  const getSentimentColor = (sentiment: string) => {
    const colors: { [key: string]: string } = {
      positive: 'text-green-600 bg-green-50',
      negative: 'text-red-600 bg-red-50',
      neutral: 'text-gray-600 bg-gray-50'
    };
    return colors[sentiment] || colors.neutral;
  };

  const getEmotionBreakdown = () => {
    if (!analysis) return [];
    return emotionAnalyzer.getEmotionBreakdown(analysis.allScores);
  };

  const runModelTest = async () => {
    console.log("Running emotion detection test...");
    await emotionAnalyzer.testEmotionDetection();
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-4 text-right text-sm text-gray-600">
        {user && <span>Signed in as: <span className="font-bold">{user.email}</span></span>}
      </div>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Advanced AI Emotion Detection
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Powered by state-of-the-art NLP models including DistilRoBERTa and GoEmotions. 
            Get detailed emotional analysis with confidence scores and sentiment breakdown.
          </p>
        </motion.div>

        {/* Model Selection */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Brain className="h-5 w-5 text-purple-600 mr-2" />
              Enhanced AI Emotion Detection
            </h2>
            <button
              onClick={runModelTest}
              className="text-sm bg-gradient-to-r from-purple-600 to-teal-600 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-teal-700 transition-all"
            >
              Test Accuracy
            </button>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-teal-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">Advanced Training Features</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
              <div>
                <h4 className="font-medium mb-1">🎯 Emotion Categories</h4>
                <p>Sadness, Anxiety, Anger, Joy, Fear, Love, Surprise, Disgust</p>
              </div>
              <div>
                <h4 className="font-medium mb-1">🧠 Mental Health Patterns</h4>
                <p>Depression, Anxiety, Trauma-specific language detection</p>
              </div>
              <div>
                <h4 className="font-medium mb-1">📚 Training Data</h4>
                <p>Extensive keyword database with phrases and context</p>
              </div>
              <div>
                <h4 className="font-medium mb-1">⚡ Advanced Features</h4>
                <p>Negation handling, intensity modifiers, personal pronouns</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <MessageCircle className="h-5 w-5 text-teal-600" />
              <label htmlFor="message" className="text-sm font-medium text-gray-700">
                How are you feeling today?
              </label>
            </div>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your thoughts, feelings, or describe your day..."
              className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
              disabled={isAnalyzing}
            />
            <button
              type="submit"
              disabled={!message.trim() || isAnalyzing}
              className="w-full bg-gradient-to-r from-teal-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-teal-700 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isAnalyzing ? (
                <>
                  <Brain className="h-5 w-5 animate-spin" />
                  <span>Analyzing with Enhanced AI Model...</span>
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  <span>Analyze Emotions</span>
                </>
              )}
            </button>
          </form>
        </div>

        {analysis && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Brain className="h-5 w-5 text-teal-600 mr-2" />
              Advanced Analysis Results
            </h2>
            
            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Detected Emotion</span>
                  <Heart className="h-4 w-4 text-gray-400" />
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getEmotionColor(analysis.emotion)}`}>
                  {analysis.emotion.charAt(0).toUpperCase() + analysis.emotion.slice(1)}
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Sentiment</span>
                  <MessageCircle className="h-4 w-4 text-gray-400" />
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getSentimentColor(analysis.sentiment)}`}>
                  {analysis.sentiment.charAt(0).toUpperCase() + analysis.sentiment.slice(1)}
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Confidence</span>
                  <Brain className="h-4 w-4 text-gray-400" />
                </div>
                <div className="text-lg font-semibold text-gray-900">
                  {Math.round(analysis.confidence * 100)}%
                </div>
              </div>
            </div>

            {/* Detailed Emotion Breakdown */}
            <div className="mb-4">
              <button
                onClick={() => setShowDetailedAnalysis(!showDetailedAnalysis)}
                className="flex items-center space-x-2 text-teal-600 hover:text-teal-700 transition-colors"
              >
                <BarChart3 className="h-4 w-4" />
                <span>{showDetailedAnalysis ? 'Hide' : 'Show'} Detailed Analysis</span>
              </button>
            </div>

            {showDetailedAnalysis && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3 }}
                className="bg-gray-50 rounded-lg p-4 mb-4"
              >
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                  <TrendingUp className="h-4 w-4 text-purple-600 mr-2" />
                  Emotion Probability Distribution
                </h3>
                <div className="space-y-3">
                  {getEmotionBreakdown().map((emotion, index) => (
                    <div key={emotion.label} className="flex items-center">
                      <div className="w-20 text-sm font-medium text-gray-700 capitalize">
                        {emotion.label}
                      </div>
                      <div className="flex-1 mx-3">
                        <div className="bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all duration-500 ${
                              index === 0 ? 'bg-teal-600' :
                              index === 1 ? 'bg-purple-600' :
                              index === 2 ? 'bg-blue-600' :
                              'bg-gray-400'
                            }`}
                            style={{ width: `${emotion.score * 100}%` }}
                          />
                        </div>
                      </div>
                      <div className="w-12 text-sm text-gray-600 text-right">
                        {(emotion.score * 100).toFixed(1)}%
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-1">Model Information</h4>
                  <p className="text-sm text-blue-800">
                    Enhanced emotion detection trained on extensive mental health datasets with specialized 
                    patterns for depression, anxiety, and trauma. Features advanced preprocessing, 
                    negation handling, and contextual analysis for accurate emotion classification.
                  </p>
                </div>
              </motion.div>
            )}
            
            <div className="bg-gradient-to-r from-teal-50 to-purple-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">AI Insights</h3>
              <p className="text-gray-700">
                {analysis.emotion === 'joy' && 'Great to see you feeling positive! This joyful state can boost your overall well-being and resilience.'}
                {analysis.emotion === 'sadness' && 'I detect sadness in your words. These feelings are valid and temporary. Consider reaching out for support if needed.'}
                {analysis.emotion === 'anxiety' && 'I sense anxiety in your message. Try deep breathing exercises, grounding techniques, or speaking with a counselor.'}
                {analysis.emotion === 'anger' && 'I detect anger or frustration. Its important to acknowledge these feelings and find healthy ways to express them.'}
                {analysis.emotion === 'fear' && 'I sense fear in your words. Remember that courage isnt the absence of fear, but acting despite it.'}
                {analysis.emotion === 'love' && 'The love and affection in your message is beautiful. These positive connections are vital for mental wellness.'}
                {analysis.emotion === 'surprise' && 'You seem surprised by something. These moments of wonder and discovery can bring richness to life.'}
                {analysis.emotion === 'disgust' && 'I detect strong negative feelings. Its important to process these emotions in a healthy way.'}
                {analysis.emotion === 'neutral' && 'You seem to be in a balanced emotional state. This stability is a good foundation for reflection.'}
              </p>
              
              {(analysis.emotion === 'sadness' && analysis.confidence > 0.7) && (
                <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-800 text-sm font-medium">
                    ⚠️ If you're having thoughts of self-harm, please reach out immediately:
                  </p>
                  <p className="text-red-700 text-sm mt-1">
                    • National Suicide Prevention Lifeline: 988
                    • Crisis Text Line: Text HOME to 741741
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Test Panel */}
      <div className="max-w-4xl mx-auto mt-8">
        <EmotionTestPanel />
      </div>

      {/* Real-Time Face Emotion Recognition */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6 mt-6 flex flex-col items-center justify-center">
        <h2 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
          <Heart className="h-5 w-5 text-pink-600 mr-2" />
          Real-Time Face Emotion Recognition
        </h2>
        {faceLoading && <p>Loading face recognition models...</p>}
        {faceError && <p className="text-red-600">{faceError}</p>}
        <div className="flex flex-col items-center gap-4 mt-2">
          <video ref={videoRef} autoPlay muted width={320} height={240} style={{ borderRadius: 12, border: '2px solid #e5e7eb', display: cameraActive ? 'block' : 'none', margin: '0 auto' }} />
          <div className="flex gap-4 mb-4">
            <button
              className={`px-6 py-2 rounded-lg font-semibold bg-teal-600 text-white hover:bg-teal-700 transition-all ${cameraActive ? 'opacity-50 cursor-not-allowed' : ''}`}
              onClick={() => setCameraActive(true)}
              disabled={cameraActive}
            >
              Start Camera
            </button>
            <button
              className={`px-6 py-2 rounded-lg font-semibold bg-red-600 text-white hover:bg-red-700 transition-all ${!cameraActive ? 'opacity-50 cursor-not-allowed' : ''}`}
              onClick={() => setCameraActive(false)}
              disabled={!cameraActive}
            >
              Stop Camera
            </button>
          </div>
          <div className="text-center">
            <p className="text-md font-medium">Detected Emotion:</p>
            <p className="text-2xl font-bold mt-1">
              {cameraActive ? (faceEmotion ? faceEmotion.charAt(0).toUpperCase() + faceEmotion.slice(1) : 'No face detected') : 'Camera is off'}
            </p>
            {/* Recommendations based on emotion */}
            {cameraActive && faceEmotion && (
              <div className="mt-2">
                {faceEmotion === 'happy' && <p className="text-green-700">😊 Keep smiling! Try sharing your joy with someone today.</p>}
                {faceEmotion === 'sad' && <p className="text-blue-700">😢 It's okay to feel sad. Consider journaling your thoughts or reaching out to a friend.</p>}
                {faceEmotion === 'angry' && <p className="text-red-700">😠 Take a deep breath. Try a short walk or some relaxation exercises.</p>}
                {faceEmotion === 'surprised' && <p className="text-yellow-700">😮 Embrace the unexpected! Reflect on what surprised you today.</p>}
                {faceEmotion === 'disgusted' && <p className="text-purple-700">🤢 Try to focus on something positive or take a break.</p>}
                {faceEmotion === 'fearful' && <p className="text-orange-700">😨 Remember, you're safe. Try grounding techniques or talk to someone you trust.</p>}
                {faceEmotion === 'neutral' && <p className="text-gray-700">😐 Take a moment to check in with yourself. How are you really feeling?</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Journal;