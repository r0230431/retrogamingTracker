import {FunctionComponent} from 'react'
import {Button} from '@nextui-org/react'
import {useNavigate} from 'react-router-dom'

interface NavButtonProps {
  btnTitle: string
  navigateTo: string
}

const NavButton: FunctionComponent<NavButtonProps> = props => {
  const navigate = useNavigate()
  const {btnTitle, navigateTo} = props

  return (
    <Button color="primary" size="lg" radius="sm" variant="shadow" onPress={() => navigate(navigateTo)}>
      <span className="font-bold font-mono">{btnTitle}</span>
    </Button>
  )
}

export default NavButton
