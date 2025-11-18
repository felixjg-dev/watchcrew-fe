import { NavLink } from 'react-router-dom'
import './navbar.scss'
import AvatarPopoverMenu from './AvatarPopoverMenu'

const Navbar = () => {
  return (
    <nav className="WC-navbar" id="WC-navbar">
      <ul className='nav-menu'>
        <li>
          <NavLink 
            to="/friends"
            className={({ isActive }) => `nav-item ${isActive ? 'nav-item--active' : ''}`}
          >
            Friends
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/movies"
            className={({ isActive }) => `nav-item ${isActive ? 'nav-item--active' : ''}`}
          >
            Movies
          </NavLink>
        </li>
      </ul>
      <AvatarPopoverMenu />
    </nav>
  )
}

export default Navbar