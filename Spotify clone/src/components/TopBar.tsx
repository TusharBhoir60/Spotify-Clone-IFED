import { ChevronLeft, ChevronRight, Search, Bell, User } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'

const TopBar = () => {
  return (
    <div className="flex items-center justify-between p-4 bg-black bg-opacity-60 backdrop-blur-sm sticky top-0 z-10">
      {/* Navigation */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="sm" className="rounded-full bg-black bg-opacity-70 text-white hover:bg-opacity-100">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" className="rounded-full bg-black bg-opacity-70 text-white hover:bg-opacity-100">
          <ChevronRight className="h-4 w-4" />
        </Button>
        
        {/* Search Bar */}
        <div className="relative ml-8">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input 
            placeholder="What do you want to listen to?"
            className="w-96 pl-10 bg-white text-black border-none rounded-full"
          />
        </div>
      </div>

      {/* User Section */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="sm" className="text-white hover:text-green-500">
          <Bell className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="sm" className="rounded-full bg-black text-white hover:bg-gray-800 p-1">
          <User className="h-6 w-6" />
        </Button>
      </div>
    </div>
  )
}

export default TopBar