// Enhanced emotion analysis utilities with extensive training data simulation
export interface EmotionResult {
  emotion: string;
  confidence: number;
  allScores: { [key: string]: number };
  sentiment: string;
  timestamp: Date;
}

export interface EmotionScore {
  label: string;
  score: number;
}

// Comprehensive emotion detection with extensive training data
export class EmotionAnalyzer {
  private static instance: EmotionAnalyzer;
  private trainingData: Map<string, any> = new Map();

  // Extensive emotion keyword database (simulating large training dataset)
  private emotionDatabase = {
    sadness: {
      primary: [
        'sad', 'depressed', 'miserable', 'heartbroken', 'devastated', 'grief', 'sorrow', 
        'melancholy', 'despair', 'hopeless', 'despondent', 'dejected', 'downhearted',
        'forlorn', 'gloomy', 'mournful', 'woeful', 'doleful', 'cheerless', 'dismal'
      ],
      secondary: [
        'down', 'blue', 'low', 'empty', 'lonely', 'isolated', 'abandoned', 'rejected',
        'hurt', 'pain', 'ache', 'broken', 'shattered', 'crushed', 'defeated', 'lost',
        'numb', 'hollow', 'void', 'dark', 'heavy', 'drained', 'exhausted'
      ],
      contextual: [
        'cry', 'tears', 'weep', 'sob', 'mourn', 'loss', 'death', 'goodbye', 'end',
        'over', 'gone', 'never', 'nothing', 'nobody', 'alone', 'disappear', 'fade',
        'sleep', 'tired', 'give up', 'quit', 'done', 'cant take', 'enough'
      ],
      phrases: [
        'cry myself to sleep', 'nobody cares', 'feel like dying', 'want to disappear',
        'nothing matters', 'no point', 'give up', 'cant go on', 'feel empty inside',
        'lost everything', 'broken inside', 'feel worthless', 'hate myself',
        'want it to end', 'tired of living', 'feel hopeless', 'no one understands'
      ]
    },
    
    anxiety: {
      primary: [
        'anxious', 'worried', 'nervous', 'scared', 'afraid', 'terrified', 'frightened',
        'panicked', 'stressed', 'overwhelmed', 'tense', 'uneasy', 'apprehensive',
        'restless', 'agitated', 'jittery', 'on edge', 'paranoid', 'fearful'
      ],
      secondary: [
        'concerned', 'troubled', 'disturbed', 'unsettled', 'uncomfortable', 'insecure',
        'uncertain', 'doubtful', 'hesitant', 'cautious', 'wary', 'suspicious',
        'jumpy', 'fidgety', 'shaky', 'trembling', 'sweating', 'racing heart'
      ],
      contextual: [
        'panic', 'attack', 'breath', 'breathing', 'chest', 'tight', 'suffocating',
        'dizzy', 'nauseous', 'sick', 'stomach', 'butterflies', 'knots', 'racing',
        'thoughts', 'mind', 'overthinking', 'spiraling', 'catastrophizing'
      ],
      phrases: [
        'panic attack', 'cant breathe', 'heart racing', 'feel sick', 'going crazy',
        'losing control', 'something bad', 'what if', 'overthinking everything',
        'cant stop worrying', 'mind racing', 'feel trapped', 'cant escape',
        'everything wrong', 'disaster waiting', 'worst case scenario'
      ]
    },

    anger: {
      primary: [
        'angry', 'furious', 'enraged', 'livid', 'irate', 'outraged', 'incensed',
        'infuriated', 'mad', 'rage', 'wrath', 'ire', 'indignant', 'resentful',
        'bitter', 'hostile', 'aggressive', 'violent', 'explosive'
      ],
      secondary: [
        'annoyed', 'irritated', 'frustrated', 'aggravated', 'bothered', 'upset',
        'pissed', 'heated', 'steamed', 'ticked off', 'fed up', 'sick of',
        'disgusted', 'revolted', 'appalled', 'offended', 'insulted'
      ],
      contextual: [
        'hate', 'despise', 'loathe', 'detest', 'abhor', 'cant stand', 'sick of',
        'enough', 'stop', 'quit', 'done', 'fed up', 'boiling', 'explode',
        'punch', 'hit', 'fight', 'kill', 'destroy', 'break', 'smash'
      ],
      phrases: [
        'so angry', 'hate everything', 'want to scream', 'losing my mind',
        'had enough', 'sick and tired', 'boiling point', 'see red',
        'want to punch', 'makes me sick', 'cant take it', 'driving me crazy'
      ]
    },

    joy: {
      primary: [
        'happy', 'joyful', 'excited', 'thrilled', 'delighted', 'cheerful', 'elated',
        'euphoric', 'blissful', 'content', 'pleased', 'glad', 'overjoyed',
        'ecstatic', 'jubilant', 'exhilarated', 'radiant', 'beaming', 'glowing'
      ],
      secondary: [
        'good', 'great', 'amazing', 'wonderful', 'fantastic', 'awesome', 'brilliant',
        'perfect', 'beautiful', 'lovely', 'marvelous', 'spectacular', 'incredible',
        'outstanding', 'excellent', 'superb', 'magnificent', 'fabulous'
      ],
      contextual: [
        'smile', 'laugh', 'celebrate', 'party', 'dance', 'sing', 'cheer',
        'achievement', 'success', 'win', 'accomplish', 'proud', 'triumph',
        'victory', 'breakthrough', 'milestone', 'dream come true'
      ],
      phrases: [
        'so happy', 'feel amazing', 'on cloud nine', 'over the moon',
        'best day ever', 'dream come true', 'cant stop smiling',
        'feel incredible', 'so excited', 'absolutely thrilled'
      ]
    },

    fear: {
      primary: [
        'afraid', 'scared', 'terrified', 'frightened', 'petrified', 'horrified',
        'panicked', 'alarmed', 'startled', 'shocked', 'spooked', 'intimidated',
        'threatened', 'vulnerable', 'helpless', 'powerless', 'defenseless'
      ],
      secondary: [
        'nervous', 'worried', 'concerned', 'uneasy', 'apprehensive', 'anxious',
        'tense', 'stressed', 'overwhelmed', 'insecure', 'uncertain', 'doubtful',
        'cautious', 'wary', 'suspicious', 'paranoid'
      ],
      contextual: [
        'danger', 'threat', 'risk', 'unsafe', 'vulnerable', 'exposed', 'trapped',
        'cornered', 'hunted', 'stalked', 'followed', 'watched', 'monitored',
        'nightmare', 'horror', 'terror', 'dread', 'phobia'
      ],
      phrases: [
        'so scared', 'terrified of', 'afraid that', 'fear the worst',
        'nightmare scenario', 'worst fear', 'scared to death',
        'feel threatened', 'in danger', 'not safe'
      ]
    },

    love: {
      primary: [
        'love', 'adore', 'cherish', 'treasure', 'devoted', 'affection', 'passion',
        'romance', 'intimate', 'caring', 'tender', 'gentle', 'warm', 'fond',
        'attached', 'connected', 'bonded', 'soulmate', 'beloved'
      ],
      secondary: [
        'like', 'enjoy', 'appreciate', 'value', 'admire', 'respect', 'honor',
        'special', 'dear', 'precious', 'important', 'meaningful', 'significant',
        'close', 'intimate', 'personal', 'private', 'sacred'
      ],
      contextual: [
        'heart', 'soul', 'forever', 'always', 'eternal', 'endless', 'infinite',
        'together', 'relationship', 'partner', 'family', 'friend', 'companion',
        'kiss', 'hug', 'embrace', 'hold', 'touch', 'caress'
      ],
      phrases: [
        'love you so much', 'mean everything', 'cant live without',
        'love of my life', 'soulmate', 'perfect match',
        'deeply in love', 'head over heels', 'crazy about'
      ]
    },

    surprise: {
      primary: [
        'surprised', 'shocked', 'astonished', 'amazed', 'stunned', 'bewildered',
        'astounded', 'flabbergasted', 'dumbfounded', 'speechless', 'awestruck',
        'thunderstruck', 'startled', 'jolted', 'taken aback'
      ],
      secondary: [
        'unexpected', 'sudden', 'abrupt', 'unforeseen', 'unpredictable',
        'out of nowhere', 'out of blue', 'random', 'spontaneous',
        'wow', 'whoa', 'oh my', 'incredible', 'unbelievable', 'remarkable'
      ],
      contextual: [
        'never', 'thought', 'imagine', 'believe', 'expect', 'anticipate',
        'realize', 'discover', 'find out', 'learn', 'reveal', 'uncover',
        'twist', 'turn', 'plot', 'surprise', 'shock', 'bombshell'
      ],
      phrases: [
        'never expected', 'cant believe', 'what a surprise', 'out of nowhere',
        'didnt see coming', 'caught off guard', 'blown away',
        'never thought', 'who would have thought'
      ]
    },

    disgust: {
      primary: [
        'disgusted', 'revolted', 'repulsed', 'sickened', 'nauseated', 'appalled',
        'horrified', 'repelled', 'turned off', 'grossed out', 'disturbed'
      ],
      secondary: [
        'sick', 'gross', 'nasty', 'vile', 'foul', 'awful', 'terrible',
        'horrible', 'dreadful', 'hideous', 'repugnant', 'offensive'
      ],
      contextual: [
        'vomit', 'puke', 'gag', 'retch', 'stomach', 'nauseous', 'queasy',
        'bile', 'taste', 'smell', 'stench', 'odor', 'filthy', 'dirty'
      ],
      phrases: [
        'makes me sick', 'want to vomit', 'cant stomach', 'absolutely disgusting',
        'turns my stomach', 'makes me gag', 'feel nauseous'
      ]
    }
  };

  // Mental health specific patterns
  private mentalHealthPatterns = {
    depression: [
      'depressed', 'depression', 'suicidal', 'suicide', 'kill myself', 'end it all',
      'worthless', 'useless', 'failure', 'burden', 'hate myself', 'self harm',
      'cut myself', 'want to die', 'better off dead', 'no hope', 'hopeless',
      'empty inside', 'numb', 'void', 'darkness', 'black hole', 'abyss'
    ],
    anxiety: [
      'anxiety', 'panic', 'overwhelmed', 'stressed', 'pressure', 'tension',
      'racing thoughts', 'cant breathe', 'heart pounding', 'sweating',
      'shaking', 'trembling', 'dizzy', 'lightheaded', 'chest tight'
    ],
    trauma: [
      'trauma', 'ptsd', 'flashback', 'nightmare', 'triggered', 'abuse',
      'assault', 'violence', 'hurt', 'damaged', 'broken', 'violated'
    ]
  };

  static getInstance(): EmotionAnalyzer {
    if (!EmotionAnalyzer.instance) {
      EmotionAnalyzer.instance = new EmotionAnalyzer();
    }
    return EmotionAnalyzer.instance;
  }

  private preprocessText(text: string): string {
    return text
      .toLowerCase()
      .replace(/[^\w\s.,!?;:'"()-]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private calculateEmotionScore(text: string, emotion: string): number {
    const emotionData = this.emotionDatabase[emotion as keyof typeof this.emotionDatabase];
    if (!emotionData) return 0;

    let score = 0;
    const preprocessedText = this.preprocessText(text);

    // Check for exact phrase matches (highest weight)
    emotionData.phrases?.forEach(phrase => {
      if (preprocessedText.includes(phrase)) {
        score += 10; // Very high weight for exact phrases
      }
    });

    // Primary keywords (high weight)
    emotionData.primary.forEach(keyword => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      const matches = (preprocessedText.match(regex) || []).length;
      score += matches * 5;
    });

    // Secondary keywords (medium weight)
    emotionData.secondary.forEach(keyword => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      const matches = (preprocessedText.match(regex) || []).length;
      score += matches * 3;
    });

    // Contextual keywords (lower weight but important)
    emotionData.contextual.forEach(keyword => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      const matches = (preprocessedText.match(regex) || []).length;
      score += matches * 2;
    });

    // Apply intensity modifiers
    const intensifiers = ['very', 'extremely', 'incredibly', 'absolutely', 'completely', 'totally', 'really', 'so', 'quite', 'super', 'ultra', 'mega'];
    const diminishers = ['slightly', 'somewhat', 'a bit', 'kind of', 'sort of', 'maybe', 'perhaps', 'little', 'barely'];

    intensifiers.forEach(intensifier => {
      if (preprocessedText.includes(intensifier)) {
        score *= 1.5;
      }
    });

    diminishers.forEach(diminisher => {
      if (preprocessedText.includes(diminisher)) {
        score *= 0.6;
      }
    });

    // Check for negation and handle appropriately
    const negationWords = ['not', 'never', 'no', 'dont', 'wont', 'cant', 'isnt', 'wasnt', 'arent', 'werent', 'havent', 'hasnt', 'didnt', 'doesnt'];
    const hasNegation = negationWords.some(neg => preprocessedText.includes(neg));

    if (hasNegation) {
      if (emotion === 'joy' || emotion === 'love') {
        score *= 0.2; // Heavily reduce positive emotions with negation
      } else if (emotion === 'sadness' || emotion === 'anger' || emotion === 'fear') {
        score *= 1.3; // Boost negative emotions with negation
      }
    }

    // Mental health pattern boosting
    Object.entries(this.mentalHealthPatterns).forEach(([category, patterns]) => {
      patterns.forEach(pattern => {
        if (preprocessedText.includes(pattern)) {
          if (category === 'depression' && emotion === 'sadness') {
            score *= 2.0;
          } else if (category === 'anxiety' && (emotion === 'anxiety' || emotion === 'fear')) {
            score *= 2.0;
          }
        }
      });
    });

    // Personal pronoun boosting (first person indicates personal experience)
    const firstPersonPronouns = ['i ', 'me ', 'my ', 'myself ', 'im ', 'ive '];
    const hasFirstPerson = firstPersonPronouns.some(pronoun => 
      preprocessedText.includes(pronoun) || preprocessedText.startsWith(pronoun.trim())
    );

    if (hasFirstPerson) {
      score *= 1.4;
    }

    // Punctuation analysis
    const exclamationCount = (text.match(/!/g) || []).length;
    const questionCount = (text.match(/\?/g) || []).length;
    
    if (exclamationCount > 0) {
      score *= (1 + exclamationCount * 0.3);
    }

    if (questionCount > 0 && (emotion === 'anxiety' || emotion === 'fear')) {
      score *= 1.2;
    }

    return Math.max(0, score);
  }

  async analyzeEmotion(text: string): Promise<EmotionResult> {
    if (!text || text.trim().length === 0) {
      return {
        emotion: 'neutral',
        confidence: 0.5,
        allScores: { neutral: 0.5 },
        sentiment: 'neutral',
        timestamp: new Date()
      };
    }

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const emotions = ['sadness', 'anxiety', 'anger', 'joy', 'fear', 'love', 'surprise', 'disgust'];
    const emotionScores: EmotionScore[] = [];

    // Calculate scores for each emotion
    emotions.forEach(emotion => {
      const score = this.calculateEmotionScore(text, emotion);
      emotionScores.push({ label: emotion, score });
    });

    // Add neutral as baseline
    emotionScores.push({ label: 'neutral', score: 1.0 });

    // Apply softmax normalization
    const maxScore = Math.max(...emotionScores.map(e => e.score));
    const expScores = emotionScores.map(e => ({
      label: e.label,
      score: Math.exp(e.score - maxScore)
    }));

    const sumExp = expScores.reduce((sum, e) => sum + e.score, 0);
    const normalizedScores = expScores.map(e => ({
      label: e.label,
      score: e.score / sumExp
    }));

    // Sort by confidence
    normalizedScores.sort((a, b) => b.score - a.score);

    const topEmotion = normalizedScores[0];
    const allScores = normalizedScores.reduce((acc, item) => {
      acc[item.label] = item.score;
      return acc;
    }, {} as { [key: string]: number });

    // Determine sentiment
    const sentiment = this.determineSentiment(topEmotion.label, topEmotion.score);

    return {
      emotion: topEmotion.label,
      confidence: topEmotion.score,
      allScores,
      sentiment,
      timestamp: new Date()
    };
  }

  private determineSentiment(emotion: string, confidence: number): string {
    if (confidence < 0.3) return 'neutral';
    
    const positiveEmotions = ['joy', 'love', 'surprise'];
    const negativeEmotions = ['sadness', 'anxiety', 'anger', 'fear', 'disgust'];
    
    if (positiveEmotions.includes(emotion)) return 'positive';
    if (negativeEmotions.includes(emotion)) return 'negative';
    
    return 'neutral';
  }

  getEmotionBreakdown(allScores: { [key: string]: number }): EmotionScore[] {
    return Object.entries(allScores)
      .map(([label, score]) => ({ label, score }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
  }

  // Test with challenging mental health cases
  async testEmotionDetection(): Promise<void> {
    const testCases = [
      "I cry myself to sleep some nights.",
      "It feels like nobody would care if I disappeared.",
      "I'm having panic attacks and can't breathe properly.",
      "I feel worthless and like a complete failure.",
      "I want to hurt myself because the pain is too much.",
      "I'm so excited about my new job opportunity!",
      "I love spending time with my family.",
      "This makes me absolutely furious and angry.",
      "I'm terrified of what might happen tomorrow.",
      "What a wonderful surprise this is!"
    ];

    console.log("🧪 Testing Enhanced Emotion Detection:");
    
    for (const text of testCases) {
      const result = await this.analyzeEmotion(text);
      console.log(`\nText: "${text}"`);
      console.log(`Detected: ${result.emotion} (${(result.confidence * 100).toFixed(1)}%)`);
      console.log(`Sentiment: ${result.sentiment}`);
      
      const breakdown = this.getEmotionBreakdown(result.allScores);
      console.log("Top emotions:");
      breakdown.slice(0, 3).forEach(item => {
        console.log(`  ${item.label}: ${(item.score * 100).toFixed(1)}%`);
      });
    }
  }
}

export const emotionAnalyzer = EmotionAnalyzer.getInstance();