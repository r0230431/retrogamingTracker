import {FunctionComponent, useContext} from 'react'
import {Avatar, Button, Card, CardHeader} from '@nextui-org/react'
import {IGame} from '../../models/IGame.ts'
import {Icon} from '@iconify-icon/react'
import {TrackedGamesContext} from '../../models/ITrackedGamesContext.ts'

interface GameListCardProps {
  game: IGame
}

const GameListCard: FunctionComponent<GameListCardProps> = props => {
  const {trackedGames, setTrackedGames} = useContext(TrackedGamesContext)
  const {game} = props
  const {gameIcon, gameTitle, genre} = game

  const onRemove = (game: IGame): void => {
    delete game.status

    const updatedTrackedGames = trackedGames.slice(
      0,
      trackedGames.findIndex(x => x.id === game.id),
    )
    setTrackedGames(updatedTrackedGames)
  }

  return (
    <Card className="m-5 bg-zinc-300">
      <CardHeader className="justify-between">
        <div className="flex gap-5">
          <Avatar isBordered radius="sm" alt="" className="flex-shrink-0" size="lg" src={gameIcon} />
          <div className="flex flex-col gap-1 items-start justify-center">
            <h4 className="text-small font-semibold leading-none text-black">{gameTitle}</h4>
            <h5 className="text-small tracking-tight text-default-400">{genre}</h5>
          </div>
        </div>
        <Button isIconOnly className="bg-zinc-600" onPress={() => onRemove(game)}>
          <Icon icon="pepicons-pop:trash" height={24} />
        </Button>
      </CardHeader>
    </Card>
  )
}

export default GameListCard
