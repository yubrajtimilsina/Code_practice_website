import mongoose from 'mongoose';

const BadgeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  icon: {
    type: String,
    required: true,
    default: '🏆'
  },
  color: {
    type: String,
    enum: ['gold', 'silver', 'bronze', 'blue', 'green', 'purple', 'red', 'orange'],
    default: 'gold'
  },
  category: {
    type: String,
    enum: ['achievement', 'milestone', 'streak', 'difficulty', 'special'],
    required: true
  },
  criteria: {
    type: {
      type: String,
      enum: [
        'solved_count', // Total problems solved
        'solved_easy', // Easy problems solved
        'solved_medium', // Medium problems solved
        'solved_hard', // Hard problems solved
        'streak', // Current streak days
        'rank_points', // Total rank points
        'accuracy', // Submission accuracy percentage
        'daily_challenge', // Daily challenge completions
        'language_master', // Proficiency in specific language
        'first_accepted', // First accepted submission
        'speed_demon', // Fast submission
        'perfect_accuracy', // 100% accuracy on problem
        'time_based' // Special time-based achievement
      ],
      required: true
    },
    value: {
      type: Number, // Threshold value to unlock badge
      required: true
    },
    metadata: {
      type: Object,
      default: {}
    }
  },
  points: {
    type: Number,
    default: 10, // Points awarded when badge is earned
    min: 0
  },
  rarity: {
    type: String,
    enum: ['common', 'uncommon', 'rare', 'epic', 'legendary'],
    default: 'common'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for faster queries
BadgeSchema.index({ category: 1, isActive: 1 });
BadgeSchema.index({ 'criteria.type': 1 });

export default mongoose.model('Badge', BadgeSchema);
