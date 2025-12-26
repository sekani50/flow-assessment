import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../lib/supabase";
import type { Profile } from "../types/database";

export function useDailyClaimStatus(userId: string) {
  return useQuery({
    queryKey: ["dailyClaim", userId, "today"],
    queryFn: async () => {
      const today = new Date().toISOString().split("T")[0];

      const { data, error: fetchError } = await supabase
        .from("daily_claims")
        .select("*")
        .eq("user_id", userId)
        .eq("claim_date", today)
        .single();

      if (fetchError && fetchError.code !== "PGRST116") {
        throw fetchError;
      }

      return !!data;
    },
    staleTime: 1000 * 60, // 1 minute
  });
}

export function useDailyStreak(userId: string) {
  return useQuery({
    queryKey: ["dailyStreak", userId],
    queryFn: async () => {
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

        return streak;
      }

      return 0;
    },
    staleTime: 1000 * 60, // 1 minute
  });
}

export function useClaimDailyReward() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId }: { userId: string }) => {
      const today = new Date().toISOString().split("T")[0];

      // Check if already claimed today
      const { data: existingClaim } = await supabase
        .from("daily_claims")
        .select("*")
        .eq("user_id", userId)
        .eq("claim_date", today)
        .single();

      if (existingClaim) {
        throw new Error("You have already claimed your daily reward today!");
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

      return { success: true };
    },
    onSuccess: (_, variables) => {
      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: ["dailyClaim", variables.userId] });
      queryClient.invalidateQueries({ queryKey: ["dailyStreak", variables.userId] });
      queryClient.invalidateQueries({ queryKey: ["profile", variables.userId] });
    },
  });
}

