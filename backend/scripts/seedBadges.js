import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Badge from '../src/features/badges/models/BadgeModel.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('MongoDB connected for seeding badges');
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  }
};

const initialBadges = [
  // Milestone Badges
  {
    name: 'First Step',
    description: 'Solved your first problem',
    icon: '🚀',
    color: 'blue',
    category: 'milestone',
    criteria: {
      type: 'first_accepted',
      value: 1
    },
    points: 10,
    rarity: 'common'
  },
  {
    name: 'Problem Solver',
    description: 'Solved 10 problems',
    icon: '💡',
    color: 'blue',
    category: 'achievement',
    criteria: {
      type: 'solved_count',
      value: 10
    },
    points: 25,
    rarity: 'uncommon'
  },
  {
    name: 'Code Master',
    description: 'Solved 50 problems',
    icon: '🧠',
    color: 'purple',
    category: 'achievement',
    criteria: {
      type: 'solved_count',
      value: 50
    },
    points: 50,
    rarity: 'rare'
  },
  {
    name: 'Legend',
    description: 'Solved 100 problems',
    icon: '👑',
    color: 'gold',
    category: 'achievement',
    criteria: {
      type: 'solved_count',
      value: 100
    },
    points: 100,
    rarity: 'epic'
  },
  {
    name: 'Supreme Master',
    description: 'Solved 250 problems',
    icon: '⚡',
    color: 'gold',
    category: 'achievement',
    criteria: {
      type: 'solved_count',
      value: 250
    },
    points: 200,
    rarity: 'legendary'
  },

  // Difficulty Badges
  {
    name: 'Easy Peasy',
    description: 'Solved 10 Easy problems',
    icon: '🟢',
    color: 'green',
    category: 'difficulty',
    criteria: {
      type: 'solved_easy',
      value: 10
    },
    points: 15,
    rarity: 'uncommon'
  },
  {
    name: 'Easy Expert',
    description: 'Solved 25 Easy problems',
    icon: '🏆',
    color: 'green',
    category: 'difficulty',
    criteria: {
      type: 'solved_easy',
      value: 25
    },
    points: 30,
    rarity: 'rare'
  },
  {
    name: 'Medium Challenge',
    description: 'Solved 10 Medium problems',
    icon: '🟡',
    color: 'orange',
    category: 'difficulty',
    criteria: {
      type: 'solved_medium',
      value: 10
    },
    points: 30,
    rarity: 'uncommon'
  },
  {
    name: 'Medium Master',
    description: 'Solved 25 Medium problems',
    icon: '⭐',
    color: 'orange',
    category: 'difficulty',
    criteria: {
      type: 'solved_medium',
      value: 25
    },
    points: 60,
    rarity: 'rare'
  },
  {
    name: 'Hard Mode',
    description: 'Solved 5 Hard problems',
    icon: '🔴',
    color: 'red',
    category: 'difficulty',
    criteria: {
      type: 'solved_hard',
      value: 5
    },
    points: 50,
    rarity: 'rare'
  },
  {
    name: 'Hard Core',
    description: 'Solved 15 Hard problems',
    icon: '💎',
    color: 'red',
    category: 'difficulty',
    criteria: {
      type: 'solved_hard',
      value: 15
    },
    points: 100,
    rarity: 'epic'
  },

  // Streak Badges
  {
    name: 'On Fire',
    description: 'Achieved a 3-day streak',
    icon: '🔥',
    color: 'orange',
    category: 'streak',
    criteria: {
      type: 'streak',
      value: 3
    },
    points: 20,
    rarity: 'uncommon'
  },
  {
    name: 'Week Warrior',
    description: 'Achieved a 7-day streak',
    icon: '⚔️',
    color: 'orange',
    category: 'streak',
    criteria: {
      type: 'streak',
      value: 7
    },
    points: 50,
    rarity: 'rare'
  },
  {
    name: 'Month Machine',
    description: 'Achieved a 30-day streak',
    icon: '🎯',
    color: 'gold',
    category: 'streak',
    criteria: {
      type: 'streak',
      value: 30
    },
    points: 150,
    rarity: 'epic'
  },
  {
    name: 'Century Club',
    description: 'Achieved a 100-day streak',
    icon: '🌟',
    color: 'gold',
    category: 'streak',
    criteria: {
      type: 'streak',
      value: 100
    },
    points: 300,
    rarity: 'legendary'
  },

  // Rank Badges
  {
    name: 'Rising Star',
    description: 'Earned 100 rank points',
    icon: '⭐',
    color: 'blue',
    category: 'achievement',
    criteria: {
      type: 'rank_points',
      value: 100
    },
    points: 25,
    rarity: 'uncommon'
  },
  {
    name: 'Top Performer',
    description: 'Earned 500 rank points',
    icon: '🥇',
    color: 'gold',
    category: 'achievement',
    criteria: {
      type: 'rank_points',
      value: 500
    },
    points: 75,
    rarity: 'rare'
  },
  {
    name: 'Rank Champion',
    description: 'Earned 1000 rank points',
    icon: '👑',
    color: 'gold',
    category: 'achievement',
    criteria: {
      type: 'rank_points',
      value: 1000
    },
    points: 150,
    rarity: 'epic'
  },

  // Accuracy Badges
  {
    name: 'Accuracy Enthusiast',
    description: 'Achieved 90% accuracy',
    icon: '🎯',
    color: 'green',
    category: 'special',
    criteria: {
      type: 'accuracy',
      value: 90
    },
    points: 40,
    rarity: 'uncommon'
  },
  {
    name: 'Perfect Shot',
    description: 'Achieved 100% accuracy on first 10 submissions',
    icon: '💯',
    color: 'gold',
    category: 'special',
    criteria: {
      type: 'perfect_accuracy',
      value: 10
    },
    points: 100,
    rarity: 'epic'
  }
];

const seedBadges = async () => {
  try {
    await connectDB();

    // Clear existing badges
    await Badge.deleteMany({});
    console.log('Cleared existing badges');

    // Insert new badges
    const insertedBadges = await Badge.insertMany(initialBadges);
    console.log(`✅ Successfully seeded ${insertedBadges.length} badges`);

    // Log badges by category
    const categories = [...new Set(initialBadges.map(b => b.category))];
    for (const category of categories) {
      const count = initialBadges.filter(b => b.category === category).length;
      console.log(`   - ${category}: ${count} badges`);
    }

  } catch (error) {
    console.error('Error seeding badges:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Database disconnected');
  }
};

seedBadges();
