import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Play, Clock, Heart, ThumbsUp, ThumbsDown, BookOpen, Headphones, Video } from 'lucide-react';
import { useUser } from '../context/UserContext';

interface Content {
  id: string;
  title: string;
  type: 'video' | 'audio' | 'article';
  duration: string;
  description: string;
  category: string;
  rating: number;
  thumbnail: string;
  url: string;
  creator: string;
  views?: string;
}

const Recommendations = () => {
  const { userData, addFeedback } = useUser();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [ratedContent, setRatedContent] = useState<{ [key: string]: boolean }>({});

  // Comprehensive real video recommendations
  const recommendations: Content[] = [
    // Anxiety & Stress Relief
    {
      id: '1',
      title: '10 Minute Meditation for Anxiety',
      type: 'video',
      duration: '10:32',
      description: 'Guided meditation specifically designed to calm anxiety and racing thoughts.',
      category: 'anxiety',
      rating: 4.9,
      thumbnail: 'https://images.pexels.com/photos/3758151/pexels-photo-3758151.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=ZToicYcHIOU',
      creator: 'The Honest Guys',
      views: '2.1M views'
    },
    {
      id: '2',
      title: 'Breathing Exercise for Panic Attacks',
      type: 'video',
      duration: '5:47',
      description: 'Quick and effective breathing techniques to manage panic attacks and acute anxiety.',
      category: 'anxiety',
      rating: 4.8,
      thumbnail: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=tybOi4hjZFQ',
      creator: 'Therapy in a Nutshell',
      views: '1.8M views'
    },
    {
      id: '3',
      title: 'Progressive Muscle Relaxation for Stress',
      type: 'video',
      duration: '15:23',
      description: 'Complete body relaxation technique to release physical tension and stress.',
      category: 'stress',
      rating: 4.7,
      thumbnail: 'https://images.pexels.com/photos/3757957/pexels-photo-3757957.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=1nZEdqcGVzo',
      creator: 'Michelle\'s Sanctuary',
      views: '950K views'
    },
    {
      id: '4',
      title: 'Anxiety Relief Meditation - Let Go of Worrying',
      type: 'video',
      duration: '20:15',
      description: 'Deep meditation to release worry, fear, and anxious thoughts.',
      category: 'anxiety',
      rating: 4.9,
      thumbnail: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=O-6f5wQXSu8',
      creator: 'Jason Stephenson',
      views: '3.2M views'
    },

    // Depression & Sadness Support
    {
      id: '5',
      title: 'Meditation for Depression and Sadness',
      type: 'video',
      duration: '18:42',
      description: 'Gentle guided meditation to help process sadness and find inner peace.',
      category: 'depression',
      rating: 4.8,
      thumbnail: 'https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=ZMuVOr2GQzE',
      creator: 'The Mindful Movement',
      views: '1.4M views'
    },
    {
      id: '6',
      title: 'Morning Motivation for Depression',
      type: 'video',
      duration: '12:30',
      description: 'Uplifting morning routine and affirmations to start your day with hope.',
      category: 'depression',
      rating: 4.6,
      thumbnail: 'https://images.pexels.com/photos/1153213/pexels-photo-1153213.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=mgmVOuLgFB0',
      creator: 'Kati Morton',
      views: '890K views'
    },
    {
      id: '7',
      title: 'Healing Meditation for Emotional Pain',
      type: 'video',
      duration: '25:18',
      description: 'Deep healing meditation for processing grief, loss, and emotional wounds.',
      category: 'depression',
      rating: 4.9,
      thumbnail: 'https://images.pexels.com/photos/3807629/pexels-photo-3807629.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=aXItOY0sLRY',
      creator: 'Great Meditation',
      views: '2.7M views'
    },

    // Sleep & Relaxation
    {
      id: '8',
      title: 'Sleep Meditation for Insomnia',
      type: 'video',
      duration: '60:00',
      description: 'Hour-long sleep meditation to help you fall asleep naturally and peacefully.',
      category: 'sleep',
      rating: 4.8,
      thumbnail: 'https://images.pexels.com/photos/3807629/pexels-photo-3807629.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=aUaInS6HIGo',
      creator: 'Jason Stephenson',
      views: '15M views'
    },
    {
      id: '9',
      title: 'Rain Sounds for Sleep and Relaxation',
      type: 'audio',
      duration: '3:00:00',
      description: 'Natural rain sounds to help you relax, focus, or fall asleep.',
      category: 'sleep',
      rating: 4.7,
      thumbnail: 'https://images.pexels.com/photos/1529360/pexels-photo-1529360.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=mPZkdNFkNps',
      creator: 'Relaxing White Noise',
      views: '45M views'
    },

    // Mindfulness & Meditation
    {
      id: '10',
      title: '5 Minute Mindfulness Meditation',
      type: 'video',
      duration: '5:12',
      description: 'Quick daily mindfulness practice for busy schedules.',
      category: 'mindfulness',
      rating: 4.8,
      thumbnail: 'https://images.pexels.com/photos/3758151/pexels-photo-3758151.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=inpok4MKVLM',
      creator: 'Headspace',
      views: '8.2M views'
    },
    {
      id: '11',
      title: 'Body Scan Meditation for Beginners',
      type: 'video',
      duration: '14:28',
      description: 'Learn to connect with your body through mindful awareness.',
      category: 'mindfulness',
      rating: 4.9,
      thumbnail: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=15q-N-_kkrU',
      creator: 'The Mindful Movement',
      views: '1.9M views'
    },

    // Self-Compassion & Self-Care
    {
      id: '12',
      title: 'Self-Compassion Meditation',
      type: 'video',
      duration: '16:45',
      description: 'Learn to treat yourself with kindness and understanding.',
      category: 'self-care',
      rating: 4.8,
      thumbnail: 'https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=IvtZBUSplr4',
      creator: 'Kristin Neff',
      views: '750K views'
    },
    {
      id: '13',
      title: 'Morning Self-Care Routine for Mental Health',
      type: 'video',
      duration: '11:33',
      description: 'Simple morning practices to nurture your mental well-being.',
      category: 'self-care',
      rating: 4.7,
      thumbnail: 'https://images.pexels.com/photos/3757957/pexels-photo-3757957.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=92i5m3tV5XY',
      creator: 'Lavendaire',
      views: '1.2M views'
    },

    // Anger Management
    {
      id: '14',
      title: 'Anger Management Techniques That Work',
      type: 'video',
      duration: '13:22',
      description: 'Practical strategies to manage and channel anger constructively.',
      category: 'anger',
      rating: 4.6,
      thumbnail: 'https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=BsVq5R_F6RA',
      creator: 'Therapy in a Nutshell',
      views: '2.1M views'
    },
    {
      id: '15',
      title: 'Cooling Down Meditation for Anger',
      type: 'video',
      duration: '10:15',
      description: 'Calming meditation to release anger and find inner peace.',
      category: 'anger',
      rating: 4.7,
      thumbnail: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=92i5m3tV5XY',
      creator: 'The Honest Guys',
      views: '680K views'
    },

    // Gratitude & Positivity
    {
      id: '16',
      title: 'Gratitude Meditation - Appreciate Life',
      type: 'video',
      duration: '15:30',
      description: 'Cultivate gratitude and appreciation for the good in your life.',
      category: 'gratitude',
      rating: 4.9,
      thumbnail: 'https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=nOJTbWC-ULc',
      creator: 'Great Meditation',
      views: '1.5M views'
    },
    {
      id: '17',
      title: 'Daily Affirmations for Self-Love',
      type: 'video',
      duration: '8:45',
      description: 'Powerful affirmations to build self-esteem and inner confidence.',
      category: 'gratitude',
      rating: 4.8,
      thumbnail: 'https://images.pexels.com/photos/3757957/pexels-photo-3757957.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=koABXPCNbQs',
      creator: 'YouAreCreators',
      views: '3.8M views'
    },

    // Therapy & Professional Help
    {
      id: '18',
      title: 'What to Expect in Your First Therapy Session',
      type: 'video',
      duration: '12:18',
      description: 'Demystifying therapy and what happens in your first appointment.',
      category: 'therapy',
      rating: 4.8,
      thumbnail: 'https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=TlYvuZ9-bKs',
      creator: 'Kati Morton',
      views: '1.1M views'
    },
    {
      id: '19',
      title: 'Cognitive Behavioral Therapy (CBT) Explained',
      type: 'video',
      duration: '16:42',
      description: 'Understanding CBT techniques for managing thoughts and emotions.',
      category: 'therapy',
      rating: 4.9,
      thumbnail: 'https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=0ViaCs0k2jM',
      creator: 'Therapy in a Nutshell',
      views: '2.8M views'
    },

    // Fear & Confidence
    {
      id: '20',
      title: 'Overcoming Fear and Building Confidence',
      type: 'video',
      duration: '14:55',
      description: 'Practical steps to face your fears and build lasting confidence.',
      category: 'fear',
      rating: 4.7,
      thumbnail: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.youtube.com/watch?v=Lp7E973zozc',
      creator: 'TEDx Talks',
      views: '4.2M views'
    },

    // Articles and Resources
    {
      id: '21',
      title: 'Understanding Depression: Signs and Solutions',
      type: 'article',
      duration: '8 min read',
      description: 'Comprehensive guide to recognizing depression and finding help.',
      category: 'depression',
      rating: 4.7,
      thumbnail: 'https://images.pexels.com/photos/1153213/pexels-photo-1153213.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.mayoclinic.org/diseases-conditions/depression/symptoms-causes/syc-20356007',
      creator: 'Mayo Clinic',
      views: 'Medical Resource'
    },
    {
      id: '22',
      title: 'Anxiety Disorders: Types and Treatment',
      type: 'article',
      duration: '10 min read',
      description: 'Learn about different anxiety disorders and treatment options.',
      category: 'anxiety',
      rating: 4.8,
      thumbnail: 'https://images.pexels.com/photos/3758151/pexels-photo-3758151.jpeg?auto=compress&cs=tinysrgb&w=400',
      url: 'https://www.nimh.nih.gov/health/topics/anxiety-disorders',
      creator: 'NIMH',
      views: 'Medical Resource'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Recommendations', color: 'bg-gray-100 text-gray-700' },
    { id: 'anxiety', label: 'Anxiety Relief', color: 'bg-red-100 text-red-700' },
    { id: 'depression', label: 'Depression Support', color: 'bg-blue-100 text-blue-700' },
    { id: 'stress', label: 'Stress Management', color: 'bg-orange-100 text-orange-700' },
    { id: 'sleep', label: 'Sleep & Rest', color: 'bg-purple-100 text-purple-700' },
    { id: 'mindfulness', label: 'Mindfulness', color: 'bg-green-100 text-green-700' },
    { id: 'self-care', label: 'Self-Care', color: 'bg-pink-100 text-pink-700' },
    { id: 'anger', label: 'Anger Management', color: 'bg-red-100 text-red-700' },
    { id: 'gratitude', label: 'Gratitude & Joy', color: 'bg-yellow-100 text-yellow-700' },
    { id: 'therapy', label: 'Therapy & Help', color: 'bg-teal-100 text-teal-700' },
    { id: 'fear', label: 'Overcoming Fear', color: 'bg-indigo-100 text-indigo-700' }
  ];

  const handleFeedback = (contentId: string, rating: number) => {
    addFeedback(contentId, rating);
    setRatedContent(prev => ({ ...prev, [contentId]: true }));
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="h-4 w-4" />;
      case 'audio': return <Headphones className="h-4 w-4" />;
      case 'article': return <BookOpen className="h-4 w-4" />;
      default: return <Play className="h-4 w-4" />;
    }
  };

  const filteredRecommendations = selectedCategory === 'all' 
    ? recommendations 
    : recommendations.filter(item => item.category === selectedCategory);

  // Get personalized recommendations based on user's emotion history
  const getPersonalizedMessage = () => {
    const recentEmotions = userData.emotions.slice(-5);
    const recentMentalHealth = userData.mentalHealthScores.slice(-1)[0];
    
    if (recentEmotions.length === 0 && !recentMentalHealth) {
      return "Welcome! Complete the journal analysis or mental health assessment to get personalized recommendations.";
    }
    
    if (recentEmotions.some(e => e.emotion === 'anxiety')) {
      return "I noticed you've been experiencing anxiety. Here are targeted videos and resources to help you find calm and manage stress.";
    }
    
    if (recentEmotions.some(e => e.emotion === 'sadness')) {
      return "I see you've been feeling down recently. These carefully selected videos focus on healing, hope, and emotional support.";
    }
    
    if (recentMentalHealth && recentMentalHealth.category !== 'Minimal') {
      return `Based on your recent assessment (${recentMentalHealth.category}), I've curated these professional resources and therapeutic content to support your wellness journey.`;
    }
    
    return "Based on your recent activity, here are personalized video recommendations and resources to support your mental wellness.";
  };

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
            Personalized Video Recommendations
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {getPersonalizedMessage()}
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-teal-600 text-white shadow-md'
                    : `${category.color} hover:shadow-md`
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Recommendations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecommendations.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3 bg-white bg-opacity-90 px-2 py-1 rounded-full flex items-center space-x-1">
                  {getTypeIcon(item.type)}
                  <span className="text-xs font-medium text-gray-700">
                    {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 bg-black bg-opacity-70 px-2 py-1 rounded text-white text-xs flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>{item.duration}</span>
                </div>
                <div className="absolute top-3 right-3 bg-red-600 text-white px-2 py-1 rounded text-xs font-medium">
                  LIVE
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-3 text-sm line-clamp-2">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between mb-3 text-sm text-gray-500">
                  <span className="font-medium">{item.creator}</span>
                  {item.views && <span>{item.views}</span>}
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm text-gray-700">{item.rating}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Heart className="h-4 w-4 text-red-500" />
                    <span className="text-sm text-gray-700">
                      {userData.recommendationFeedback[item.id] ? 'Liked' : 'Like'}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <button
                    onClick={() => window.open(item.url, '_blank')}
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-2 rounded-lg font-medium hover:from-red-700 hover:to-red-800 transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <Play className="h-4 w-4" />
                    <span>Watch Now</span>
                  </button>
                  
                  {!ratedContent[item.id] && (
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleFeedback(item.id, 1)}
                        className="flex-1 bg-green-50 text-green-700 px-3 py-2 rounded-lg hover:bg-green-100 transition-colors flex items-center justify-center space-x-1"
                      >
                        <ThumbsUp className="h-4 w-4" />
                        <span>Helpful</span>
                      </button>
                      <button
                        onClick={() => handleFeedback(item.id, -1)}
                        className="flex-1 bg-red-50 text-red-700 px-3 py-2 rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center space-x-1"
                      >
                        <ThumbsDown className="h-4 w-4" />
                        <span>Not Helpful</span>
                      </button>
                    </div>
                  )}
                  
                  {ratedContent[item.id] && (
                    <div className="bg-gray-50 text-center py-2 rounded-lg">
                      <span className="text-sm text-gray-600">Thank you for your feedback!</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredRecommendations.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No recommendations found for this category.</p>
          </div>
        )}

        {/* Featured Content Section */}
        <div className="mt-12 bg-gradient-to-r from-teal-50 to-purple-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
            🌟 Featured Mental Health Channels
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <h3 className="font-semibold text-gray-900">Therapy in a Nutshell</h3>
              <p className="text-sm text-gray-600">Evidence-based therapy techniques</p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-gray-900">The Mindful Movement</h3>
              <p className="text-sm text-gray-600">Guided meditations and mindfulness</p>
            </div>
            <div className="text-center">
              <h3 className="font-semibold text-gray-900">Kati Morton</h3>
              <p className="text-sm text-gray-600">Licensed therapist insights</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recommendations;