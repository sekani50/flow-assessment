import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import type { Profile } from "../types/database";
import SuccessModal from "./SuccessModal";

interface DailyStreakProps {
  userId: string;
  onPointsUpdate: () => Promise<void>;
}

interface DayInfo {
  letter: string;
  isToday: boolean;
  isClaimed: boolean;
}

function DailyStreak({ userId, onPointsUpdate }: DailyStreakProps) {
  const [claimedToday, setClaimedToday] = useState(false);
  const [loading, setLoading] = useState(false);
  const [streakDays, setStreakDays] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    checkDailyClaim();
    fetchStreak();
  }, [userId]);

  const checkDailyClaim = async () => {
    try {
      const today = new Date().toISOString().split("T")[0];

      const { data, error: fetchError } = await supabase
        .from("daily_claims")
        .select("*")
        .eq("user_id", userId)
        .eq("claim_date", today)
        .single();

      if (fetchError && fetchError.code !== "PGRST116") {
        // PGRST116 means no rows returned, which is fine
        throw fetchError;
      }

      setClaimedToday(!!data);
    } catch (err) {
      console.error("Error checking daily claim:", err);
    }
  };

  const fetchStreak = async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from("daily_claims")
        .select("claim_date")
        .eq("user_id", userId)
        .order("claim_date", { ascending: false });

      if (fetchError) throw fetchError;

      // Calculate consecutive days
      if (data && data.length > 0) {
        let streak = 0;
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        for (let i = 0; i < data.length; i++) {
          const claim = data[i] as { claim_date: string };
          const claimDate = new Date(claim.claim_date + "T00:00:00");
          const expectedDate = new Date(today);
          expectedDate.setDate(today.getDate() - i);

          if (
            claimDate.getTime() === expectedDate.getTime() ||
            (i === 0 && claimDate.getTime() === today.getTime())
          ) {
            streak++;
          } else {
            break;
          }
        }

        setStreakDays(streak);
      }
    } catch (err) {
      console.error("Error fetching streak:", err);
    }
  };

  const handleClaimDaily = async () => {
    try {
      setLoading(true);
      setError(null);

      const today = new Date().toISOString().split("T")[0];

      // Check if already claimed today
      const { data: existingClaim } = await supabase
        .from("daily_claims")
        .select("*")
        .eq("user_id", userId)
        .eq("claim_date", today)
        .single();

      if (existingClaim) {
        setError("You have already claimed your daily reward today!");
        return;
      }

      // Insert daily claim
      const { error: claimError } = await supabase.from("daily_claims").insert({
        user_id: userId,
        claim_date: today,
        points_earned: 5,
      } as never);

      if (claimError) throw claimError;

      // Add transaction
      const { error: transactionError } = await supabase
        .from("point_transactions")
        .insert({
          user_id: userId,
          points: 5,
          transaction_type: "daily_reward",
          description: "Daily check-in reward",
        } as never);

      if (transactionError) throw transactionError;

      // Update profile points
      const { error: updateError } = await supabase.rpc("increment_points", {
        user_id_param: userId,
        points_to_add: 5,
      } as never);

      // If RPC doesn't exist, use update instead
      if (updateError) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("points")
          .eq("id", userId)
          .single();

        if (profile) {
          const profileData = profile as Profile;
          await supabase
            .from("profiles")
            .update({ points: (profileData.points || 0) + 5 } as never)
            .eq("id", userId);
        }
      }

      setClaimedToday(true);
      await fetchStreak();
      onPointsUpdate();
      setShowSuccessModal(true);
    } catch (err) {
      console.error("Error claiming daily reward:", err);
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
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
          disabled={claimedToday || loading}
          className={`w-full py-3 px-4 rounded-3xl font-semibold transition-colors ${
            claimedToday
              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
              : "bg-purple-600 text-white hover:bg-purple-700"
          } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {loading ? (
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

      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        points={5}
        message="You've claimed your daily points! Come back tomorrow for more!"
      />
    </div>
  );
}

export default DailyStreak;
