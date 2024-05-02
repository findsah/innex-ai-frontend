import PropTypes from 'prop-types';
import { Link as RouterLink, useLocation } from 'react-router-dom';
// material
import { Box, styled } from '@mui/material';
// hooks
// components
import MenuDesktop from './MenuDesktop';
import { MHidden } from '../../components/@material-extend';
import ChatNavMobileView from './ChatNavMobileView';

// ----------------------------------------------------------------------

const RootStyle = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
}));

// ----------------------------------------------------------------------

ChatNavbar.propTypes = {
  onOpenSidebar: PropTypes.func
};

// ----------------------------------------------------------------------

const menuConfig = [
  {
    title: 'Chat',
    path: '/chat'
  }
  // {
  //   title: 'Wiki',
  //   path: '#'
  // },
  // {
  //   title: 'About',
  //   path: '#'
  // },
  // {
  //   title: 'Dashboard',
  //   path: '#'
  // }
];

export default function ChatNavbar() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <RootStyle>
      <MHidden width="lgDown">
        <Box component={RouterLink} to="/" sx={{ display: 'inline-flex' }} width="25%">
          <img src="/static/icons/navbar/ic_innex.svg" width="140px" alt="static_logo" />
        </Box>
      </MHidden>
      <MHidden width="lgUp">
        <ChatNavMobileView isOffset={100} isHome={isHome} navConfig={menuConfig} />
      </MHidden>
      <MenuDesktop isOffset={100} isHome={isHome} navConfig={menuConfig} />
    </RootStyle>
  );
}
