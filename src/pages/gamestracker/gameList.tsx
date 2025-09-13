import {FunctionComponent} from 'react'
import GameListCard from './gameListCard.tsx'
import {IGame} from '../../models/IGame.ts'
import {Icon} from '@iconify-icon/react'
import {Divider} from '@nextui-org/react'

interface GameListProps {
  title: string
  tailwindTextColor: string
  icon: string
  overview: IGame[]
}

const GameList: FunctionComponent<GameListProps> = props => {
  const {title, tailwindTextColor, icon, overview} = props

  return (
    <div className="grid grid-cols-1 border-2 rounded-lg border-zinc-500 content-start">
      <h2 className="text-center text-3xl font-mono font-extrabold py-10">
        <span className={tailwindTextColor}>
          <Icon icon={icon} height={30}></Icon>
          &nbsp;&nbsp;{title}&nbsp;&nbsp;
          <Icon icon={icon} height={30}></Icon>
        </span>
      </h2>
      <Divider />
      <div className="px-2">
        {overview.length === 0 ? (
          <p className="text-white font-mono text-xl p-5 text-center">No '{title}' games to show</p>
        ) : (
          overview.map(game => <GameListCard key={game.id} game={game} />)
        )}
      </div>
    </div>
  )
}

export default GameList
