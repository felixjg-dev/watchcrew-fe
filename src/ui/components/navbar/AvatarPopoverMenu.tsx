import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  useFloating,
  autoUpdate,
  offset,
  flip,
  shift,
  useClick,
  useDismiss,
  useRole,
  useInteractions,
  FloatingFocusManager,
} from '@floating-ui/react'
import Avatar from '../avatar/Avatar'
import UserIcon from 'icons/user.svg?react'
import './navbar.scss'

const AvatarPopoverMenu = () => {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()

  const { refs, floatingStyles, context } = useFloating({
    open: isOpen,
    onOpenChange: setIsOpen,
    placement: 'left-start',
    middleware: [offset(10), flip(), shift()],
    whileElementsMounted: autoUpdate,
  })

  const click = useClick(context)
  const dismiss = useDismiss(context)
  const role = useRole(context)

  const { getReferenceProps, getFloatingProps } = useInteractions([
    click,
    dismiss,
    role,
  ])

  const handleMenuClick = (path: string) => {
    setIsOpen(false)
    navigate(path)
  }

  const handleLogout = () => {
    setIsOpen(false)
    // TODO: Implement logout logic
    console.log('Logout clicked')
  }

  return (
    <>
      <div ref={refs.setReference} {...getReferenceProps()}>
        <Avatar
          size='lg'
          icon={<UserIcon />}
          extraClass='user-icon'
        />
      </div>
      {isOpen && (
        <FloatingFocusManager context={context} modal={false}>
          <div
            ref={refs.setFloating}
            style={floatingStyles}
            {...getFloatingProps()}
            className="avatar-popover-menu"
          >
            <button className="menu-item" onClick={() => handleMenuClick('/profile')}>
              Profile
            </button>
            <button className="menu-item" onClick={() => handleMenuClick('/settings')}>
              Settings
            </button>
            <button className="menu-item" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </FloatingFocusManager>
      )}
    </>
  )
}

export default AvatarPopoverMenu
