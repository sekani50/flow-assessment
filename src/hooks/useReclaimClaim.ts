import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../lib/supabase";
import { uploadFile } from "../lib/cloudinary";
import type { ReclaimClaim, Profile } from "../types/database";

export function useReclaimClaimStatus(userId: string) {
  return useQuery({
    queryKey: ["reclaimClaim", userId],
    queryFn: async () => {
      const { data, error: fetchError } = await supabase
        .from("reclaim_claims")
        .select("*")
        .eq("user_id", userId)
        .in("status", ["pending", "approved"])
        .single();

      if (fetchError && fetchError.code !== "PGRST116") {
        throw fetchError;
      }

      const claimData = data as ReclaimClaim | null;
      return !!claimData && claimData.status === "approved";
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useSubmitReclaimClaim() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      userId,
      email,
      screenshotFile,
    }: {
      userId: string;
      email: string;
      screenshotFile: File;
    }) => {
      //? Upload screenshot to Cloudinary
      const screenshotUrl = await uploadFile(screenshotFile, "image");

      if (!screenshotUrl) {
        throw new Error("Failed to upload screenshot. Please try again.");
      }

      //? Create claim record
      const { error: claimError } = await supabase.from("reclaim_claims").insert({
        user_id: userId,
        email: email,
        screenshot_url: screenshotUrl,
        status: "approved",
      } as never);

      if (claimError) throw claimError;

      //? Add transaction
      const { error: transactionError } = await supabase
        .from("point_transactions")
        .insert({
          user_id: userId,
          points: 50,
          transaction_type: "reclaim_claim",
          description: "Reclaim.ai sign-up reward",
        } as never);

      if (transactionError) throw transactionError;

      //? Update profile points
      const { data: profile } = await supabase
        .from("profiles")
        .select("points")
        .eq("id", userId)
        .single();

      if (profile) {
        const profileData = profile as Profile;
        await supabase
          .from("profiles")
          .update({ points: (profileData.points || 0) + 50 } as never)
          .eq("id", userId);
      }

      return { success: true };
    },
    onSuccess: (_, variables) => {
      //? Invalidate related queries
      queryClient.invalidateQueries({ queryKey: ["reclaimClaim", variables.userId] });
      queryClient.invalidateQueries({ queryKey: ["profile", variables.userId] });
    },
  });
}

