import {createContext} from 'react'

interface IPaginationContext {
  currentPage: number
  setCurrentPage: (currentPage: number) => void
}

export const PaginationContext = createContext<IPaginationContext>({
  currentPage: 1,
  setCurrentPage: () => {},
})
