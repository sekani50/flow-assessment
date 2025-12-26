import { useState, ChangeEvent } from 'react'
import { useReclaimClaimStatus, useSubmitReclaimClaim } from '../hooks/useReclaimClaim'
import { reclaimClaimSchema } from '../lib/validation'

interface TopToolSpotlightProps {
  userId: string
  onPointsUpdate: () => Promise<void>
}

function TopToolSpotlight({ userId, onPointsUpdate }: TopToolSpotlightProps) {
  const [showModal, setShowModal] = useState(false)
  const [email, setEmail] = useState('')
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null)
  const [validationErrors, setValidationErrors] = useState<{
    email?: string
    screenshotFile?: string
  }>({})

  const { data: hasClaimed = false } = useReclaimClaimStatus(userId)
  const submitClaimMutation = useSubmitReclaimClaim()

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setScreenshotFile(file)
      if (validationErrors.screenshotFile) {
        setValidationErrors((prev) => ({ ...prev, screenshotFile: undefined }))
      }
    }
  }

  const handleSubmitClaim = async () => {
    setValidationErrors({})

    if (!screenshotFile) {
      setValidationErrors({
        screenshotFile: 'Screenshot is required',
      })
      return
    }

    // Validate form data with zod
    const validationResult = reclaimClaimSchema.safeParse({
      email,
      screenshotFile,
    })

    if (!validationResult.success) {
      const errors: { email?: string; screenshotFile?: string } = {}
      validationResult.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          errors[issue.path[0] as keyof typeof errors] = issue.message
        }
      })
      setValidationErrors(errors)
      return
    }

    submitClaimMutation.mutate(
      { userId, email, screenshotFile },
      {
        onSuccess: () => {
          setShowModal(false)
          setEmail('')
          setScreenshotFile(null)
          onPointsUpdate()
        },
      }
    )
  }

  return (
    <>
      <div className="bg-white hover:shadow-md hover:-translate-y-2 transition-all duration-300  rounded-lg overflow-hidden border border-gray-200 shadow-sm">
        {/* Top Section - Gradient Background */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-400 p-6 relative">
          {/* Featured Badge */}
          <div className="absolute top-3 left-3">
            <span className="bg-purple-400 text-white text-xs font-semibold px-2.5 py-1 rounded-md">
              Featured
            </span>
          </div>

      
          <div className="absolute top-3 right-3 w-12 h-12 bg-blue-900 rounded-full flex items-center justify-center">
            <div className="grid grid-cols-2 gap-0.5 w-8 h-8">
              <div className="bg-pink-500 rounded-tl"></div>
              <div className="bg-black rounded-tr"></div>
              <div className="bg-white rounded-bl"></div>
              <div className="bg-yellow-400 rounded-br"></div>
            </div>
          </div>

          {/* Top Section Content */}
          <div className="relative z-10 pt-8">
            <h3 className="text-xl font-bold text-white mb-1">Top Tool Spotlight</h3>
            <h4 className="text-lg font-semibold text-white">Reclaim</h4>
          </div>
        </div>

        {/* Bottom Section - White Background */}
        <div className="p-6">
          <div className="flex items-start gap-4 mb-4">
            {/* Calendar Icon */}
            <div className="flex-shrink-0">
              <svg
                className="w-8 h-8 text-purple-600"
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
            </div>

            {/* Text Content */}
            <div className="flex-1">
              <h5 className="text-base font-bold text-gray-900 mb-2">
                Automate and Optimize Your Schedule
              </h5>
              <p className="text-sm text-gray-700 mb-4">
                Reclaim.ai is an AI-powered calendar assistant that automatically schedules your
                tasks, meetings, and breaks to boost productivity. Free to try — earn Flowva Points
                when you sign up!
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-2">
            <a
              href="https://reclaim.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-purple-600 text-white py-2.5 px-4 rounded-3xl font-semibold hover:bg-purple-700 transition-colors text-center text-sm flex items-center justify-center gap-2"
            >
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
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Sign up
            </a>
            <button
              onClick={() => setShowModal(true)}
              disabled={hasClaimed || submitClaimMutation.isPending}
              className={`flex-1 py-2.5 px-4 rounded-3xl font-semibold transition-colors text-sm flex items-center justify-center gap-2 ${
                hasClaimed
                  ? 'bg-purple-400 text-white cursor-not-allowed'
                  : 'bg-gradient-to-r from-pink-500 to-purple-600 text-white hover:from-pink-600 hover:to-purple-700'
              }`}
            >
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
                  d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                />
              </svg>
              {hasClaimed ? 'Claimed' : 'Claim 50 pts'}
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Claim Your 50 Points</h2>
              <button
                onClick={() => {
                  setShowModal(false)
                  setEmail('')
                  setScreenshotFile(null)
                  setValidationErrors({})
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="space-y-4 mb-6">
              <p className="text-gray-600 text-sm">
                1. Sign up for Reclaim (free, no payment needed), then fill the form below:
              </p>
              <p className="text-gray-600 text-sm">2. Enter your Reclaim sign-up email.</p>
              <p className="text-gray-600 text-sm">
                3. Upload a screenshot of your Reclaim profile showing your email.
              </p>
              <p className="text-gray-600 text-sm font-semibold">
                4. After verification, you'll get 50 Flowva Points! 🎉🥳
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email used on Reclaim
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (validationErrors.email) {
                      setValidationErrors((prev) => ({ ...prev, email: undefined }))
                    }
                  }}
                  placeholder="user@example.com"
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                    validationErrors.email ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
                {validationErrors.email && (
                  <p className="mt-1 text-sm text-red-600">{validationErrors.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Upload screenshot (mandatory)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                    validationErrors.screenshotFile
                      ? 'border-red-300'
                      : 'border-gray-300'
                  }`}
                />
                {validationErrors.screenshotFile && (
                  <p className="mt-1 text-sm text-red-600">
                    {validationErrors.screenshotFile}
                  </p>
                )}
              </div>

              {submitClaimMutation.isError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {submitClaimMutation.error instanceof Error
                    ? submitClaimMutation.error.message
                    : 'An error occurred'}
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => {
                    setShowModal(false)
                    setEmail('')
                    setScreenshotFile(null)
                    setValidationErrors({})
                  }}
                  className="flex-1 py-3 px-4 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitClaim}
                  disabled={submitClaimMutation.isPending || !email || !screenshotFile}
                  className="flex-1 py-3 px-4 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitClaimMutation.isPending ? 'Submitting...' : 'Submit Claim'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default TopToolSpotlight

