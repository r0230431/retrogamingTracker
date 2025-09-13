import {createContext} from 'react'

interface IAccordionContext {
  currentOpenKey: string | undefined
  changeOpenKey: (newOpenKey: string | undefined) => void
}

const AccordionContext = createContext<IAccordionContext>({
  currentOpenKey: undefined,
  changeOpenKey: (): void => {},
})

export default AccordionContext
