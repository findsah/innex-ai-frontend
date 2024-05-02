import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import { NavLink as RouterLink, useLocation } from 'react-router-dom';
// material
import { styled, Link, Stack } from '@mui/material';
import AccountPopover from './AccountPopover';
import ChatNotification from './ChatNotification';
import { MHidden } from '../../components/@material-extend';

// ----------------------------------------------------------------------

const LIST_WIDTH = 74;

const RootStyle = styled(Stack)(({ theme }) => ({
  backgroundColor: '#fff',
  borderRadius: theme.spacing(50),
  paddingTop: '7px',
  paddingBottom: '7px',
  paddingLeft: '22px',
  paddingRight: '7px',
  minWidth: `${LIST_WIDTH}%`,
  [theme.breakpoints.down('lg')]: {
    minWidth: `85%`
  }
}));

const LinkStyle = styled(Link)(({ theme }) => ({
  ...theme.typography.subtitle2,
  color: theme.palette.text.primary,
  marginRight: theme.spacing(5),
  transition: theme.transitions.create('opacity', {
    duration: theme.transitions.duration.shortest
  }),
  '&:hover': {
    opacity: 0.48,
    textDecoration: 'none'
  },
  [theme.breakpoints.down('lg')]: {
    marginRight: theme.spacing(2)
  },
  [theme.breakpoints.down('md')]: {
    marginRight: theme.spacing(1)
  }
}));

// ----------------------------------------------------------------------

MenuDesktopItem.propTypes = {
  item: PropTypes.object,
  pathname: PropTypes.string,
  isHome: PropTypes.bool,
  isOffset: PropTypes.bool,
  isOpen: PropTypes.bool,
  onOpen: PropTypes.func,
  onClose: PropTypes.func
};

function MenuDesktopItem({ item, pathname, isHome, isOffset }) {
  const { title, path } = item;
  const isActive = pathname === path;

  return (
    <LinkStyle
      to={path}
      component={RouterLink}
      sx={{
        ...(isHome && { color: 'common.white' }),
        ...(isOffset && { color: 'text.primary' }),
        ...(isActive && { color: 'primary.main' })
      }}
    >
      {title}
    </LinkStyle>
  );
}

MenuDesktop.propTypes = {
  isOffset: PropTypes.bool,
  isHome: PropTypes.bool,
  navConfig: PropTypes.array
};

export default function MenuDesktop({ isOffset, isHome, navConfig }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      handleClose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <RootStyle direction="row" alignItems="center" justifyContent="space-between">
      <Stack direction="row">
        {navConfig.map((link) => (
          <MenuDesktopItem
            key={link.title}
            item={link}
            pathname={pathname}
            isOpen={open}
            onOpen={handleOpen}
            onClose={handleClose}
            isOffset={isOffset}
            isHome={isHome}
          />
        ))}
      </Stack>
      <Stack direction="row">
        {/* <MHidden width="smDown">
          <ChatNotification />
        </MHidden> */}
        <AccountPopover />
      </Stack>
    </RootStyle>
  );
}
