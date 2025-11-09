"use client";

export default function FooterRecommendations() {
  return (
    <div className="w-full text-center bg-gray-50 dark:bg-[#0d0d0d] py-10 border-t border-gray-200 dark:border-gray-700">
      {/* Personalized recommendations */}
      <h2 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
        See personalized recommendations
      </h2>

      {/* Sign-in button */}
      <a
        href="/sign-in"
        className="inline-block bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-8 py-2 rounded-md transition"
      >
        Sign in
      </a>

      {/* New customer link */}
      <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
        New customer?{" "}
        <a href="/sign-up" className="text-sky-600 hover:underline font-medium">
          Start here.
        </a>
      </p>

      {/* Slim centered divider */}
      <div className="mt-4 mx-auto h-px w-[90%] max-w-[700px] bg-linear-to-r from-transparent via-gray-300 to-transparent dark:via-gray-700" />

      {/* Compact Back to top strip */}
      <div className="mt-2 bg-[#001f3f] dark:bg-[#012955] py-2 w-full">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-white hover:text-sky-300 font-medium text-sm transition"
        >
          ↑ Back to top
        </button>
      </div>
    </div>
  );
}
