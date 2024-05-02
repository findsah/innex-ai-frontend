import PropTypes from 'prop-types';
import { Icon } from '@iconify/react';
import { useState, useEffect } from 'react';
import menu2Fill from '@iconify/icons-eva/menu-2-fill';
import { NavLink as RouterLink, useLocation, useNavigate } from 'react-router-dom';
// material
import {
  alpha,
  styled,
  Box,
  List,
  Drawer,
  Link,
  ListItemText,
  ListItemIcon,
  ListItemButton,
  Typography,
  Button
} from '@mui/material';
// components
import { useDispatch, useSelector } from 'react-redux';
import { getSingleChat, handleChatCards, handleClearChat, handleSelectedChat, newChat } from '../../redux/slices/chat';
import SvgIconStyle from '../../components/SvgIconStyle';
import Scrollbar from '../../components/Scrollbar';
import { MIconButton } from '../../components/@material-extend';
import ChatSideBarSkeleton from '../../components/skeletons/chat/ChatSideBarSkeleton';
// ----------------------------------------------------------------------

const ITEM_SIZE = 48;
const PADDING = 2.5;

const ChatHeadStyle = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  margin: theme.spacing(PADDING),
  '.newChat': {
    borderRadius: '28px',
    // background: '#F5F5F5',
    // color: theme.palette.common.black,
    fontSize: '15px',
    fontWeight: 'normal',
    width: '111px',
    height: '35px',
    boxShadow: 'none',
    ':hover': {
      background: '#F5F5F5',
      color: theme.palette.common.black
    }
  }
}));

const ListItemStyle = styled(ListItemButton)(({ theme }) => ({
  ...theme.typography.body2,
  height: ITEM_SIZE,
  textTransform: 'capitalize',
  paddingLeft: theme.spacing(PADDING),
  paddingRight: theme.spacing(2.5),
  color: theme.palette.text.secondary
}));

// ----------------------------------------------------------------------

MenuMobileItem.propTypes = {
  item: PropTypes.object,
  isActive: PropTypes.bool,
  onOpen: PropTypes.func,
  setMobileOpen: PropTypes.bool
};

function MenuMobileItem({ item, isActive, onOpen, setMobileOpen }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChatView = () => {
    navigate('/chat');
    dispatch(handleSelectedChat(item?.id));
    onOpen();
    dispatch(handleChatCards());
    dispatch(getSingleChat(item?.id));
    setMobileOpen(false);
  };

  return (
    <>
      <ListItemStyle
        onClick={() => handleChatView()}
        sx={{
          ...(isActive && {
            color: 'primary.main',
            fontWeight: 'fontWeightMedium',
            bgcolor: (theme) => alpha(theme.palette.primary.main, theme.palette.action.selectedOpacity)
          })
        }}
      >
        <ListItemIcon>
          <SvgIconStyle src="/static/chat/chat_icon.svg" sx={{ width: '100%', height: '100%' }} />
        </ListItemIcon>
        <ListItemText disableTypography primary={item?.topic} />
      </ListItemStyle>
    </>
  );
}

ChatNavMobileView.propTypes = {
  isOffset: PropTypes.bool,
  isHome: PropTypes.bool
};

export default function ChatNavMobileView({ isOffset, isHome }) {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const { chatList, isChatListLoading, selectedChatId } = useSelector((state) => state.chat);

  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      handleDrawerClose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const handleDrawerOpen = () => {
    setMobileOpen(true);
  };

  const handleDrawerClose = () => {
    setMobileOpen(false);
  };

  const handleOpen = () => {
    setOpen(!open);
  };

  const handleNewChat = () => {
    navigate('/chat');
    dispatch(handleClearChat());
    dispatch(newChat());
    setMobileOpen(false);
  };

  const reversedKeys = Object.keys(chatList).reverse();

  return (
    <>
      <MIconButton
        onClick={handleDrawerOpen}
        sx={{
          ml: 1,
          ...(isHome && { color: 'common.white' }),
          ...(isOffset && { color: 'text.primary' })
        }}
      >
        <Icon icon={menu2Fill} />
      </MIconButton>

      <Drawer
        open={mobileOpen}
        onClose={handleDrawerClose}
        ModalProps={{ keepMounted: true }}
        PaperProps={{ sx: { pb: 5, width: 260 } }}
      >
        <ChatHeadStyle>
          {/* <Typography component="h2" className="chatHistory">
              Chat History
            </Typography> */}
          <Link component={RouterLink} to="/" sx={{ display: 'inline-flex' }}>
            <img src="/static/icons/navbar/ic_innex.svg" width="75px" alt="static_logo" />
          </Link>
          <Button variant="contained" className="newChat" onClick={() => handleNewChat()}>
            New Chat
          </Button>
        </ChatHeadStyle>
        <Scrollbar>
          <List disablePadding>
            {isChatListLoading ? (
              <ChatSideBarSkeleton />
            ) : (
              reversedKeys.map((key) => (
                <>
                  <Typography
                    component="p"
                    sx={{
                      fontSize: '12px',
                      marginLeft: '1rem'
                    }}
                  >
                    {key}
                  </Typography>
                  {chatList[key]?.map((item) => (
                    <MenuMobileItem
                      key={item?.id}
                      item={item}
                      isActive={selectedChatId === item?.id}
                      onOpen={handleOpen}
                      setMobileOpen={setMobileOpen}
                    />
                  ))}
                </>
              ))
            )}
          </List>
        </Scrollbar>
      </Drawer>
    </>
  );
}
