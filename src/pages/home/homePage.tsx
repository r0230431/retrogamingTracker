import {FunctionComponent, ReactNode} from 'react'
import Banner from './banner.tsx'
import SearchBar from './searchBar.tsx'
import gameData from '../../data/games.json' // Based on a selections of games from https://retroachievements.org/ database
import GameCardWrapper from './gameCardWrapper.tsx'
import {IGame} from '../../models/IGame.ts'
import {SearchContext} from '../../models/ISearchContext.ts'
import {getGameByGameTitle} from '../../api/gameAPI.ts'
import GameNotFound from '../../components/gameNotFound.tsx'
import useDebouncedState from '../../hooks/useDebouncedState.ts'

interface HomeProps {
  games: IGame[]
}

const searchGame = (value: string): ReactNode => {
  if (value === '') {
    return <GameCardWrapper games={gameData} />
  } else if (getGameByGameTitle(value).length === 0) {
    return <GameNotFound />
  } else {
    return <GameCardWrapper games={getGameByGameTitle(value)} />
  }
}

const HomePage: FunctionComponent<HomeProps> = () => {
  const [searchValue, setSearchValue, debouncedSearchValue] = useDebouncedState<string>('', 1000)

  return (
    <div className="dark-theme bg-background">
      <Banner />
      <SearchContext.Provider value={{searchValue, setSearchValue, debouncedSearchValue}}>
        <div className="container mx-auto flex justify-center">
          <SearchBar />
        </div>
        <div className="container mx-auto">{searchGame(debouncedSearchValue)}</div>
      </SearchContext.Provider>
    </div>
  )
}

export default HomePage
