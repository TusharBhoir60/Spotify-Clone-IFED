import { Shuffle, SkipBack, Play, Pause, SkipForward, Repeat, Repeat1, Mic2, ListMusic, Laptop2, Volume2, Maximize2, ThumbsUp, ThumbsDown } from 'lucide-react'
import { Button } from './ui/button'
import { Slider } from './ui/slider'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { useState } from 'react'

const Player = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [repeatMode, setRepeatMode] = useState(0) // 0: off, 1: repeat all, 2: repeat one

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const toggleRepeatMode = () => {
    setRepeatMode((prev) => (prev + 1) % 3)
  }
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Currently Playing */}
        <div className="flex items-center space-x-4 w-1/4">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1644855640845-ab57a047320e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGJ1bSUyMGNvdmVyJTIwbXVzaWN8ZW58MXx8fHwxNzU3ODE4MzE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Current song"
            className="w-14 h-14 rounded"
          />
          <div>
            <p className="text-white text-sm">Blinding Lights</p>
            <p className="text-gray-400 text-xs">The Weeknd</p>
          </div>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
            <Mic2 className="h-4 w-4" />
          </Button>
        </div>

        {/* Player Controls */}
        <div className="flex flex-col items-center space-y-2 w-2/4">
          <div className="flex items-center space-x-6">
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
              <Shuffle className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
              <SkipBack className="h-5 w-5" />
            </Button>
            <Button 
              size="sm" 
              className="rounded-full bg-white text-black hover:scale-105 transition-transform w-8 h-8"
              onClick={togglePlayPause}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4 ml-0.5" />
              )}
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
              <SkipForward className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className={`hover:text-white ${
                repeatMode === 0 ? 'text-gray-400' : 'text-green-500'
              }`}
              onClick={toggleRepeatMode}
            >
              {repeatMode === 2 ? (
                <Repeat1 className="h-4 w-4" />
              ) : (
                <Repeat className="h-4 w-4" />
              )}
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-green-500">
              <ThumbsUp className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-red-500">
              <ThumbsDown className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Progress Bar */}
          <div className="flex items-center space-x-2 w-full max-w-md">
            <span className="text-xs text-gray-400">2:14</span>
            <Slider
              value={[35]}
              max={100}
              step={1}
              className="flex-1"
            />
            <span className="text-xs text-gray-400">3:20</span>
          </div>
        </div>

        {/* Volume and Other Controls */}
        <div className="flex items-center space-x-4 w-1/4 justify-end">
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
            <ListMusic className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
            <Laptop2 className="h-4 w-4" />
          </Button>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
              <Volume2 className="h-4 w-4" />
            </Button>
            <Slider
              value={[70]}
              max={100}
              step={1}
              className="w-24"
            />
          </div>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Player