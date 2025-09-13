import {NextUIProvider} from '@nextui-org/react'
import {useHref, useNavigate} from 'react-router-dom'
import Routing from './navigation/routing.tsx'
import NavigationBar from './navigation/navigationBar.tsx'
import Footer from './components/footer.tsx'
import {useState} from 'react'
import {IGame} from './models/IGame.ts'
import {TrackedGamesContext} from './models/ITrackedGamesContext.ts'

function App() {
  const [trackedGames, setTrackedGames] = useState<IGame[]>([])
  const navigate = useNavigate()

  return (
    <NextUIProvider navigate={navigate} useHref={useHref}>
      <TrackedGamesContext.Provider value={{trackedGames, setTrackedGames}}>
        <main className="min-h-screen dark-theme text-primary bg-background">
          <NavigationBar />
          <Routing />
        </main>
      </TrackedGamesContext.Provider>
      <footer className="dark-theme text-primary bg-background">
        <Footer year="2024" />
      </footer>
    </NextUIProvider>
  )
}

export default App
