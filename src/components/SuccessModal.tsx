interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  points: number;
  message: string;
}

function SuccessModal({ isOpen, onClose, points, message }: SuccessModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <svg
                className="w-10 h-10 text-green-600"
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
            </div>
          </div>

          <h2 className="text-2xl font-bold text-purple-600 mb-2">
            Level Up! 🎉
          </h2>
          <div className="text-4xl font-bold text-purple-600 mb-4">
            +{points} Points
          </div>

          <div className="flex justify-center gap-2 mb-4">
            <span className="text-2xl">⭐</span>
            <span className="text-2xl">💎</span>
            <span className="text-2xl">❤️</span>
          </div>

          <p className="text-gray-600 mb-6">{message}</p>

          <button
            onClick={onClose}
            className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
          >
            Awesome!
          </button>
        </div>
      </div>
    </div>
  );
}

export default SuccessModal;
