export const sampleWeekData = [
    // Day 1
    {
      breakfast: [{ name: 'Poha Chivda', calories: 320, protein: 8, description: 'Flattened rice with peanuts', timeTaken: 10, time: 'breakfast' }],
      midmorning: [{ name: 'Almonds (10)', calories: 180, protein: 6, description: 'Handful of almonds', timeTaken: 0, time: 'midmorning' }],
      lunch: [
        { name: 'Dal Rice', calories: 450, protein: 12, description: 'Yellow moong dal with steamed rice', timeTaken: 15, time: 'lunch' },
        { name: 'Bhindi Sabzi', calories: 120, protein: 3, description: 'Okra with minimal oil', timeTaken: 12, time: 'lunch' }
      ],
      evening: [{ name: 'Buttermilk', calories: 80, protein: 4, description: 'Masala chaas', timeTaken: 2, time: 'evening' }],
      dinner: [
        { name: '2 Roti', calories: 200, protein: 6, description: 'Whole wheat chapati', timeTaken: 8, time: 'dinner' },
        { name: 'Paneer Bhurji', calories: 280, protein: 18, description: 'Scrambled cottage cheese', timeTaken: 15, time: 'dinner' }
      ]
    },
    // Day 2-6 (same structure, different meals)
    ...Array(6).fill().map(() => structuredClone(sampleWeekData[0]))
  ]
  