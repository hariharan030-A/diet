import MealCard from './MealCard'
import AddMealButton from './AddMealButton'

export default function MealPlanner({ dayData, dayIndex }) {
  const mealTimes = ['breakfast', 'midmorning', 'lunch', 'evening', 'dinner']

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-2xl flex items-center justify-center">
          <span className="text-2xl">📅</span>
        </div>
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Day {dayIndex + 1}</h2>
          <p className="text-gray-500">Tuesday, Jan 27</p>
        </div>
      </div>

      <div className="space-y-6">
        {mealTimes.map(time => (
          <section key={time} className="border-b border-gray-100 pb-6 last:border-b-0">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900 capitalize">{time.replace(/([A-Z])/g, ' $1').trim()}</h3>
              <AddMealButton />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {dayData[time]?.map((meal, index) => (
                <MealCard key={index} meal={meal} />
              )) || (
                <div className="col-span-full text-center py-12 text-gray-400">
                  No meals planned yet
                </div>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
