import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'
import MainContent from './components/MainContent'
import Player from './components/Player'

export default function App() {
  return (
    <div className="h-screen bg-black text-white flex flex-col">
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar />
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">
          <TopBar />
          <MainContent />
        </div>
      </div>
      
      {/* Bottom Player */}
      <Player />
    </div>
  )
}