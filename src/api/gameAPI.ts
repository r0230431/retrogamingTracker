import games from '../data/games.json'
import {IGame} from '../models/IGame.ts'

export const getGameById = (id: string | undefined): IGame | undefined => {
  return games.find(game => game.id.toString() === id)
}

export const getGameByGameTitle = (searchValue: string): IGame[] => {
  let foundGames: IGame[] = []
  foundGames = games.filter(game => game.gameTitle.toLowerCase().includes(searchValue.toLowerCase()))
  return foundGames
}
