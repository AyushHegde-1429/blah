import { useAuth } from '../contexts/AuthContext';
import { leaderboardData } from '../data/mockData';
import { Trophy, Medal, Crown, TrendingUp } from 'lucide-react';

export default function Leaderboard() {
  const { user } = useAuth();

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Medal className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="text-lg font-bold text-gray-500">{rank}</span>;
    }
  };

  const getRankBackground = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-300';
      case 2:
        return 'bg-gradient-to-r from-gray-50 to-gray-100 border-gray-300';
      case 3:
        return 'bg-gradient-to-r from-amber-50 to-amber-100 border-amber-300';
      default:
        return 'bg-white border-gray-200';
    }
  };

  const userRank = leaderboardData.find(entry => entry.userId === user?.id);
  const currentUserEntry = userRank || {
    userId: user?.id || '',
    username: user?.username || '',
    totalPoints: user?.totalPoints || 0,
    level: user?.level || 1,
    rank: 15,
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Leaderboard</h1>
        <p className="text-gray-600">
          See how you rank against other cybersecurity learners
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 border-2 border-blue-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-800">Your Rank</h3>
            </div>
            <div className="text-center py-4">
              <div className="text-5xl font-bold text-blue-600 mb-2">
                #{currentUserEntry.rank}
              </div>
              <p className="text-sm text-gray-600">out of {leaderboardData.length} users</p>
            </div>
            <div className="pt-4 border-t border-gray-200 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Your Points</span>
                <span className="font-semibold text-gray-800">{currentUserEntry.totalPoints}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Your Level</span>
                <span className="font-semibold text-gray-800">{currentUserEntry.level}</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-sm p-6 mt-6 text-white">
            <h3 className="font-bold mb-3">Climb the Ranks!</h3>
            <p className="text-sm text-blue-50 mb-4">
              Complete more modules and earn achievements to improve your position
            </p>
            <div className="bg-white/20 rounded-lg p-3 text-sm">
              <div className="flex items-center justify-between">
                <span>Points to next rank</span>
                <span className="font-bold">
                  {leaderboardData[currentUserEntry.rank - 2]?.totalPoints - currentUserEntry.totalPoints || 'N/A'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-6">
              <div className="flex items-center gap-3 text-white">
                <Trophy className="w-8 h-8" />
                <h2 className="text-2xl font-bold">Top Performers</h2>
              </div>
            </div>

            <div className="divide-y divide-gray-200">
              {leaderboardData.map((entry) => (
                <div
                  key={entry.userId}
                  className={`p-4 border-2 ${getRankBackground(entry.rank)} transition-all hover:shadow-md`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 flex items-center justify-center flex-shrink-0">
                      {getRankIcon(entry.rank)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-gray-800 truncate">
                          {entry.username}
                        </h3>
                        {entry.userId === user?.id && (
                          <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-medium">
                            You
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">Level {entry.level}</p>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <div className="font-bold text-xl text-gray-800">
                        {entry.totalPoints.toLocaleString()}
                      </div>
                      <p className="text-xs text-gray-600">points</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-yellow-400">
              <div className="flex items-center gap-3">
                <Crown className="w-10 h-10 text-yellow-500" />
                <div>
                  <p className="text-sm text-gray-600">Top Score</p>
                  <p className="text-lg font-bold text-gray-800">
                    {leaderboardData[0]?.totalPoints.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-blue-400">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-10 h-10 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-600">Average Points</p>
                  <p className="text-lg font-bold text-gray-800">
                    {Math.round(leaderboardData.reduce((sum, e) => sum + e.totalPoints, 0) / leaderboardData.length).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-green-400">
              <div className="flex items-center gap-3">
                <Trophy className="w-10 h-10 text-green-500" />
                <div>
                  <p className="text-sm text-gray-600">Active Users</p>
                  <p className="text-lg font-bold text-gray-800">
                    {leaderboardData.length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
