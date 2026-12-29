import { useEffect, useState } from 'react';
import { getUserBadgesApi, getBadgeLeaderboard } from '../api/badgeApi';
import { BadgesSection } from '../components/BadgeComponents';
import { Trophy, Loader } from 'lucide-react';
import Pagination from '../../../components/Pagination';

export default function BadgesPage() {
  const [badges, setBadges] = useState(null);
  const [leaderboard, setLeaderboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [leaderboardPage, setLeaderboardPage] = useState(1);
  const [activeTab, setActiveTab] = useState('my-badges'); // my-badges, leaderboard

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (activeTab === 'leaderboard') {
      fetchLeaderboard();
    }
  }, [leaderboardPage, activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const badgesData = await getUserBadgesApi();
      console.log('🏆 Full API Response:', badgesData);
      console.log('🏆 Badge Data Received:', {
        earned: badgesData.data?.earned?.length || 0,
        available: badgesData.data?.available?.length || 0,
        total: badgesData.data?.total || 0,
        totalPoints: badgesData.data?.totalPoints || 0
      });
      console.log('🏆 Data being set to state:', badgesData.data);
      setBadges(badgesData.data);
    } catch (error) {
      console.error('Error loading badges:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLeaderboard = async () => {
    try {
      const data = await getBadgeLeaderboard(10, leaderboardPage);
      setLeaderboard(data);
    } catch (error) {
      console.error('Error loading leaderboard:', error);
    }
  };

  if (loading && !badges) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto p-4">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Trophy className="w-8 h-8 text-yellow-500" />
          <h1 className="text-4xl font-bold text-gray-900">Badges & Achievements</h1>
        </div>
        <p className="text-gray-600 text-lg">
          Earn badges by reaching milestones and completing challenges
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b-2 border-gray-200">
        <button
          onClick={() => setActiveTab('my-badges')}
          className={`px-6 py-3 font-semibold transition-colors ${
            activeTab === 'my-badges'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          My Badges
        </button>
        <button
          onClick={() => setActiveTab('leaderboard')}
          className={`px-6 py-3 font-semibold transition-colors ${
            activeTab === 'leaderboard'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Badge Leaderboard
        </button>
      </div>

      {/* My Badges Tab */}
      {activeTab === 'my-badges' && badges ? (
        <>
          {console.log('Rendering BadgesSection with:', { badges, earnedLength: badges.earned?.length, availableLength: badges.available?.length })}
          <BadgesSection
            badges={badges}
            earned={badges.earned || []}
            available={badges.available || []}
          />
        </>
      ) : activeTab === 'my-badges' ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Loading badges...</p>
        </div>
      ) : null}

      {/* Leaderboard Tab */}
      {activeTab === 'leaderboard' && leaderboard && (
        <div>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200 bg-gray-50">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Rank</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">User</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Badges Earned</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Badge Points</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.data.map((user, idx) => (
                  <tr key={user.userId} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold">
                        {user.rank}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-gray-900">{user.name}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-700 font-semibold">
                        🏆 {user.badgesEarned}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 font-semibold">
                        ⭐ {user.badgePoints}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={leaderboardPage}
            totalPages={leaderboard.pagination.pages}
            onPageChange={setLeaderboardPage}
          />
        </div>
      )}
    </div>
  );
}
