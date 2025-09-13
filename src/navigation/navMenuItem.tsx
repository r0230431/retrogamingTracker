import {FunctionComponent, PropsWithChildren} from 'react'
import {Link, NavbarMenuItem} from '@nextui-org/react'

interface NavMenuItemProps extends PropsWithChildren {
  to: string
}

const NavMenuItem: FunctionComponent<NavMenuItemProps> = ({to, children}) => {
  return (
    <NavbarMenuItem>
      <Link
        className="w-full hover:text-primary focus:font-bold focus:text-primary"
        color="secondary"
        href={to}
        size="lg">
        {children}
      </Link>
    </NavbarMenuItem>
  )
}

export default NavMenuItem
