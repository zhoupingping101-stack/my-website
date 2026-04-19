import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './index.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center justify-center p-4">
      <div className="text-center">
        <div className="flex justify-center gap-4 mb-8">
          <img src={viteLogo} className="h-20 w-20" alt="Vite logo" />
          <img src={reactLogo} className="h-20 w-20" alt="React logo" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Vite + React + TypeScript
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Edit <code className="bg-gray-200 dark:bg-gray-800 px-2 py-1 rounded">src/App.tsx</code> and save to test HMR
        </p>
        <button
          className="bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 px-4 rounded transition"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </div>
    </div>
  )
}

export default App
