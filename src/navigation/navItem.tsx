import {FunctionComponent, PropsWithChildren} from 'react'
import {NavbarItem, Link} from '@nextui-org/react'
import {useLocation} from 'react-router-dom'

interface NavItemProps extends PropsWithChildren {
  to: string
}

const NavItem: FunctionComponent<NavItemProps> = ({to, children}) => {
  const location = useLocation()
  const active = location.pathname === to

  if (active) {
    return (
      <NavbarItem isActive>
        <Link href={to}>{children}</Link>
      </NavbarItem>
    )
  } else {
    return (
      <NavbarItem>
        <Link href={to}>{children}</Link>
      </NavbarItem>
    )
  }
}

export default NavItem
