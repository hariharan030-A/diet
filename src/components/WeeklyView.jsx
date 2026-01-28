export default function WeeklyView({ weekData, currentDay, setCurrentDay }) {
    return (
      <div className="bg-white rounded-3xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
          <span>📅</span> Weekly Overview
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-7 gap-4">
          {weekData.map((dayData, index) => {
            const dayTotal = Object.values(dayData).reduce((acc, meals) => 
              acc + meals.reduce((sum, meal) => sum + meal.calories, 0), 0
            )
            
            return (
              <button
                key={index}
                onClick={() => setCurrentDay(index)}
                className={`group p-6 rounded-2xl border-4 transition-all h-48 flex flex-col ${
                  currentDay === index
                    ? 'border-green-400 bg-green-50 shadow-xl scale-105'
                    : 'border-gray-100 hover:border-gray-200 hover:shadow-lg'
                }`}
              >
                <div className="font-semibold text-lg mb-4">Day {index + 1}</div>
                <div className="text-2xl font-bold text-gray-900 mb-2">{dayTotal}</div>
                <div className="text-sm text-gray-500 mb-4">calories</div>
                <div className="flex-1" />
                <div className={`w-full h-2 rounded-full ${
                  currentDay === index ? 'bg-green-400' : 'bg-gray-200'
                }`} />
              </button>
            )
          })}
        </div>
      </div>
    )
  }
  