import { useState } from "react";

interface Reward {
  id: string;
  title: string;
  description: string;
  points: number;
  status: "locked" | "unlocked" | "coming_soon";
  icon: string;
}

const rewards: Reward[] = [
  {
    id: "1",
    title: "$5 Bank Transfer",
    description: "The $5 equivalent will be transferred to your bank account.",
    points: 5000,
    status: "locked",
    icon: "bank",
  },
  {
    id: "2",
    title: "$5 PayPal International",
    description:
      "Receive a $5 PayPal balance transfer directly to your PayPal account email.",
    points: 5000,
    status: "locked",
    icon: "paypal",
  },
  {
    id: "3",
    title: "$5 Virtual Visa Card",
    description:
      "Use your $5 prepaid card to shop anywhere Visa is accepted online.",
    points: 5000,
    status: "locked",
    icon: "visa",
  },
  {
    id: "4",
    title: "$5 Apple Gift Card",
    description:
      "Redeem this $5 Apple Gift Card for apps, games, music, movies, and more on the App Store and iTunes.",
    points: 5000,
    status: "locked",
    icon: "apple",
  },
  {
    id: "5",
    title: "$5 Google Play Card",
    description:
      "Use this $5 Google Play Gift Card to purchase apps, games, movies, books, and more on the Google Play Store.",
    points: 5000,
    status: "locked",
    icon: "google",
  },
  {
    id: "6",
    title: "$5 Amazon Gift Card",
    description:
      "Get a $5 digital gift card to spend on your favorite tools or platforms.",
    points: 5000,
    status: "locked",
    icon: "amazon",
  },
  {
    id: "7",
    title: "$10 Amazon Gift Card",
    description:
      "Get a $10 digital gift card to spend on your favorite tools or platforms.",
    points: 10000,
    status: "locked",
    icon: "amazon",
  },
  {
    id: "8",
    title: "Free Udemy Course",
    description: "Coming Soon!",
    points: 0,
    status: "coming_soon",
    icon: "udemy",
  },
];

function RedeemRewardsSection() {
  const [activeFilter, setActiveFilter] = useState<
    "all" | "unlocked" | "locked" | "coming_soon"
  >("all");

  const filteredRewards =
    activeFilter === "all"
      ? rewards
      : rewards.filter((reward) => reward.status === activeFilter);

  const getRewardCount = (
    status: "all" | "unlocked" | "locked" | "coming_soon"
  ) => {
    if (status === "all") return rewards.length;
    return rewards.filter((reward) => reward.status === status).length;
  };

  const getIcon = (iconType: string) => {
    switch (iconType) {
      case "bank":
        return (
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
            />
          </svg>
        );
      case "paypal":
        return (
          <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white font-bold text-xs">
            PP
          </div>
        );
      case "visa":
        return (
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">
            VISA
          </div>
        );
      case "apple":
        return (
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.17 2.08-1.65 3.98-3.74 4.25z" />
          </svg>
        );
      case "google":
        return (
          <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center text-white font-bold text-xs">
            G
          </div>
        );
      case "amazon":
        return (
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.27 14.72L22 13.45a.419.419 0 0 0-.3-.14h-1.6a.419.419 0 0 0-.3.14l-1.27 1.27a.419.419 0 0 1-.3.14H16.4a.419.419 0 0 1-.3-.14l-1.27-1.27a.419.419 0 0 0-.3-.14h-1.6a.419.419 0 0 0-.3.14l-1.27 1.27a.419.419 0 0 1-.3.14H9.4a.419.419 0 0 1-.3-.14L7.83 13.31a.419.419 0 0 0-.3-.14H5.93a.419.419 0 0 0-.3.14L4.36 14.72a.419.419 0 0 1-.3.14H2.46a.419.419 0 0 1-.3-.14L.89 13.45a.419.419 0 0 0-.3-.14H.59a.419.419 0 0 0-.3.14L.02 14.72a.419.419 0 0 1-.3.14v.28c0 .11.05.22.14.3l1.27 1.27c.08.08.19.14.3.14h.28c.11 0 .22-.05.3-.14l1.27-1.27c.08-.08.19-.14.3-.14h1.6c.11 0 .22.05.3.14l1.27 1.27c.08.08.19.14.3.14h1.6c.11 0 .22-.05.3-.14l1.27-1.27c.08-.08.19-.14.3-.14h1.6c.11 0 .22.05.3.14l1.27 1.27c.08.08.19.14.3.14h1.6c.11 0 .22-.05.3-.14l1.27-1.27c.08-.08.19-.14.3-.14h1.6c.11 0 .22.05.3.14l1.27 1.27c.08.08.19.14.3.14h1.6c.11 0 .22-.05.3-.14l1.27-1.27c.08-.08.19-.14.3-.14h.28c.11 0 .22.05.3.14l1.27 1.27c.08.08.19.14.3.14v-.28a.419.419 0 0 1-.3-.14z" />
          </svg>
        );
      case "udemy":
        return (
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
        );
      default:
        return (
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
            />
          </svg>
        );
    }
  };

  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-8 bg-purple-600"></div>
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
            Redeem Your Points
          </h2>
        </div>

        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setActiveFilter("all")}
            className={`px-4 py-2 rounded-t-lg hover:bg-purple-50 font-semibold transition-colors ${
              activeFilter === "all"
                ? "border-b-2 border-purple-600 bg-purple-50 text-purple-600"
                : "text-gray-700"
            }`}
          >
            All Rewards
            <span
              className={`ml-2 rounded-full px-2 py-0.5 text-xs ${
                activeFilter === "all"
                  ? "bg-purple-500 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {getRewardCount("all")}
            </span>
          </button>
          <button
            onClick={() => setActiveFilter("unlocked")}
            className={`px-4 py-2 rounded-t-lg hover:bg-purple-50 font-semibold transition-colors ${
              activeFilter === "unlocked"
                ? "border-b-2 border-purple-600 bg-purple-50 text-purple-600"
                : "text-gray-700"
            }`}
          >
            Unlocked
            <span
              className={`ml-2 rounded-full px-2 py-0.5 text-xs ${
                activeFilter === "unlocked"
                  ? "bg-purple-500 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {getRewardCount("unlocked")}
            </span>
          </button>
          <button
            onClick={() => setActiveFilter("locked")}
            className={`px-4 py-2 rounded-t-lg hover:bg-purple-50 font-semibold transition-colors ${
              activeFilter === "locked"
                ? "border-b-2 border-purple-600 bg-purple-50 text-purple-600"
                : "text-gray-700"
            }`}
          >
            Locked
            <span
              className={`ml-2 rounded-full px-2 py-0.5 text-xs ${
                activeFilter === "locked"
                  ? "bg-purple-500 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {getRewardCount("locked")}
            </span>
          </button>
          <button
            onClick={() => setActiveFilter("coming_soon")}
            className={`px-4 py-2 rounded-t-lg hover:bg-purple-50 font-semibold transition-colors ${
              activeFilter === "coming_soon"
                ? "border-b-2 border-purple-600 bg-purple-50 text-purple-600"
                : "text-gray-700"
            }`}
          >
            Coming Soon
            <span
              className={`ml-2 rounded-full px-2 py-0.5 text-xs ${
                activeFilter === "coming_soon"
                  ? "bg-purple-500 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {getRewardCount("coming_soon")}
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRewards.map((reward) => (
          <div
            key={reward.id}
            className="bg-white  hover:-translate-y-2  duration-300  rounded-lg p-6 flex flex-col items-center justify-center border border-gray-200 hover:shadow-lg transition-shadow"
          >
            <div className="flex justify-center mb-4">
              <div className="text-purple-600">{getIcon(reward.icon)}</div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {reward.title}
            </h3>
            <p className="text-sm text-gray-600 text-center mb-4 min-h-[3rem]">
              {reward.description}
            </p>
            <div className="flex items-center gap-1 mb-4">
              <svg
                className="w-5 h-5 text-yellow-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span className="text-sm font-medium text-gray-700">
                {reward.points} pts
              </span>
            </div>
            <button
              disabled={reward.status !== "unlocked"}
              className={`w-full py-2 px-4 rounded-lg font-semibold transition-colors ${
                reward.status === "coming_soon"
                  ? "bg-gray-300 text-gray-50 cursor-not-allowed"
                  : reward.status === "locked"
                  ? "bg-gray-300 text-gray-50 cursor-not-allowed"
                  : "bg-purple-600 text-white hover:bg-purple-700"
              }`}
            >
              {reward.status === "coming_soon"
                ? "Coming Soon"
                : reward.status === "locked"
                ? "Locked"
                : "Redeem"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RedeemRewardsSection;
