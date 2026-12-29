import React from 'react';
import { Star, Lock, Zap } from 'lucide-react';

export const BadgeCard = ({ badge, earned = false, progress = null }) => {
  const rarityColors = {
    common: 'from-gray-400 to-gray-600',
    uncommon: 'from-green-400 to-green-600',
    rare: 'from-blue-400 to-blue-600',
    epic: 'from-purple-400 to-purple-600',
    legendary: 'from-yellow-400 to-yellow-600'
  };

  const rarityBorders = {
    common: 'border-gray-400',
    uncommon: 'border-green-400',
    rare: 'border-blue-400',
    epic: 'border-purple-400',
    legendary: 'border-yellow-400'
  };

  const colorMap = {
    gold: 'text-yellow-500',
    silver: 'text-gray-400',
    bronze: 'text-orange-600',
    blue: 'text-blue-500',
    green: 'text-green-500',
    purple: 'text-purple-500',
    red: 'text-red-500',
    orange: 'text-orange-500'
  };

  return (
    <div className={`relative w-32 h-48 rounded-lg border-2 ${
      earned ? rarityBorders[badge.rarity] : 'border-gray-300'
    } bg-white overflow-hidden transition-all duration-300 hover:shadow-lg`}>
      {/* Earned Badge Highlight */}
      {earned && (
        <div className={`absolute inset-0 bg-gradient-to-br ${rarityColors[badge.rarity]} opacity-10`} />
      )}

      <div className="p-4 h-full flex flex-col items-center justify-between">
        {/* Icon */}
        <div className={`text-5xl ${!earned ? 'opacity-50 grayscale' : colorMap[badge.color]}`}>
          {badge.icon}
        </div>

        {/* Name */}
        <h3 className={`text-center font-bold text-xs px-1 leading-tight ${
          earned ? 'text-gray-900' : 'text-gray-600'
        }`}>
          {badge.name}
        </h3>

        {/* Status */}
        <div className="text-center">
          {earned ? (
            <div className="flex items-center gap-1 justify-center">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              <span className="text-xs font-semibold text-yellow-600">Earned</span>
            </div>
          ) : (
            <div>
              {progress ? (
                <div className="w-24">
                  <div className="text-xs font-semibold text-gray-600 mb-1">
                    {Math.floor(progress.percentage)}%
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 transition-all duration-300"
                      style={{ width: `${progress.percentage}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {progress.current}/{progress.required}
                  </div>
                </div>
              ) : (
                <Lock className="w-4 h-4 text-gray-400 mx-auto" />
              )}
            </div>
          )}
        </div>

        {/* Rarity */}
        <span className={`text-xs font-semibold capitalize px-2 py-1 rounded-full ${
          earned 
            ? `text-${badge.rarity === 'legendary' ? 'yellow' : badge.rarity === 'epic' ? 'purple' : 'gray'}-600`
            : 'text-gray-400'
        }`}>
          {badge.rarity}
        </span>
      </div>
    </div>
  );
};

export const BadgeDetailModal = ({ badge, isOpen, onClose, earned = false }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <div className="text-center">
          <div className="text-6xl mb-4">{badge.icon}</div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{badge.name}</h2>
          
          <p className="text-gray-600 mb-4">{badge.description}</p>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="text-sm text-gray-600">Category</div>
              <div className="font-semibold text-gray-900 capitalize">{badge.category}</div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="text-sm text-gray-600">Rarity</div>
              <div className="font-semibold text-gray-900 capitalize">{badge.rarity}</div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="text-sm text-gray-600">Points</div>
              <div className="font-semibold text-gray-900">{badge.points}</div>
            </div>
          </div>

          {earned && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-6">
              <p className="text-green-800 font-semibold">✓ Badge Earned!</p>
            </div>
          )}

          <button
            onClick={onClose}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export const BadgesSection = ({ badges, earned = [], available = [] }) => {
  const [selectedBadge, setSelectedBadge] = React.useState(null);
  const [filter, setFilter] = React.useState('all'); // all, earned, available

  // Debug: Log what we're receiving
  React.useEffect(() => {
    console.log('🎖️ BadgesSection Data:', {
      badgesObject: badges,
      earnedCount: earned.length,
      availableCount: available.length,
      totalPoints: badges?.totalPoints,
      badgesTotal: badges?.total
    });
  }, [badges, earned, available]);

  const displayBadges = filter === 'earned' ? earned : filter === 'available' ? available : [...earned, ...available];

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Badges & Achievements</h2>
        <p className="text-gray-600">
          Earn {badges.total || 0} badges to unlock special achievements and recognition
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
          <div className="text-sm text-blue-600 font-semibold">Badges Earned</div>
          <div className="text-3xl font-bold text-blue-900">{earned.length}</div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
          <div className="text-sm text-green-600 font-semibold">Badge Points</div>
          <div className="text-3xl font-bold text-green-900">{badges.totalPoints || 0}</div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
          <div className="text-sm text-purple-600 font-semibold">Available</div>
          <div className="text-3xl font-bold text-purple-900">{available.length}</div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6">
        {[
          { label: 'All', value: 'all' },
          { label: `Earned (${earned.length})`, value: 'earned' },
          { label: `Available (${available.length})`, value: 'available' }
        ].map(tab => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              filter === tab.value
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {displayBadges.map(badge => (
          <div
            key={badge._id}
            onClick={() => setSelectedBadge(badge)}
            className="cursor-pointer"
          >
            <BadgeCard 
              badge={badge} 
              earned={earned.some(b => b._id === badge._id)}
              progress={badge.progress}
            />
          </div>
        ))}
      </div>

      {displayBadges.length === 0 && (
        <div className="text-center py-12">
          <Zap className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-600">
            {filter === 'earned' 
              ? 'No badges earned yet. Keep solving problems!'
              : 'No available badges. All earned!'}
          </p>
        </div>
      )}

      {/* Modal */}
      {selectedBadge && (
        <BadgeDetailModal
          badge={selectedBadge}
          isOpen={!!selectedBadge}
          onClose={() => setSelectedBadge(null)}
          earned={earned.some(b => b._id === selectedBadge._id)}
        />
      )}
    </div>
  );
};
