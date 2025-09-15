import { Home, Search, Library, Plus, Heart, Download, AudioWaveform } from 'lucide-react'
import { Button } from './ui/button'

const Sidebar = () => {
  const playlists = [
    "Liked Songs",
    "My Playlist #1",
    "Discover Weekly",
    "Release Radar",
    "Daily Mix 1",
    "Daily Mix 2",
    "Daily Mix 3",
    "Chill Hits",
    "Pop Rising",
    "RapCaviar",
    "Rock Classics",
    "Indie Pop",
    "Jazz Vibes",
    "Electronic Dreams"
  ]

  return (
    <div className="w-64 bg-black flex flex-col h-full">
      {/* Top Navigation */}
      <div className="p-6">
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-6">
            <AudioWaveform className="h-8 w-8 text-green-500" />
            <h1 className="text-2xl text-white">Spotify</h1>
          </div>
        </div>
        
        <nav className="space-y-4">
          <Button variant="ghost" className="w-full justify-start text-white hover:text-white hover:bg-gray-800 p-3">
            <Home className="mr-4 h-6 w-6" />
            Home
          </Button>
          <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white hover:bg-gray-800 p-3">
            <Search className="mr-4 h-6 w-6" />
            Search
          </Button>
          <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white hover:bg-gray-800 p-3">
            <Library className="mr-4 h-6 w-6" />
            Your Library
          </Button>
        </nav>
      </div>

      {/* Playlists Section */}
      <div className="px-6 flex-1 overflow-hidden">
        <div className="mb-4 flex items-center justify-between">
          <Button variant="ghost" className="text-gray-400 hover:text-white p-0">
            <Plus className="mr-2 h-4 w-4" />
            Create Playlist
          </Button>
        </div>
        
        <div className="mb-4">
          <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white hover:bg-gray-800 p-2">
            <Heart className="mr-3 h-5 w-5 text-green-500" />
            Liked Songs
          </Button>
        </div>

        <div className="border-t border-gray-800 pt-4">
          <div className="space-y-2 overflow-y-auto max-h-80">
            {playlists.slice(1).map((playlist, index) => (
              <button
                key={index}
                className="block w-full text-left text-gray-400 hover:text-white text-sm py-1 px-2 rounded hover:bg-gray-800 transition-colors"
              >
                {playlist}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="p-6 border-t border-gray-800">
        <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white p-2">
          <Download className="mr-3 h-4 w-4" />
          Install App
        </Button>
      </div>
    </div>
  )
}

export default Sidebar