export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-blue-600">
          AI Travel Planner ✈️
        </h1>

        <p className="mt-4 text-gray-600 text-lg">
          Generate smart itineraries, budgets, and hotel suggestions using AI.
        </p>

        <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg">
          Get Started
        </button>
      </div>
    </main>
  );
}