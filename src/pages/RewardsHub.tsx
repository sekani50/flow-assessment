import { useState, useEffect } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import { useProfile, useUpdateProfile } from "../hooks/useProfile";
import Sidebar from "../components/Sidebar";
import LoadingSpinner from "../components/LoadingSpinner";
import EarnPointsSection from "../components/EarnPointsSection";
import RedeemRewardsSection from "../components/RedeemRewardsSection";

function RewardsHub() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"earn" | "redeem">("earn");

  const { data: profile, isLoading: profileLoading, error: profileError } = useProfile(user?.id);
  const updateProfileMutation = useUpdateProfile();

  useEffect(() => {
    fetchUser();

    //? Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      fetchUser();
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchUser = async () => {
    try {
      setLoading(true);

      const {
        data: { user: currentUser },
      } = await supabase.auth.getUser();

      if (!currentUser) {
        setLoading(false);
        return;
      }

      setUser(currentUser);
    } catch (err) {
      console.error("Error fetching user:", err);
    } finally {
      setLoading(false);
    }
  };

  const handlePointsUpdate = async () => {
    if (!user) return;
    updateProfileMutation.mutate({ userId: user.id });
  };

  if (loading || profileLoading) {
    return <LoadingSpinner />;
  }

  if (profileError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg">
          {profileError instanceof Error ? profileError.message : "An error occurred"}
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
