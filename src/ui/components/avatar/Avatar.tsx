import classNames from 'classnames'
import './avatar.scss'

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg'

const Avatar = ({
  icon,
  size = 'md',
  extraClass
}: {
  icon: React.ReactNode
  size?: AvatarSize
  extraClass?: string
}) => {
  return (
    <div className={classNames('WC-icon', `WC-icon--${size}`, extraClass)}>
      {icon}
    </div>
  )
}

export default Avatar