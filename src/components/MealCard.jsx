import { useState } from 'react'

const MEAL_EMOJIS = {
  breakfast: '☀️',
  midmorning: '🍎',
  lunch: '🍛',
  evening: '🥜',
  dinner: '🌙'
}

export default function MealCard({ meal }) {
  const [isCompleted, setIsCompleted] = useState(false)

  return (
    <div className={`group p-6 rounded-2xl border transition-all duration-300 hover:shadow-xl ${
      isCompleted 
        ? 'bg-green-50 border-green-200' 
        : 'bg-white border-gray-100 hover:border-gray-200'
    }`}>
      <div className="flex items-start gap-4 mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 ${
          isCompleted ? 'bg-green-100' : 'bg-gradient-to-br from-green-100 to-blue-100'
        }`}>
          {MEAL_EMOJIS[meal.time] || '🍽️'}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-lg text-gray-900 mb-1 leading-tight">{meal.name}</h4>
          <p className="text-sm text-gray-500 mb-3">{meal.description}</p>
          
          <div className="grid grid-cols-3 gap-2 text-sm">
            <div className="text-center p-2 bg-gray-50 rounded-xl">
              <div className="font-bold text-xl text-green-600">{meal.calories}</div>
              <div className="text-gray-500">cal</div>
            </div>
            <div className="text-center p-2 bg-gray-50 rounded-xl">
              <div className="font-bold text-xl text-blue-600">{meal.protein}g</div>
              <div className="text-gray-500">protein</div>
            </div>
            <div className="text-center p-2 bg-gray-50 rounded-xl">
              <div className="font-bold text-xl">{meal.timeTaken} min</div>
              <div className="text-gray-500">prep</div>
            </div>
          </div>
        </div>
        
        <button
          onClick={() => setIsCompleted(!isCompleted)}
          className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all ml-2 ${
            isCompleted
              ? 'bg-green-500 text-white shadow-lg'
              : 'bg-white border-2 border-gray-200 hover:border-green-300 hover:bg-green-50'
          }`}
        >
          {isCompleted ? '✓' : '⭕'}
        </button>
      </div>
    </div>
  )
}
