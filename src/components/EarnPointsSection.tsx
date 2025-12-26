import PointsBalance from "./PointsBalance";
import DailyStreak from "./DailyStreak";
import TopToolSpotlight from "./TopToolSpotlight";
import SuccessModal from "./SuccessModal";
import { useReferralStats } from "../hooks/useReferrals";
import { useMemo, useState } from "react";

interface EarnPointsSectionProps {
  userId: string;
  points: number;
  onPointsUpdate: () => Promise<void>;
}

function EarnPointsSection({
  userId,
  points,
  onPointsUpdate,
}: EarnPointsSectionProps) {
  const [copied, setCopied] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successModalData, setSuccessModalData] = useState<{
    points: number;
    message: string;
  } | null>(null);
  
  const { data: referralStats } = useReferralStats(userId);

  const referralLink = useMemo(() => {
    const origin = window.location.origin;
    return `${origin}/auth?ref=${userId}`;
  }, [userId]);

  const copyLink = async () => {
    await navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const share = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleDailyStreakSuccess = (points: number, message: string) => {
    setSuccessModalData({ points, message });
    setShowSuccessModal(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1 h-8 bg-purple-600"></div>
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
          Your Rewards Journey
        </h2>
      </div>

      {/* Your Rewards Journey */}
      <div className="bg-white rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <PointsBalance points={points} />
          <DailyStreak
            userId={userId}
            onPointsUpdate={onPointsUpdate}
            onSuccess={handleDailyStreakSuccess}
          />
          <TopToolSpotlight userId={userId} onPointsUpdate={onPointsUpdate} />
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className="w-1 h-8 bg-purple-600"></div>
        <h2 className="text-lg sm:text-xl font-semibold capitalize text-gray-900">
          Earn more points
        </h2>
      </div>
      {/* Earn More Points */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white hover:border border-purple-600 hover:-translate-y-2 transition-all duration-300 rounded-lg p-6">
          <div className="flex items-center gap-2 mb-3">
            <svg
              className="w-8 bg-purple-50 rounded-lg p-1 h-8 text-purple-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
              />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900">
              Refer and win 10,000 points!
            </h3>
          </div>
          <p className="text-gray-600 text-sm">
            Invite 3 friends by Nov 20 and earn a chance to be one of 5 winners
            of <span className="text-purple-600">10,000</span> points. Friends
            must complete onboarding to qualify.
          </p>
        </div>

        <div className="bg-white hover:border border-purple-600 hover:-translate-y-2 transition-all duration-300 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <svg
                className="w-8 h-8 bg-purple-50 rounded-lg p-1 text-purple-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.684 13.342C8.885 12.938 9 12.482 9 12c0-.482-.115-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                />
              </svg>
             <div>
             <h3 className="text-lg font-semibold text-gray-900">
                Share Your Stack
              </h3>
              <p className="text-zinc-500">Earn 25+ points</p>
             </div>
            </div>
            <span className="text-purple-600 font-semibold">Earn +25 pts</span>
          </div>
          <div className="flex gap-2">
            <p className="flex-1 px-4 py-2">Share your tool stack</p>
            <button className="bg-purple-50 text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center gap-2">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.684 13.342C8.885 12.938 9 12.482 9 12c0-.482-.115-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                />
              </svg>
              Share
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className="w-1 h-8 bg-purple-600"></div>
        <h2 className="text-lg sm:text-xl font-semibold capitalize text-gray-900">
          Refer & Earn
        </h2>
      </div>

      {/* Refer & Earn */}
      <div className="bg-white hover:shadow-md hover:-translate-y-2 transition-all duration-300 rounded-lg ">
        <div className="w-full p-3 mb-4 bg-blue-50">
          <div className="flex items-center gap-2">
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
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900">
              Share Your Link
            </h3>
          </div>
          <p className="text-gray-600 text-sm">
            Invite friends and earn 25 points when they join!
          </p>
        </div>
        <div className="w-full p-3">
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-1">
                {referralStats?.totalReferrals ?? 0}
              </div>
              <div className="text-sm text-gray-600">Referrals</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-1">
                {referralStats?.totalPointsEarned ?? 0}
              </div>
              <div className="text-sm text-gray-600">Points Earned</div>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your personal referral link:
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={referralLink}
                readOnly
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm"
              />

              <button
                onClick={copyLink}
                className="p-2 text-gray-600 hover:text-purple-600 transition-colors"
              >
                {copied ? (
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() =>
                share(
                  `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    referralLink
                  )}`
                )
              }
              className="p-2 text-gray-600 hover:text-purple-600 transition-colors"
            >
              <span className="text-2xl">f</span>
            </button>

            <button
              onClick={() =>
                share(
                  `https://twitter.com/intent/tweet?text=Join%20using%20my%20link&url=${encodeURIComponent(
                    referralLink
                  )}`
                )
              }
              className="p-2 text-gray-600 hover:text-purple-600 transition-colors"
            >
              <span className="text-xl font-bold">X</span>
            </button>

            <button
              onClick={() =>
                share(
                  `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    referralLink
                  )}`
                )
              }
              className="p-2 text-gray-600 hover:text-purple-600 transition-colors"
            >
              <span className="text-xl font-bold">in</span>
            </button>

            <button
              onClick={() =>
                share(
                  `https://wa.me/?text=${encodeURIComponent(
                    `Join using my referral link: ${referralLink}`
                  )}`
                )
              }
              className="p-2 text-gray-600 hover:text-purple-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />{" "}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {successModalData && (
        <SuccessModal
          isOpen={showSuccessModal}
          onClose={() => {
            setShowSuccessModal(false);
            setSuccessModalData(null);
          }}
          points={successModalData.points}
          message={successModalData.message}
        />
      )}
    </div>
  );
}

export default EarnPointsSection;
