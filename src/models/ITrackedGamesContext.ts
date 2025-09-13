import {createContext} from 'react'
import {IGame} from './IGame.ts'

interface ITrackedGamesContext {
  trackedGames: IGame[]
  setTrackedGames: (trackedGames: IGame[]) => void
}

export const TrackedGamesContext = createContext<ITrackedGamesContext>({
  trackedGames: [],
  setTrackedGames: () => void {},
})
