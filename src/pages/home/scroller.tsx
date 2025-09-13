import {FunctionComponent, useContext} from 'react'
import {Pagination} from '@nextui-org/react'
import {PaginationContext} from '../../models/IPaginationContext.ts'

interface ScrollerProps {
  totalCards: number
  cardsPerView: number
}

const Scroller: FunctionComponent<ScrollerProps> = props => {
  const {currentPage, setCurrentPage} = useContext(PaginationContext)
  const {totalCards, cardsPerView} = props
  const numberOfPages: number = Math.ceil(totalCards / cardsPerView)

  return (
    <div className="mb-10">
      <Pagination total={numberOfPages} color="secondary" page={currentPage} onChange={setCurrentPage} />
    </div>
  )
}

export default Scroller
