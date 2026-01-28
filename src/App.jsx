import { useState } from 'react'
import './index.css'

function App() {
  const [day, setDay] = useState(1)

  const mealsByDay = {
    1: [
      { time: 'Breakfast', name: 'Poha + Tea', cal: 350 },
      { time: 'Lunch', name: 'Dal Rice + Sabzi', cal: 550 },
      { time: 'Dinner', name: 'Roti + Paneer', cal: 450 },
      { time: 'Snack', name: 'Almonds', cal: 200 },
    ],
    2: [
      { time: 'Breakfast', name: 'Idli + Chutney', cal: 300 },
      { time: 'Lunch', name: 'Veg Biryani', cal: 600 },
      { time: 'Dinner', name: 'Chapati + Kurma', cal: 450 },
      { time: 'Snack', name: 'Apple', cal: 100 },
    ],
    3: [
      { time: 'Breakfast', name: 'Oats + Milk', cal: 320 },
      { time: 'Lunch', name: 'Rice + Sambar', cal: 520 },
      { time: 'Dinner', name: 'Dosa + Chutney', cal: 430 },
      { time: 'Snack', name: 'Nuts', cal: 180 },
    ],
    4: [
      { time: 'Breakfast', name: 'Bread + Egg', cal: 350 },
      { time: 'Lunch', name: 'Curd Rice', cal: 480 },
      { time: 'Dinner', name: 'Idiyappam', cal: 420 },
      { time: 'Snack', name: 'Banana', cal: 120 },
    ],
    5: [
      { time: 'Breakfast', name: 'Upma', cal: 330 },
      { time: 'Lunch', name: 'Meals', cal: 650 },
      { time: 'Dinner', name: 'Chapati + Veg', cal: 400 },
      { time: 'Snack', name: 'Dates', cal: 150 },
    ],
  }

  const meals = mealsByDay[day]
  const total = meals.reduce((a, b) => a + b.cal, 0)

  return (
    <div style={{ 
      minHeight: '100vh', 
      padding: '2rem', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      fontFamily: '-apple-system, sans-serif'
    }}>
      <h1 style={{ 
        textAlign: 'center', 
        fontSize: '3rem', 
        marginBottom: '1rem',
        textShadow: '0 4px 8px rgba(0,0,0,0.3)'
      }}>
        🍽️ Vishuu Diet Plan
      </h1>
      
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: 'rgba(255,255,255,0.1)',
        backdropFilter: 'blur(20px)',
        borderRadius: '24px',
        padding: '2rem',
        boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
      }}>
        <div style={{textAlign: 'center', marginBottom: '2rem'}}>
          <h2 style={{fontSize: '1.5rem', marginBottom: '1rem'}}>Day {day}</h2>
          <div style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            color: '#10b981',
            background: 'rgba(16,185,129,0.2)',
            padding: '1rem 2rem',
            borderRadius: '16px',
            display: 'inline-block'
          }}>
            {total} cal
          </div>
        </div>

        <div style={{display: 'grid', gap: '1rem'}}>
          {meals.map((meal, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.15)',
              padding: '1.5rem',
              borderRadius: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <div style={{fontWeight: 'bold', fontSize: '1.2rem'}}>{meal.time}</div>
                <div style={{opacity: 0.9}}>{meal.name}</div>
              </div>
              <div style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: '#fbbf24'
              }}>
                {meal.cal} cal
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        position: 'fixed',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '1rem'
      }}>
        {[1,2,3,4,5].map(d => (
          <button key={d} onClick={() => setDay(d)}
                  style={{
                    padding: '1rem 2rem',
                    border: 'none',
                    borderRadius: '50px',
                    background: day === d ? '#10b981' : 'rgba(255,255,255,0.2)',
                    color: 'white',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    backdropFilter: 'blur(10px)'
                  }}>
            Day {d}
          </button>
        ))}
      </div>
    </div>
  )
}

export default App