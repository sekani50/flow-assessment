import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../lib/supabase";
import type { Profile, Referral } from "../types/database";

export function useReferralStats(userId: string) {
  return useQuery({
    queryKey: ["referralStats", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("referrals")
        .select("*")
        .eq("referrer_id", userId)
        .eq("status", "completed");

      if (error) throw error;

      const referrals = (data || []) as Referral[];
      const totalReferrals = referrals.length;
      const totalPointsEarned = referrals.reduce(
        (sum, ref) => sum + (ref.points_awarded || 0),
        0
      );

      return {
        totalReferrals,
        totalPointsEarned,
        referrals,
      };
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useAwardReferralPoints() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      referrerId,
      referredUserId,
    }: {
      referrerId: string;
      referredUserId: string;
    }) => {
      // Check if referral already exists
      const { data: existingReferral } = await supabase
        .from("referrals")
        .select("*")
        .eq("referred_id", referredUserId)
        .single();

      if (existingReferral) {
        throw new Error("User has already been referred");
      }

      // Check if user is trying to refer themselves
      if (referrerId === referredUserId) {
        throw new Error("Cannot refer yourself");
      }

      // Verify referrer exists
      const { data: referrerProfile, error: referrerError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", referrerId)
        .single();

      if (referrerError || !referrerProfile) {
        throw new Error("Referrer not found");
      }

      const pointsToAward = 25;

      // Create referral record
      const { data: referral, error: referralError } = await supabase
        .from("referrals")
        .insert({
          referrer_id: referrerId,
          referred_id: referredUserId,
          points_awarded: pointsToAward,
          status: "completed",
        } as never)
        .select()
        .single();

      if (referralError) throw referralError;

      // Add transaction for referrer
      const { error: transactionError } = await supabase
        .from("point_transactions")
        .insert({
          user_id: referrerId,
          points: pointsToAward,
          transaction_type: "referral",
          description: `Referral bonus for new user signup`,
        } as never);

      if (transactionError) throw transactionError;

      // Update referrer's profile points
      const referrerData = referrerProfile as Profile;
      const { error: updateError } = await supabase
        .from("profiles")
        .update({ points: (referrerData.points || 0) + pointsToAward } as never)
        .eq("id", referrerId);

      if (updateError) throw updateError;

      return referral as Referral;
    },
    onSuccess: (_, variables) => {
      // Invalidate related queries
      queryClient.invalidateQueries({
        queryKey: ["referralStats", variables.referrerId],
      });
      queryClient.invalidateQueries({
        queryKey: ["profile", variables.referrerId],
      });
    },
  });
}

