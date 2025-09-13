import {FunctionComponent} from 'react'
import {NavbarBrand} from '@nextui-org/react'
import {Icon} from '@iconify-icon/react'
import {useNavigate} from 'react-router-dom'

const Brand: FunctionComponent = () => {
  const navigate = useNavigate()

  return (
    <NavbarBrand>
      <button type="button" onClick={() => navigate('/')} className="flex justify-center">
        <Icon icon="bxs:game" height={24} />
        <p className="font-bold text-inherit">&nbsp;&nbsp;RETRO GAMING&nbsp;&nbsp;</p>
        <Icon icon="hugeicons:aircraft-game" height={24} />
      </button>
    </NavbarBrand>
  )
}

export default Brand
