"use client";

import { useState } from "react";

// Personality types with their coffee recommendations
const personalities = {
  trailblazer: {
    name: "The Trailblazer",
    emoji: "🏔️",
    tagline: "Bold adventures start with bold coffee",
    coffee: "Double-Shot Espresso",
    description: "You forge your own path and need fuel to match your ambition.",
  },
  campfire: {
    name: "The Campfire Soul",
    emoji: "🔥",
    tagline: "Warmth in every sip, stories in every cup",
    coffee: "Vanilla Oat Latte",
    description: "You bring people together and savor the comfort of connection.",
  },
  summit: {
    name: "The Summit Seeker",
    emoji: "⛰️",
    tagline: "Clear mind, clear peaks ahead",
    coffee: "Cold Brew Black",
    description: "You value clarity and precision in everything you do.",
  },
  wildflower: {
    name: "The Wildflower",
    emoji: "🌸",
    tagline: "Life's too short for boring coffee",
    coffee: "Lavender Honey Latte",
    description: "You embrace creativity and aren't afraid to be different.",
  },
};

type PersonalityKey = keyof typeof personalities;

// Quiz questions with answer mappings
const questions = [
  {
    question: "It's Saturday morning. What's your ideal start?",
    options: [
      { text: "Hit the trail before sunrise", emoji: "🌅", personality: "trailblazer" as PersonalityKey },
      { text: "Slow breakfast with friends", emoji: "🥞", personality: "campfire" as PersonalityKey },
      { text: "Quiet time with a good book", emoji: "📚", personality: "summit" as PersonalityKey },
      { text: "Explore a new neighborhood", emoji: "🗺️", personality: "wildflower" as PersonalityKey },
    ],
  },
  {
    question: "You're ordering coffee for a group. What's your move?",
    options: [
      { text: "Take charge and recommend favorites", emoji: "💪", personality: "trailblazer" as PersonalityKey },
      { text: "Ask what everyone's in the mood for", emoji: "💬", personality: "campfire" as PersonalityKey },
      { text: "Suggest something efficient", emoji: "⚡", personality: "summit" as PersonalityKey },
      { text: "Surprise them with something unique", emoji: "🎁", personality: "wildflower" as PersonalityKey },
    ],
  },
  {
    question: "Your dream coffee shop vibe?",
    options: [
      { text: "Rustic lodge with mountain views", emoji: "🏕️", personality: "trailblazer" as PersonalityKey },
      { text: "Cozy spot with mismatched furniture", emoji: "🛋️", personality: "campfire" as PersonalityKey },
      { text: "Minimal design, great wifi", emoji: "💻", personality: "summit" as PersonalityKey },
      { text: "Eclectic art gallery hybrid", emoji: "🎨", personality: "wildflower" as PersonalityKey },
    ],
  },
  {
    question: "How do you handle a rainy day?",
    options: [
      { text: "Rain's not stopping me", emoji: "🌧️", personality: "trailblazer" as PersonalityKey },
      { text: "Movie marathon with snacks", emoji: "🍿", personality: "campfire" as PersonalityKey },
      { text: "Catch up on projects", emoji: "✅", personality: "summit" as PersonalityKey },
      { text: "Dance in it, obviously", emoji: "💃", personality: "wildflower" as PersonalityKey },
    ],
  },
  {
    question: "What draws you to your favorite coffee spot?",
    options: [
      { text: "They remember my order", emoji: "🎯", personality: "trailblazer" as PersonalityKey },
      { text: "The baristas feel like friends", emoji: "🤝", personality: "campfire" as PersonalityKey },
      { text: "Consistent quality every time", emoji: "⭐", personality: "summit" as PersonalityKey },
      { text: "They always have something new", emoji: "✨", personality: "wildflower" as PersonalityKey },
    ],
  },
];

export default function CoffeeQuiz() {
  const [screen, setScreen] = useState<"welcome" | "quiz" | "results">("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<PersonalityKey, number>>({
    trailblazer: 0,
    campfire: 0,
    summit: 0,
    wildflower: 0,
  });

  const handleAnswer = (personality: PersonalityKey) => {
    const newScores = { ...scores, [personality]: scores[personality] + 1 };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen("results");
    }
  };

  const calculateResults = () => {
    const total = Object.values(scores).reduce((sum, val) => sum + val, 0);
    const results = Object.entries(scores)
      .map(([key, value]) => ({
        key: key as PersonalityKey,
        percentage: total > 0 ? Math.round((value / total) * 100) : 0,
        ...personalities[key as PersonalityKey],
      }))
      .sort((a, b) => b.percentage - a.percentage);
    return results;
  };

  const resetQuiz = () => {
    setScreen("welcome");
    setCurrentQuestion(0);
    setScores({ trailblazer: 0, campfire: 0, summit: 0, wildflower: 0 });
  };

  // Welcome Screen
  if (screen === "welcome") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-8">
        <div className="max-w-xl text-center">
          <p className="text-accent text-sm font-bold tracking-widest uppercase mb-4">
            Basecamp Coffee
          </p>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            What&apos;s Your Coffee
            <span className="text-accent"> Personality</span>?
          </h1>
          <p className="text-muted text-lg mb-12">
            Answer 5 quick questions to discover your perfect brew and join a community of coffee lovers who get you.
          </p>
          <button
            onClick={() => setScreen("quiz")}
            className="start-button bg-accent text-white font-bold text-lg px-12 py-4 rounded-lg transition-all hover:bg-red-500"
          >
            Find Your Personality
          </button>
        </div>
      </div>
    );
  }

  // Quiz Screen
  if (screen === "quiz") {
    const question = questions[currentQuestion];
    return (
      <div className="min-h-screen flex flex-col p-8">
        {/* Progress Bar */}
        <div className="max-w-2xl mx-auto w-full mb-12">
          <div className="flex justify-between items-center mb-4">
            <span className="text-muted text-sm">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-accent text-sm font-bold">
              {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
            </span>
          </div>
          <div className="flex gap-2">
            {questions.map((_, index) => (
              <div
                key={index}
                className={`progress-segment flex-1 rounded-sm ${
                  index <= currentQuestion ? "active" : ""
                }`}
              />
            ))}
          </div>
        </div>

        {/* Question */}
        <div className="max-w-2xl mx-auto w-full flex-1 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
            {question.question}
          </h2>

          {/* Answer Options */}
          <div className="grid gap-4">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option.personality)}
                className="answer-option p-5 rounded-lg text-left flex items-center gap-4"
              >
                <span className="text-3xl">{option.emoji}</span>
                <span className="text-lg font-medium">{option.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Results Screen
  const results = calculateResults();
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-accent text-sm font-bold tracking-widest uppercase mb-4">
            Your Results
          </p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            You&apos;re {results[0].emoji} {results[0].name}!
          </h1>
          <p className="text-muted text-lg">
            {results[0].tagline}
          </p>
        </div>

        {/* All Results */}
        <div className="space-y-4 mb-12">
          {results.map((result, index) => (
            <div
              key={result.key}
              className={`result-card p-6 rounded-lg ${
                index === 0 ? "border-l-accent" : "border-l-muted"
              }`}
              style={{
                borderLeftColor: index === 0 ? "var(--accent)" : "var(--muted)",
              }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{result.emoji}</span>
                  <div>
                    <h3 className="font-bold text-lg">{result.name}</h3>
                    <p className="text-muted text-sm">{result.tagline}</p>
                  </div>
                </div>
                <span
                  className={`text-2xl font-bold ${
                    index === 0 ? "text-accent" : "text-muted"
                  }`}
                >
                  {result.percentage}%
                </span>
              </div>
              <p className="text-muted text-sm mb-3">{result.description}</p>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase tracking-wide text-muted">
                  Your Drink:
                </span>
                <span className="font-bold text-accent">{result.coffee}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={resetQuiz}
            className="bg-accent text-white font-bold px-8 py-3 rounded-lg transition-all hover:bg-red-500"
          >
            Take Quiz Again
          </button>
        </div>
      </div>
    </div>
  );
}
