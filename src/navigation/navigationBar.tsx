import {FunctionComponent} from 'react'
import {Navbar, NavbarContent, NavbarMenuToggle, NavbarMenu} from '@nextui-org/react'
import NavItem from './navItem.tsx'
import Brand from '../pages/home/brand.tsx'
import {Icon} from '@iconify-icon/react'
import NavMenuItem from './navMenuItem.tsx'

const NavigationBar: FunctionComponent = () => {
  return (
    <Navbar
      isBordered
      disableAnimation
      classNames={{
        item: [
          'flex',
          'relative',
          'h-full',
          'items-center',
          "data-[active=true]:after:content-['']",
          'data-[active=true]:after:absolute',
          'data-[active=true]:after:bottom-0',
          'data-[active=true]:after:left-0',
          'data-[active=true]:after:right-0',
          'data-[active=true]:after:h-[2px]',
          'data-[active=true]:after:rounded-[2px]',
          'data-[active=true]:after:bg-primary',
        ],
      }}>
      <NavbarContent className="sm:hidden" justify="start">
        <NavbarMenuToggle />
      </NavbarContent>

      <Brand />
      <NavbarContent className="hidden sm:flex gap-12" justify="center">
        <NavItem to="/">Home</NavItem>
        <NavItem to="/gamestracker">Games Tracker</NavItem>
        <NavItem to="/contact">Contact</NavItem>
      </NavbarContent>
      <NavbarContent justify="end" className="invisible sm:visible">
        <p>
          <Icon icon="tdesign:gamepad-1" height={24} />
          &nbsp;&nbsp;
          <Icon icon="icon-park-solid:game-console" height={24} />
          &nbsp;&nbsp;
          <Icon icon="jam:gamepad-retro-f" height={24} />
        </p>
      </NavbarContent>

      <NavbarMenu className="dark-theme bg-background text-primary">
        <NavMenuItem to="/">Home</NavMenuItem>
        <NavMenuItem to="/gamestracker">Games Tracker</NavMenuItem>
        <NavMenuItem to="/contact">Contact</NavMenuItem>
      </NavbarMenu>
    </Navbar>
  )
}

export default NavigationBar
