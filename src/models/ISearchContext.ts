import {createContext} from 'react'

interface ISearchContext {
  searchValue: string
  setSearchValue: (searchValue: string) => void
  debouncedSearchValue: string
}

export const SearchContext = createContext<ISearchContext>({
  searchValue: '',
  setSearchValue: () => {},
  debouncedSearchValue: '',
})
