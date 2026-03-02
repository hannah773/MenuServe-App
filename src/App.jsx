import { Cart } from './components'
import './App.css'

function App() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 p-4">
      {/* iPhone Frame */}
      <div className="bg-black rounded-3xl p-3 shadow-2xl max-w-sm" style={{ aspectRatio: '390/844' }}>
        <div className="bg-white rounded-2xl overflow-hidden h-full flex flex-col">
          <Cart />
        </div>
      </div>
    </div>
  )
}

export default App
