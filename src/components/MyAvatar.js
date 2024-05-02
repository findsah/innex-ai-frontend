// hooks
import { useSelector } from 'react-redux';
//
import { MAvatar } from './@material-extend';
import createAvatar from '../utils/createAvatar';

// ----------------------------------------------------------------------

export default function MyAvatar({ children, ...other }) {
  const { profileData } = useSelector((state) => state.profile);

  return (
    <MAvatar
      src={profileData?.photoURL || ''}
      alt={profileData?.firstname || ''}
      color={profileData?.photoURL ? 'default' : createAvatar(profileData?.firstname)?.color || ''}
      {...other}
    >
      {/* {children} */}
      {createAvatar(profileData?.firstname)?.name || ''}
    </MAvatar>
  );
}
