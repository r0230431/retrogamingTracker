import {FunctionComponent, useContext} from 'react'
import {Input} from '@nextui-org/react'
import {Icon} from '@iconify-icon/react'
import {SearchContext} from '../../models/ISearchContext.ts'

const SearchBar: FunctionComponent = () => {
  const {setSearchValue} = useContext(SearchContext)

  return (
    <div className="flex justify-center w-3/4">
      <Input
        classNames={{
          base: 'max-w-screen-lg h-15',
          mainWrapper: 'h-full',
          input: 'text-large font-mono',
          inputWrapper: 'h-full w-font-normal border-secondary text-default-500 bg-white',
        }}
        placeholder="Title of Game..."
        variant="bordered"
        size="lg"
        startContent={<Icon icon="ic:baseline-search" height={36} />}
        type="search"
        onChange={e => setSearchValue(e.currentTarget.value)}
        onClear={() => setSearchValue('')}
      />
    </div>
  )
}

export default SearchBar
