export default function NutritionSummary({ weekData, currentDay }) {
    const todayData = weekData[currentDay]
    const dailyTotal = Object.values(todayData).reduce((acc, meals) => 
      acc + meals.reduce((sum, meal) => sum + meal.calories, 0), 0
    )
  
    return (
      <div className="lg:sticky lg:top-8 lg:h-fit space-y-6">
        {/* Daily Summary */}
        <div className="bg-gradient-to-br from-green-500 to-blue-500 text-white rounded-3xl p-8 shadow-2xl">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <span>📊</span> Today
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center text-3xl font-bold">
              <span>{dailyTotal}</span>
              <span>/ 1800 cal</span>
            </div>
            <div className="w-full bg-white/20 rounded-2xl h-3">
              <div 
                className="bg-white h-3 rounded-2xl transition-all"
                style={{ width: `${Math.min((dailyTotal / 1800) * 100, 100)}%` }}
              />
            </div>
            <div className="text-sm opacity-90">
              {Math.max(0, 1800 - dailyTotal)} calories remaining
            </div>
          </div>
        </div>
  
        {/* Quick Stats */}
        <div className="bg-white rounded-3xl p-6 shadow-xl">
          <h4 className="font-semibold text-lg mb-4">Weekly Progress</h4>
          <div className="space-y-3">
            {[7, 6, 5, 4].map(day => (
              <div key={day} className="flex justify-between text-sm">
                <span>Day {day}</span>
                <span className="font-medium text-green-600">
                  {Object.values(weekData[7-day] || {}).reduce((acc, meals) => 
                    acc + meals.reduce((sum, m) => sum + m.calories, 0), 0
                  )} cal
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }
  