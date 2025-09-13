import {FunctionComponent, useContext} from 'react'
import {Button, Divider, Image} from '@nextui-org/react'
import {useParams} from 'react-router-dom'
import {getGameById} from '../../../api/gameAPI.ts'
import {Icon} from '@iconify-icon/react'
import NavButton from '../../../components/navButton.tsx'
import {IGame} from '../../../models/IGame.ts'
import {TrackedGamesContext} from '../../../models/ITrackedGamesContext.ts'
import GameNotFound from '../../../components/gameNotFound.tsx'
import Accordion from './accordion.tsx'

const GameDetailsPage: FunctionComponent = () => {
  const {trackedGames, setTrackedGames} = useContext(TrackedGamesContext)
  const {id} = useParams()
  const game = getGameById(id)

  if (!game) {
    return <GameNotFound />
  }

  const updateStatus = (game: IGame, status: string): void => {
    if (Object.keys(game).includes('status')) {
      game.status = status
    } else {
      Object.assign(game, {status: status})
    }
    const updatedTrackedGames = Object.assign([], [...trackedGames, game])
    setTrackedGames(updatedTrackedGames)
  }

  return (
    <div className="dark-theme bg-background">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:mb-20 m-10 ">
          <div className="md:col-span-1 justify-self-center">
            <Image
              shadow="sm"
              radius="none"
              className="object-fill"
              alt={`${game?.gameTitle} imageBoxArt`}
              src={game?.imageBoxArt}
            />
          </div>
          <div className="md:col-span-2 self-center justify-self-center md:justify-self-start">
            <h1 className="font-mono font-extrabold text-white text-4xl text-center">{game?.gameTitle}</h1>
          </div>
        </div>
        <Divider />
        <div className="grid grid-cols-1 p-5 lg:grid-cols-3 lg:gap-8 lg:p-20">
          <div className="lg:col-span-2">
            <Accordion game={game} />
          </div>
          <div className="lg:col-span-1 self-center">
            <div className="grid grid-cols-1 grid-rows-3 gap-4 my-10 lg:px-16 self-start">
              <Button
                size="lg"
                type="submit"
                value="Not started yet"
                color="danger"
                onPress={() => updateStatus(game, 'Not started yet')}>
                <Icon icon="streamline:startup" height={30} />
                &nbsp;&nbsp;<span className="font-bold font-mono">Not started yet</span>
              </Button>
              <Button
                size="lg"
                type="submit"
                value="In progress"
                color="warning"
                onPress={() => updateStatus(game, 'In progress')}>
                <Icon icon="entypo:progress-two" height={30} />
                &nbsp;&nbsp;<span className="font-bold font-mono">In progress</span>
              </Button>
              <Button
                size="lg"
                type="submit"
                value="Finished"
                color="success"
                onPress={() => updateStatus(game, 'Finished')}>
                <Icon icon="solar:cup-star-outline" height={30} />
                &nbsp;&nbsp;<span className="font-bold font-mono">Finished</span>
              </Button>
            </div>
          </div>
        </div>
        <div className="lg:flex justify-between px-16 pb-10 hidden lg:visible">
          <NavButton btnTitle="Go back" navigateTo="/" />
          <NavButton btnTitle="Go to Games Tracker" navigateTo="/gamestracker" />
        </div>
      </div>
    </div>
  )
}

export default GameDetailsPage
