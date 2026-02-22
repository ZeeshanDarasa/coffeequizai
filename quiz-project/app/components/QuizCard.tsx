'use client';

import { Question } from '../data/quiz';

interface QuizCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (personality: string) => void;
}

export default function QuizCard({ question, questionNumber, totalQuestions, onAnswer }: QuizCardProps) {
  const progress = ((questionNumber - 1) / totalQuestions) * 100;

  return (
    <div className="w-full max-w-xl bg-white rounded-3xl shadow-lg p-8">
      <div className="mb-6">
        <div className="flex justify-between text-sm mb-2" style={{ color: '#C4855A', fontFamily: 'DM Sans, sans-serif' }}>
          <span>Question {questionNumber} of {totalQuestions}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full rounded-full h-2" style={{ backgroundColor: '#FFF0E0' }}>
          <div
            className="h-2 rounded-full transition-all duration-500"
            style={{ width: `${progress}%`, backgroundColor: '#C4855A' }}
          />
        </div>
      </div>

      <h2
        className="text-2xl font-semibold mb-6 leading-snug"
        style={{ fontFamily: 'Lora, serif', color: '#3D2B1F' }}
      >
        {question.question}
      </h2>

      <div className="flex flex-col gap-3">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswer(option.personality)}
            className="flex items-center gap-4 w-full text-left px-5 py-4 rounded-2xl border-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            style={{
              borderColor: '#F0DDD0',
              backgroundColor: '#FFFAF6',
              color: '#3D2B1F',
              fontFamily: 'DM Sans, sans-serif',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = '#C4855A';
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#FFF0E4';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = '#F0DDD0';
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#FFFAF6';
            }}
          >
            <span className="text-2xl">{option.emoji}</span>
            <span className="text-base leading-snug">{option.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
