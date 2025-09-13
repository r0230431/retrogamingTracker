import {FunctionComponent} from 'react'
import GameList from './gameList.tsx'
import gameData from '../../data/games.json' // Based on a selections of games from https://retroachievements.org/ database
import {IGame} from '../../models/IGame.ts'

const GamesTrackerPage: FunctionComponent = () => {
  const games: IGame[] = gameData

  return (
    <div className="dark-theme bg-background">
      <div className="container mx-auto">
        <h1 className="text-white text-center text-6xl font-mono font-extrabold py-10">Games Tracker</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pb-14 items-stretch mx-4">
          <GameList
            title="Not started yet"
            tailwindTextColor="text-danger"
            icon="streamline:startup"
            overview={games.filter(game => game.status?.toLowerCase() === 'not started yet')}
          />
          <GameList
            title="In progress"
            tailwindTextColor="text-warning"
            icon="entypo:progress-two"
            overview={games.filter(game => game.status?.toLowerCase() === 'in progress')}
          />
          <GameList
            title="Finished"
            tailwindTextColor="text-success"
            icon="solar:cup-star-outline"
            overview={games.filter(game => game.status?.toLowerCase() === 'finished')}
          />
        </div>
      </div>
    </div>
  )
}

export default GamesTrackerPage
