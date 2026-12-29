import Badge from '../models/BadgeModel.js';
import User from '../../auth/models/UserModels.js';

export class BadgeService {
 
  static async checkAndAwardBadges(userId, userStats = null) {
    try {
      const user = await User.findById(userId);
      if (!user) throw new Error('User not found');

      // Get fresh user stats if not provided
      if (!userStats) {
        userStats = {
          solvedCount: user.solvedProblemsCount || 0,
          easyCount: user.easyProblemsSolved || 0,
          mediumCount: user.mediumProblemsSolved || 0,
          hardCount: user.hardProblemsSolved || 0,
          rankPoints: user.rankPoints || 0,
          streak: user.currentStreak || 0,
          accuracy: user.totalSubmissionsCount > 0 
            ? (user.acceptedSubmissionsCount / user.totalSubmissionsCount) * 100 
            : 0,
          totalSubmissions: user.totalSubmissionsCount || 0,
          acceptedSubmissions: user.acceptedSubmissionsCount || 0
        };
      }

      const allBadges = await Badge.find({ isActive: true });
      const newBadges = [];

      for (const badge of allBadges) {
        const hasEarned = user.badges?.some(b => b.badgeId.toString() === badge._id.toString());
        
        if (!hasEarned && this.isBadgeUnlocked(badge, userStats)) {
          newBadges.push({
            badgeId: badge._id,
            earnedAt: new Date(),
            progress: 100
          });
          console.log(` Badge Awarded: "${badge.name}" to user ${user.email}`);
        }
      }

      // Award new badges
      if (newBadges.length > 0) {
        user.badges = [...(user.badges || []), ...newBadges];
        user.totalBadgesEarned = (user.totalBadgesEarned || 0) + newBadges.length;
        
        // Add badge points
        const pointsEarned = newBadges.reduce((sum, b) => {
          const badge = allBadges.find(badge => badge._id.toString() === b.badgeId.toString());
          return sum + (badge?.points || 10);
        }, 0);
        
        user.badgePoints = (user.badgePoints || 0) + pointsEarned;
        await user.save();
        
        console.log(` Total badges earned by ${user.email}: ${user.totalBadgesEarned}, Points: ${user.badgePoints}`);
      }

      return {
        newBadges: newBadges.length,
        totalBadges: user.badges?.length || 0,
        badges: newBadges
      };
    } catch (error) {
      console.error(' Error checking badges:', error);
      return { newBadges: 0, totalBadges: 0, badges: [] };
    }
  }

  static isBadgeUnlocked(badge, userStats) {
    const { criteria } = badge;
    
    switch (criteria.type) {
      case 'solved_count':
        return userStats.solvedCount >= criteria.value;
      
      case 'solved_easy':
        return userStats.easyCount >= criteria.value;
      
      case 'solved_medium':
        return userStats.mediumCount >= criteria.value;
      
      case 'solved_hard':
        return userStats.hardCount >= criteria.value;
      
      case 'streak':
        return userStats.streak >= criteria.value;
      
      case 'rank_points':
        return userStats.rankPoints >= criteria.value;
      
      case 'accuracy':
        return userStats.accuracy >= criteria.value;
      
      case 'daily_challenge':
        return (userStats.dailyChallengesCompleted || 0) >= criteria.value;
      
      case 'first_accepted':
        return userStats.acceptedSubmissions >= 1;
      
      case 'perfect_accuracy':
        return userStats.accuracy === 100 && userStats.totalSubmissions >= criteria.value;
      
      default:
        return false;
    }
  }

  static async getUserBadgesWithProgress(userId) {
    const user = await User.findById(userId)
      .populate('badges.badgeId');
    
    if (!user) throw new Error('User not found');

    const userStats = {
      solvedCount: user.solvedProblemsCount || 0,
      easyCount: user.easyProblemsSolved || 0,
      mediumCount: user.mediumProblemsSolved || 0,
      hardCount: user.hardProblemsSolved || 0,
      rankPoints: user.rankPoints || 0,
      streak: user.currentStreak || 0,
      accuracy: user.totalSubmissionsCount > 0 
        ? (user.acceptedSubmissionsCount / user.totalSubmissionsCount) * 100 
        : 0,
      totalSubmissions: user.totalSubmissionsCount || 0,
      acceptedSubmissions: user.acceptedSubmissionsCount || 0
    };

    const allBadges = await Badge.find({ isActive: true });
    
    const badgesWithProgress = allBadges.map(badge => {
      const earned = user.badges?.find(b => b.badgeId && b.badgeId._id && b.badgeId._id.toString() === badge._id.toString());
      const progress = this.calculateBadgeProgress(badge, userStats);

      return {
        _id: badge._id,
        name: badge.name,
        description: badge.description,
        icon: badge.icon,
        color: badge.color,
        category: badge.category,
        rarity: badge.rarity,
        points: badge.points,
        earned: !!earned,
        earnedAt: earned?.earnedAt,
        progress: {
          current: Math.floor(progress),
          required: badge.criteria.value,
          percentage: Math.min((progress / badge.criteria.value) * 100, 100)
        }
      };
    });

    const result = {
      earned: badgesWithProgress.filter(b => b.earned),
      available: badgesWithProgress.filter(b => !b.earned),
      total: user.totalBadgesEarned || 0,
      totalPoints: user.badgePoints || 0
    };
    
    console.log(` Badge Data for ${user.email}:`, {
      earned: result.earned.length,
      available: result.available.length,
      totalBadgesEarned: result.total,
      totalBadgePoints: result.totalPoints
    });
    
    return result;
  }

  
  static calculateBadgeProgress(badge, userStats) {
    const { criteria } = badge;

    switch (criteria.type) {
      case 'solved_count':
        return userStats.solvedCount;
      case 'solved_easy':
        return userStats.easyCount;
      case 'solved_medium':
        return userStats.mediumCount;
      case 'solved_hard':
        return userStats.hardCount;
      case 'streak':
        return userStats.streak;
      case 'rank_points':
        return userStats.rankPoints;
      case 'accuracy':
        return userStats.accuracy;
      case 'first_accepted':
        return userStats.acceptedSubmissions >= 1 ? 1 : 0;
      case 'perfect_accuracy':
        return userStats.accuracy === 100 && userStats.totalSubmissions >= criteria.value 
          ? criteria.value 
          : userStats.totalSubmissions;
      default:
        return 0;
    }
  }
}

export default BadgeService;
