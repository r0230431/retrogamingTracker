import {FunctionComponent} from 'react'
import {Icon} from '@iconify-icon/react'

const GameNotFound: FunctionComponent = () => {
  return (
    <p className="text-2xl text-warning text-center m-20">
      <Icon icon="mage:robot-dead-fill" height={36} />
      <span className="align-top">&nbsp;&nbsp;Game not found&nbsp;&nbsp;</span>
      <Icon icon="mage:robot-dead-fill" height={36} />
    </p>
  )
}

export default GameNotFound
