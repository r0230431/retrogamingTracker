import {FunctionComponent, useState} from 'react'
import AccordionContext from '../../../models/IAccordionContext'
import AccordionItem from './accordionItem.tsx'
import {IGame} from '../../../models/IGame.ts'

interface AccordionProps {
  game: IGame
}

const Accordion: FunctionComponent<AccordionProps> = ({game}) => {
  const [currentOpenKey, setCurrentOpenKey] = useState<string | undefined>(undefined)

  const gameInfo = [
    {
      title: 'Console',
      description: game.consoleName,
    },
    {
      title: 'Genre',
      description: game.genre,
    },
    {
      title: 'Description',
      description: game.description,
    },
    {
      title: 'Publisher',
      description: game.publisher,
    },
    {
      title: 'Developer',
      description: game.developer,
    },
    {
      title: 'Year of Release',
      description: game.released === 'N/A' ? game.released : game.released.substring(0, 4),
    },
  ]

  const changeOpenKey = (newOpenKey: string | undefined) => {
    if (currentOpenKey === newOpenKey) {
      setCurrentOpenKey(undefined)
    } else {
      setCurrentOpenKey(newOpenKey)
    }
  }

  return (
    <AccordionContext.Provider value={{currentOpenKey, changeOpenKey}}>
      <div className="grid grid-cols-1 gap-4">
        {gameInfo.map(item => (
          <AccordionItem key={item.title} title={item.title} openKey={item.title} content={item.description} />
        ))}
      </div>
    </AccordionContext.Provider>
  )
}

export default Accordion
