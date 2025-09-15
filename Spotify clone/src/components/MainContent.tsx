import { Play } from 'lucide-react'
import { Button } from './ui/button'
import { ImageWithFallback } from './figma/ImageWithFallback'

const MainContent = () => {
  const recentlyPlayed = [
    {
      id: 1,
      title: "Liked Songs",
      type: "Playlist",
      image: "https://images.unsplash.com/photo-1644855640845-ab57a047320e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGJ1bSUyMGNvdmVyJTIwbXVzaWN8ZW58MXx8fHwxNzU3ODE4MzE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 2,
      title: "Daily Mix 1",
      type: "Made for you",
      image: "https://images.unsplash.com/photo-1629426958038-a4cb6e3830a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW55bCUyMHJlY29yZCUyMG11c2ljfGVufDF8fHx8MTc1NzkwNTIwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 3,
      title: "Discover Weekly",
      type: "Made for you",
      image: "https://images.unsplash.com/photo-1693835777292-cf103dcd2324?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFydGlzdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc1Nzg1NTI0MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 4,
      title: "Release Radar",
      type: "Made for you",
      image: "https://images.unsplash.com/photo-1621976360623-004223992275?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXAlMjBob3AlMjBhcnRpc3R8ZW58MXx8fHwxNzU3OTA1NTAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 5,
      title: "Chill Hits",
      type: "Playlist",
      image: "https://images.unsplash.com/photo-1713771541849-7909c4a9431a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXp6JTIwYWxidW0lMjBjb3ZlcnxlbnwxfHx8fDE3NTc4MjA1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 6,
      title: "Today's Top Hits",
      type: "Playlist",
      image: "https://images.unsplash.com/photo-1624703307604-744ec383cbf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljJTIwbXVzaWN8ZW58MXx8fHwxNzU3OTMwODczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ]

  const madeForYou = [
    {
      id: 1,
      title: "Daily Mix 1",
      description: "The Weeknd, Dua Lipa, and more",
      image: "https://images.unsplash.com/photo-1629426958038-a4cb6e3830a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW55bCUyMHJlY29yZCUyMG11c2ljfGVufDF8fHx8MTc1NzkwNTIwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 2,
      title: "Daily Mix 2",
      description: "Drake, Post Malone, and more",
      image: "https://images.unsplash.com/photo-1621976360623-004223992275?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXAlMjBob3AlMjBhcnRpc3R8ZW58MXx8fHwxNzU3OTA1NTAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 3,
      title: "Discover Weekly",
      description: "Your weekly mixtape of fresh music",
      image: "https://images.unsplash.com/photo-1693835777292-cf103dcd2324?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGFydGlzdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc1Nzg1NTI0MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 4,
      title: "Release Radar",
      description: "Catch all the latest music",
      image: "https://images.unsplash.com/photo-1713771541849-7909c4a9431a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXp6JTIwYWxidW0lMjBjb3ZlcnxlbnwxfHx8fDE3NTc4MjA1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      id: 5,
      title: "On Repeat",
      description: "Songs you can't stop playing",
      image: "https://images.unsplash.com/photo-1624703307604-744ec383cbf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljJTIwbXVzaWN8ZW58MXx8fHwxNzU3OTMwODczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ]

  return (
    <div className="flex-1 bg-gradient-to-b from-gray-900 to-black overflow-y-auto pb-24">
      {/* Good afternoon section */}
      <div className="p-8">
        <h1 className="text-3xl text-white mb-6">Good afternoon</h1>
        
        {/* Recently played grid */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {recentlyPlayed.map((item) => (
            <div
              key={item.id}
              className="bg-gray-800 bg-opacity-50 rounded flex items-center hover:bg-opacity-70 transition-all duration-200 group cursor-pointer"
            >
              <ImageWithFallback
                src={item.image}
                alt={item.title}
                className="w-16 h-16 rounded-l object-cover"
              />
              <span className="text-white px-4 flex-1">{item.title}</span>
              <Button
                size="sm"
                className="rounded-full bg-green-500 text-black hover:bg-green-400 mr-4 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:scale-105"
              >
                <Play className="h-4 w-4 ml-0.5" />
              </Button>
            </div>
          ))}
        </div>

        {/* Made for you section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl text-white">Made for you</h2>
            <Button variant="ghost" className="text-gray-400 hover:text-white">
              Show all
            </Button>
          </div>
          
          <div className="grid grid-cols-5 gap-6">
            {madeForYou.map((item) => (
              <div
                key={item.id}
                className="bg-gray-900 bg-opacity-50 p-4 rounded-lg hover:bg-opacity-70 transition-all duration-200 group cursor-pointer"
              >
                <div className="relative mb-4">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full aspect-square rounded-lg object-cover shadow-lg"
                  />
                  <Button
                    size="sm"
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500 text-black hover:bg-green-400 opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-lg hover:scale-105"
                  >
                    <Play className="h-4 w-4 ml-0.5" />
                  </Button>
                </div>
                <h3 className="text-white mb-1">{item.title}</h3>
                <p className="text-gray-400 text-sm line-clamp-2">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recently played section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl text-white">Recently played</h2>
            <Button variant="ghost" className="text-gray-400 hover:text-white">
              Show all
            </Button>
          </div>
          
          <div className="grid grid-cols-5 gap-6">
            {madeForYou.map((item) => (
              <div
                key={`recent-${item.id}`}
                className="bg-gray-900 bg-opacity-50 p-4 rounded-lg hover:bg-opacity-70 transition-all duration-200 group cursor-pointer"
              >
                <div className="relative mb-4">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full aspect-square rounded-lg object-cover shadow-lg"
                  />
                  <Button
                    size="sm"
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500 text-black hover:bg-green-400 opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-lg hover:scale-105"
                  >
                    <Play className="h-4 w-4 ml-0.5" />
                  </Button>
                </div>
                <h3 className="text-white mb-1">{item.title}</h3>
                <p className="text-gray-400 text-sm line-clamp-2">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MainContent