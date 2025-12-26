import { useState } from "react";
import {
  useDailyClaimStatus,
  useDailyStreak,
  useClaimDailyReward,
} from "../hooks/useDailyClaims";

interface DailyStreakProps {
  userId: string;
  onPointsUpdate: () => Promise<void>;
  onSuccess?: (points: number, message: string) => void;
}

interface DayInfo {
  letter: string;
  isToday: boolean;
  isClaimed: boolean;
}

function DailyStreak({ userId, onPointsUpdate, onSuccess }: DailyStreakProps) {
  const [error, setError] = useState<string | null>(null);

  const { data: claimedToday = false } = useDailyClaimStatus(userId);
  const { data: streakDays = 0 } = useDailyStreak(userId);
  const claimDailyMutation = useClaimDailyReward();

  const handleClaimDaily = async () => {
    setError(null);

    claimDailyMutation.mutate(
      { userId },
      {
        onSuccess: () => {
          onPointsUpdate();
          if (onSuccess) {
            onSuccess(5, "You've claimed your daily points! Come back tomorrow for more!");
          }
        },
        onError: (err) => {
          setError(err instanceof Error ? err.message : "An error occurred");
        },
      }
    );
  };

  const getDaysOfWeek = (): DayInfo[] => {
    const days = ["M", "T", "W", "T", "F", "S", "S"];
    const today = new Date().getDay();
    // Convert Sunday (0) to 6 for our array
    const todayIndex = today === 0 ? 6 : today - 1;

    return days.map((day, index) => ({
      letter: day,
      isToday: index === todayIndex,
      isClaimed: index === todayIndex && claimedToday,
    }));
  };

  const days = getDaysOfWeek();

  return (
    <div className="bg-white hover:shadow-md hover:-translate-y-2 transition-all duration-300  rounded-lg border border-gray-200">
      <div className="flex p-3 bg-blue-50 items-center gap-2 mb-4">
        <svg
          className="w-6 h-6 text-purple-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <h3 className="text-lg font-semibold text-gray-900">Daily Streak</h3>
      </div>
      <div className="w-full p-3">
        <div className="text-4xl font-bold text-purple-600 mb-4">
          {streakDays} day{streakDays !== 1 ? "s" : ""}
        </div>
        <div className="flex gap-2 mb-4 justify-center">
          {days.map((day, index) => (
            <div
              key={index}
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm ${
                day.isToday
                  ? day.isClaimed
                    ? "bg-purple-600 text-white"
                    : "bg-purple-200 text-purple-900 border-2 border-purple-600"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {day.letter}
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-600 mb-4 text-center">
          Check in daily to earn +5 points
        </p>
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-sm mb-4">
            {error}
          </div>
        )}
        <button
          onClick={handleClaimDaily}
          disabled={claimedToday || claimDailyMutation.isPending}
          className={`w-full py-3 px-4 rounded-3xl font-semibold transition-colors ${
            claimedToday
              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
              : "bg-purple-600 text-white hover:bg-purple-700"
          } ${claimDailyMutation.isPending ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {claimDailyMutation.isPending ? (
            "Processing..."
          ) : claimedToday ? (
            <>
              <svg
                className="w-5 h-5 inline-block mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              Claimed Today
            </>
          ) : (
            "Claim Daily Reward (+5 pts)"
          )}
        </button>
      </div>
    </div>
  );
}

export default DailyStreak;
