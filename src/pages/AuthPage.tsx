import { useState, FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "../lib/supabase";
import flowvaLogo from "../assets/flowva_logo.png";
import { signInSchema, signUpSchema } from "../lib/validation";
import { useAwardReferralPoints } from "../hooks/useReferrals";

function AuthPage() {
  const [searchParams] = useSearchParams();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<{
    email?: string;
    password?: string;
    fullName?: string;
  }>({});
  const awardReferralMutation = useAwardReferralPoints();

  // Get referral code from URL
  const referralCode = searchParams.get("ref");

  const handleAuth = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    setValidationErrors({});

    try {
      // Validate form data
      if (isSignUp) {
        const validationResult = signUpSchema.safeParse({
          fullName,
          email,
          password,
        });

        if (!validationResult.success) {
          const errors: {
            email?: string;
            password?: string;
            fullName?: string;
          } = {};
          validationResult.error.issues.forEach((issue) => {
            if (issue.path[0]) {
              errors[issue.path[0] as keyof typeof errors] = issue.message;
            }
          });
          setValidationErrors(errors);
          setLoading(false);
          return;
        }
      } else {
        const validationResult = signInSchema.safeParse({
          email,
          password,
        });

        if (!validationResult.success) {
          const errors: { email?: string; password?: string } = {};
          validationResult.error.issues.forEach((issue) => {
            if (issue.path[0]) {
              errors[issue.path[0] as keyof typeof errors] = issue.message;
            }
          });
          setValidationErrors(errors);
          setLoading(false);
          return;
        }
      }

      if (isSignUp) {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
            },
          },
        });

        if (signUpError) throw signUpError;

        if (data.user) {
          //? Update profile with full name
          await supabase
            .from("profiles")
            .update({ full_name: fullName } as never)
            .eq("id", data.user.id);

          //? Award referral points if referral code exists
          if (referralCode && referralCode !== data.user.id) {
            try {
              await awardReferralMutation.mutateAsync({
                referrerId: referralCode,
                referredUserId: data.user.id,
              });
            } catch (referralError) {
              // Log error but don't block signup
              console.error("Error awarding referral points:", referralError);
              // You can optionally show a message here if needed
            }
          }

          setMessage(
            "Account created! Please check your email to verify your account."
          );
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (signInError) throw signInError;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <img src={flowvaLogo} alt="Flowva Logo" className="h-16 w-auto" />
          </div>

          <p className="text-gray-600">Welcome to Rewards Hub</p>
        </div>

        <div className="flex gap-4 mb-6">
          <button
            type="button"
            onClick={() => {
              setIsSignUp(false);
              setError(null);
              setMessage(null);
            }}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
              !isSignUp
                ? "bg-purple-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setIsSignUp(true);
              setError(null);
              setMessage(null);
            }}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
              isSignUp
                ? "bg-purple-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          {isSignUp && (
            <div>
              <label
                htmlFor="fullName"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (validationErrors.fullName) {
                    setValidationErrors((prev) => ({
                      ...prev,
                      fullName: undefined,
                    }));
                  }
                }}
                required={isSignUp}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                  validationErrors.fullName
                    ? "border-red-300"
                    : "border-gray-300"
                }`}
                placeholder="Enter your full name"
              />
              {validationErrors.fullName && (
                <p className="mt-1 text-sm text-red-600">
                  {validationErrors.fullName}
                </p>
              )}
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (validationErrors.email) {
                  setValidationErrors((prev) => ({
                    ...prev,
                    email: undefined,
                  }));
                }
              }}
              required
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                validationErrors.email ? "border-red-300" : "border-gray-300"
              }`}
              placeholder="Enter your email"
            />
            {validationErrors.email && (
              <p className="mt-1 text-sm text-red-600">
                {validationErrors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (validationErrors.password) {
                  setValidationErrors((prev) => ({
                    ...prev,
                    password: undefined,
                  }));
                }
              }}
              required
              minLength={6}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                validationErrors.password ? "border-red-300" : "border-gray-300"
              }`}
              placeholder="Enter your password"
            />
            {validationErrors.password && (
              <p className="mt-1 text-sm text-red-600">
                {validationErrors.password}
              </p>
            )}
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {message && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
              {message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Processing..." : isSignUp ? "Sign Up" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AuthPage;
