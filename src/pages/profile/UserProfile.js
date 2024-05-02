import { useEffect } from 'react';
// material
import { Card, styled } from '@mui/material';
// redux
import { useDispatch } from 'react-redux';
// routes
import MainFooter from '../../layouts/main/MainFooter';
// hooks
import useAuth from '../../hooks/useAuth';
import useSettings from '../../hooks/useSettings';
// components
import Page from '../../components/Page';
import { ProfileCover, ProfileForm } from '../../components/profile';
import ChatNavbar from '../../layouts/chat/ChatNavbar';
import { GetProfile } from '../../redux/slices/profile';

// ----------------------------------------------------------------------

const NAVBAR_WIDTH = 90;

const RootStyle = styled('div')(({ theme }) => ({
  minHeight: '100%',
  paddingTop: theme.spacing(2),
  paddingBottom: theme.spacing(2),
  margin: theme.spacing('auto'),
  width: `${NAVBAR_WIDTH}%`
  // overflow: 'hidden'
}));

// ----------------------------------------------------------------------

export default function UserProfile() {
  const { themeStretch } = useSettings();
  const dispatch = useDispatch();
  // const { myProfile } = useSelector((state) => state.user);
  const { user } = useAuth();
  const myProfile = {
    name: 'Jhon'
  };

  useEffect(() => {
    dispatch(GetProfile());
  }, [dispatch]);

  if (!myProfile) {
    return null;
  }

  return (
    <Page title="Profile | Innex.ai">
      <RootStyle>
        <ChatNavbar />
        <Card
          sx={{
            mt: 3,
            mb: { xs: 4, md: 12 },
            height: { xs: 260, md: 160 },
            position: 'relative',
            boxShadow: 'none',
            overflow: 'visible'
          }}
        >
          <ProfileCover myProfile={myProfile} />
        </Card>
      </RootStyle>
      <ProfileForm />
      <MainFooter />
    </Page>
  );
}
