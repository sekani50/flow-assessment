import { useState, useEffect } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import type { Profile } from "../types/database";
import Sidebar from "../components/Sidebar";
import LoadingSpinner from "../components/LoadingSpinner";
import EarnPointsSection from "../components/EarnPointsSection";
import RedeemRewardsSection from "../components/RedeemRewardsSection";

function RewardsHub() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"earn" | "redeem">("earn");

  useEffect(() => {
    fetchUserData();

    //? Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      fetchUserData();
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      setError(null);

      const {
        data: { user: currentUser },
      } = await supabase.auth.getUser();

      if (!currentUser) {
        setError("User not authenticated");
        return;
      }

      setUser(currentUser);

      //? Fetch user profile with points
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", currentUser.id)
        .single();

      if (profileError) throw profileError;

      // If profile doesn't exist, create one
      if (!profileData) {
        const { data: newProfile, error: createError } = await supabase
          .from("profiles")
          .insert({
            id: currentUser.id,
            email: currentUser.email || null,
            points: 0,
          } as never)
          .select()
          .single();

        if (createError) throw createError;
        setProfile(newProfile);
      } else {
        setProfile(profileData);
      }
    } catch (err) {
      console.error("Error fetching user data:", err);
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handlePointsUpdate = async () => {
    if (!user) return;

    // Refetch profile to get updated points
    const { data: updatedProfile, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (!error && updatedProfile) {
      setProfile(updatedProfile);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  if (!profile || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-600">No profile found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar user={user} />
      <div className="flex-1 ml-64 p-8">
        <div className="container mx-auto">
          <div className="sticky top-0 z-10 w-full bg-gray-50 mb-8">
            <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">
              Rewards Hub
            </h1>
            <p className="text-gray-600">
              Earn points, unlock rewards, and celebrate your progress!
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setActiveTab("earn")}
              className={`px-6 py-3 rounded-t-lg  hover:bg-purple-50 font-semibold transition-colors ${
                activeTab === "earn"
                  ? "border-b-2 border-purple-600 bg-purple-50 text-purple-600"
                  : " text-gray-700 "
              }`}
            >
              Earn Points
            </button>
            <button
              onClick={() => setActiveTab("redeem")}
              className={`px-6 py-3 rounded-t-lg hover:bg-purple-50  font-semibold transition-colors ${
                activeTab === "redeem"
                  ? "border-b-2 border-purple-600  bg-purple-50 text-purple-600"
                  : " text-gray-700 "
              }`}
            >
              Redeem Rewards
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === "earn" ? (
            <EarnPointsSection
              userId={user.id}
              points={profile.points || 0}
              onPointsUpdate={handlePointsUpdate}
            />
          ) : (
            <RedeemRewardsSection />
          )}
        </div>
      </div>
    </div>
  );
}

export default RewardsHub;
