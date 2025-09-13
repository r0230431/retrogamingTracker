import {FunctionComponent} from 'react'
import {Card, CardBody, CardFooter, Image, Link} from '@nextui-org/react'
import {IGame} from '../../models/IGame.ts'

const GameCard: FunctionComponent<IGame> = props => {
  const {id, gameTitle, imageInGame} = props
  return (
    <Link href={id.toString()}>
      <Card shadow="sm">
        <CardBody className="overflow-visible p-0">
          <Image
            shadow="sm"
            radius="none"
            width="100%"
            alt={`${gameTitle} imageInGame`}
            className="w-full object-cover h-[300px]"
            src={imageInGame}
          />
        </CardBody>
        <CardFooter className="dark-theme bg-secondary text-white text-small justify-center">
          <b>{gameTitle}</b>
        </CardFooter>
      </Card>
    </Link>
  )
}

export default GameCard
