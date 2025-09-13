import {FunctionComponent, MouseEventHandler, useContext} from 'react'
import {Icon} from '@iconify-icon/react'
import AccordionContext from '../../../models/IAccordionContext.ts'

interface AccordionItemProps {
  title: string
  openKey: string
  content: string
}

const AccordionItem: FunctionComponent<AccordionItemProps> = props => {
  const {currentOpenKey, changeOpenKey} = useContext(AccordionContext)
  const {title, openKey, content} = props
  const isOpen = openKey === currentOpenKey

  const handleClickEvent: MouseEventHandler<HTMLElement> = () => {
    changeOpenKey(openKey)
  }

  return (
    <div className="border border-zinc-500 rounded-xl p-5 ">
      <div className="flex align-middle justify-between text-white mb-2" onClick={handleClickEvent}>
        <span className=" text-large font-semibold">{title}</span>
        <Icon icon={isOpen ? 'mdi:chevron-up' : 'mdi:chevron-down'} height={24} />
      </div>
      {isOpen && <div>{content}</div>}
    </div>
  )
}

export default AccordionItem
