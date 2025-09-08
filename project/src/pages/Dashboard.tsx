import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { TrendingUp, Heart, Brain, Calendar, Target, Award } from 'lucide-react';
import { useUser } from '../context/UserContext';

const Dashboard = () => {
  const { userData } = useUser();

  // Process emotion data for charts
  const emotionTrends = useMemo(() => {
    const last30Days = userData.emotions.slice(-30);
    const groupedByDate = last30Days.reduce((acc: any, emotion) => {
      const date = emotion.timestamp.toDateString();
      if (!acc[date]) {
        acc[date] = { date, emotions: [] };
      }
      acc[date].emotions.push(emotion);
      return acc;
    }, {});

    return Object.values(groupedByDate).map((day: any) => {
      const positiveCount = day.emotions.filter((e: any) => e.sentiment === 'positive').length;
      const negativeCount = day.emotions.filter((e: any) => e.sentiment === 'negative').length;
      const neutralCount = day.emotions.filter((e: any) => e.sentiment === 'neutral').length;
      
      return {
        date: day.date,
        positive: positiveCount,
        negative: negativeCount,
        neutral: neutralCount,
        total: day.emotions.length
      };
    });
  }, [userData.emotions]);

  // Process emotion distribution
  const emotionDistribution = useMemo(() => {
    const emotionCounts = userData.emotions.reduce((acc: any, emotion) => {
      acc[emotion.emotion] = (acc[emotion.emotion] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(emotionCounts).map(([emotion, count]) => ({
      name: emotion.charAt(0).toUpperCase() + emotion.slice(1),
      value: count as number
    }));
  }, [userData.emotions]);

  // Process mental health scores
  const mentalHealthTrends = useMemo(() => {
    return userData.mentalHealthScores.map((score, index) => ({
      date: score.timestamp.toDateString(),
      score: score.score,
      category: score.category,
      assessment: index + 1
    }));
  }, [userData.mentalHealthScores]);

  // Calculate statistics
  const stats = useMemo(() => {
    const totalEntries = userData.journalEntries.length;
    const totalEmotions = userData.emotions.length;
    const totalAssessments = userData.mentalHealthScores.length;
    
    const recentEmotions = userData.emotions.slice(-7);
    const positiveRatio = recentEmotions.length > 0 
      ? (recentEmotions.filter(e => e.sentiment === 'positive').length / recentEmotions.length) * 100
      : 0;

    const latestScore = userData.mentalHealthScores[userData.mentalHealthScores.length - 1];
    
    return {
      totalEntries,
      totalEmotions,
      totalAssessments,
      positiveRatio: Math.round(positiveRatio),
      latestScore: latestScore?.score || 0,
      latestCategory: latestScore?.category || 'Not assessed'
    };
  }, [userData]);

  const emotionColors = [
    '#14B8A6', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444', '#6B7280'
  ];

  const COLORS = ['#14B8A6', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444', '#6B7280'];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Mental Wellness Dashboard
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Track your emotional journey and mental health progress over time with detailed insights and analytics.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Journal Entries</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalEntries}</p>
              </div>
              <div className="bg-teal-100 p-3 rounded-full">
                <Heart className="h-6 w-6 text-teal-600" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Emotions Tracked</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalEmotions}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <Brain className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Positive Mood (7 days)</p>
                <p className="text-2xl font-bold text-gray-900">{stats.positiveRatio}%</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Latest Assessment</p>
                <p className="text-2xl font-bold text-gray-900">{stats.latestCategory}</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <Award className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Emotion Trends Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <TrendingUp className="h-5 w-5 text-teal-600 mr-2" />
              Emotion Trends (Last 30 Days)
            </h2>
            {emotionTrends.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={emotionTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="positive" stroke="#10B981" strokeWidth={2} />
                  <Line type="monotone" dataKey="negative" stroke="#EF4444" strokeWidth={2} />
                  <Line type="monotone" dataKey="neutral" stroke="#6B7280" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-300 flex items-center justify-center text-gray-500">
                No emotion data available. Start journaling to see trends!
              </div>
            )}
          </motion.div>

          {/* Emotion Distribution Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Heart className="h-5 w-5 text-purple-600 mr-2" />
              Emotion Distribution
            </h2>
            {emotionDistribution.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={emotionDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {emotionDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-300 flex items-center justify-center text-gray-500">
                No emotion data available. Start journaling to see distribution!
              </div>
            )}
          </motion.div>
        </div>

        {/* Mental Health Assessments */}
        {mentalHealthTrends.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Calendar className="h-5 w-5 text-blue-600 mr-2" />
              Mental Health Assessment History
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mentalHealthTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="assessment" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="score" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        )}

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <Target className="h-5 w-5 text-green-600 mr-2" />
            Recent Activity
          </h2>
          <div className="space-y-4">
            {userData.emotions.slice(-5).reverse().map((emotion, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    emotion.sentiment === 'positive' ? 'bg-green-500' :
                    emotion.sentiment === 'negative' ? 'bg-red-500' : 'bg-gray-500'
                  }`} />
                  <span className="font-medium text-gray-900 capitalize">{emotion.emotion}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">{emotion.timestamp.toLocaleDateString()}</p>
                  <p className="text-xs text-gray-500">{Math.round(emotion.confidence * 100)}% confidence</p>
                </div>
              </div>
            ))}
            {userData.emotions.length === 0 && (
              <p className="text-gray-500 text-center py-8">
                No recent activity. Start journaling to track your emotions!
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;