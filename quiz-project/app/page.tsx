'use client';

import { useState } from 'react';
import { questions, personalities, tieBreaker, PersonalityKey } from './data/quiz';
import QuizCard from './components/QuizCard';
import ResultCard from './components/ResultCard';

type State = 'intro' | 'quiz' | 'result';

function calculateWinner(scores: Record<PersonalityKey, number>): PersonalityKey {
  const maxScore = Math.max(...Object.values(scores));
  const tied = tieBreaker.filter(key => scores[key] === maxScore);
  return tied[0];
}

export default function Home() {
  const [state, setState] = useState<State>('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<PersonalityKey, number>>({
    'bold-adventurer': 0,
    'sweet-enthusiast': 0,
    'night-owl': 0,
  });
  const [winner, setWinner] = useState<PersonalityKey | null>(null);

  function handleAnswer(personality: string) {
    const key = personality as PersonalityKey;
    const newScores = { ...scores, [key]: scores[key] + 1 };
    setScores(newScores);

    if (currentQuestion + 1 >= questions.length) {
      setWinner(calculateWinner(newScores));
      setState('result');
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
  }

  function handleReset() {
    setState('intro');
    setCurrentQuestion(0);
    setScores({ 'bold-adventurer': 0, 'sweet-enthusiast': 0, 'night-owl': 0 });
    setWinner(null);
  }

  function handleStart() {
    setState('quiz');
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {state === 'intro' && (
        <div className="w-full max-w-xl bg-white rounded-3xl shadow-lg p-10 text-center">
          <div className="text-5xl mb-4">☕</div>
          <h1
            className="text-4xl font-bold mb-3"
            style={{ fontFamily: 'Lora, serif', color: '#3D2B1F' }}
          >
            What's Your Coffee Personality?
          </h1>
          <p
            className="text-lg mb-8"
            style={{ color: '#8B5E3C', fontFamily: 'DM Sans, sans-serif' }}
          >
            Answer 5 fun questions and discover your perfect brew.
          </p>
          <button
            onClick={handleStart}
            className="px-10 py-4 rounded-full text-lg font-semibold transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{
              backgroundColor: '#C4855A',
              color: '#fff',
              fontFamily: 'DM Sans, sans-serif',
            }}
          >
            Start Quiz
          </button>
        </div>
      )}

      {state === 'quiz' && (
        <QuizCard
          question={questions[currentQuestion]}
          questionNumber={currentQuestion + 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
        />
      )}

      {state === 'result' && winner && (
        <ResultCard
          result={personalities[winner]}
          onReset={handleReset}
        />
      )}
    </main>
  );
}
