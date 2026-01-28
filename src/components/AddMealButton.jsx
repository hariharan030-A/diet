export default function AddMealButton() {
    return (
      <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-400 to-blue-400 text-white font-medium rounded-xl hover:shadow-lg transition-all hover:scale-105">
        <span>+</span>
        <span className="hidden sm:inline">Add</span>
      </button>
    )
  }
  