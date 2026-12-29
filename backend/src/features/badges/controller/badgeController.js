import { BadgeService } from '../services/BadgeService.js';
import Badge from '../models/BadgeModel.js';
import User from '../../auth/models/UserModels.js';

export const getUserBadges = async (req, res) => {
  try {
    const userId = req.user._id;
    const badgesData = await BadgeService.getUserBadgesWithProgress(userId);
    
    console.log(` API Response for ${req.user.email}:`, {
      success: true,
      dataStructure: {
        earned: badgesData.earned?.length || 0,
        available: badgesData.available?.length || 0,
        total: badgesData.total,
        totalPoints: badgesData.totalPoints
      }
    });
    
    res.json({
      success: true,
      data: badgesData
    });
  } catch (error) {
    console.error(' Error in getUserBadges:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const getAllBadges = async (req, res) => {
  try {
    const badges = await Badge.find({ isActive: true })
      .sort({ category: 1, rarity: 1 });
    
    res.json({
      success: true,
      data: badges,
      total: badges.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const getBadgesByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const badges = await Badge.find({ 
      isActive: true, 
      category 
    }).sort({ rarity: -1 });
    
    res.json({
      success: true,
      category,
      data: badges,
      total: badges.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const getBadgeLeaderboard = async (req, res) => {
  try {
    const { limit = 10, page = 1 } = req.query;
    const skip = (page - 1) * limit;

    const users = await User.find(
      { role: 'learner', isActive: true },
      {
        name: 1,
        email: 1,
        totalBadgesEarned: 1,
        badgePoints: 1,
        badges: 1
      }
    )
      .sort({ totalBadgesEarned: -1, badgePoints: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .populate('badges.badgeId');

    const total = await User.countDocuments({
      role: 'learner',
      isActive: true
    });

    res.json({
      success: true,
      data: users.map((u, idx) => ({
        rank: skip + idx + 1,
        userId: u._id,
        name: u.name,
        email: u.email,
        badgesEarned: u.totalBadgesEarned || 0,
        badgePoints: u.badgePoints || 0,
        badges: u.badges || []
      })),
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const awardBadgeManually = async (req, res) => {
  try {
    // Admin only - award badge to user
    if (req.user.role !== 'admin' && req.user.role !== 'super-admin') {
      return res.status(403).json({
        success: false,
        error: 'Only admins can manually award badges'
      });
    }

    const { userId, badgeId } = req.body;
    
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    const badge = await Badge.findById(badgeId);
    if (!badge) {
      return res.status(404).json({
        success: false,
        error: 'Badge not found'
      });
    }

    const alreadyEarned = user.badges?.some(b => b.badgeId.toString() === badgeId);
    if (alreadyEarned) {
      return res.status(400).json({
        success: false,
        error: 'User already has this badge'
      });
    }

    user.badges = [...(user.badges || []), {
      badgeId: badge._id,
      earnedAt: new Date(),
      progress: 100
    }];
    user.totalBadgesEarned = (user.totalBadgesEarned || 0) + 1;
    user.badgePoints = (user.badgePoints || 0) + (badge.points || 10);

    await user.save();

    res.json({
      success: true,
      message: `Badge awarded to ${user.name}`,
      data: user.badges
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Admin endpoint to create new badges
export const createBadge = async (req, res) => {
  try {
    if (req.user.role !== 'admin' && req.user.role !== 'super-admin') {
      return res.status(403).json({
        success: false,
        error: 'Only admins can create badges'
      });
    }

    const { name, description, icon, color, category, criteria, points, rarity } = req.body;

    const badge = new Badge({
      name,
      description,
      icon,
      color,
      category,
      criteria,
      points,
      rarity
    });  
    

    await badge.save();

    res.status(201).json({
      success: true,
      message: 'Badge created successfully',
      data: badge
    });
  } catch (error) {
    res.status(500).json({  
      success: false,
      error: error.message
    });
  }
};
