import {FunctionComponent, ReactNode, useState} from 'react'
import GameCard from './gameCard.tsx'
import {IGame} from '../../models/IGame.ts'
import Scroller from './scroller.tsx'
import {PaginationContext} from '../../models/IPaginationContext.ts'

interface GameCardWrapperProps {
  games: IGame[] | undefined
}
const GameCardWrapper: FunctionComponent<GameCardWrapperProps> = ({games}) => {
  const [currentPage, setCurrentPage] = useState<number>(1)

  const cardsPerView = 12
  const gameIndex = (currentPage - 1) * cardsPerView
  const outputGameCards: ReactNode[] = []
  let outputScroller: ReactNode

  if (games === undefined) {
    outputGameCards.push(<p>No Games Found</p>)
  } else {
    const cardsOnPage = games.length - gameIndex >= cardsPerView ? cardsPerView : games.length - gameIndex

    for (let i = gameIndex; i < gameIndex + cardsOnPage; i++) {
      outputGameCards.push(<GameCard key={games[i].id} {...games[i]} />)
    }

    outputScroller = (
      <div className="container mx-auto flex justify-center">
        <Scroller totalCards={games.length} cardsPerView={cardsPerView} />
      </div>
    )
  }

  return (
    <PaginationContext.Provider value={{currentPage, setCurrentPage}}>
      <div className="gap-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 m-14 justify-items-center">
        {outputGameCards}
      </div>
      {outputScroller}
    </PaginationContext.Provider>
  )
}

export default GameCardWrapper
