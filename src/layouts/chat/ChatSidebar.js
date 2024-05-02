import PropTypes from 'prop-types';
import { useState } from 'react';
// material
import { Box, Button, Tooltip, Typography, CardActionArea, styled, Divider, ListItemIcon } from '@mui/material';
// hooks
import { useDispatch, useSelector } from 'react-redux';
import { getSingleChat, handleChatCards, handleClearChat, handleSelectedChat, newChat } from '../../redux/slices/chat';
import Scrollbar from '../../components/Scrollbar';
import SvgIconStyle from '../../components/SvgIconStyle';
import ChatSideBarSkeleton from '../../components/skeletons/chat/ChatSideBarSkeleton';

// ----------------------------------------------------------------------

export const getIcon = (name) => (
  <SvgIconStyle src={`/static/chat/${name}.svg`} sx={{ width: '100%', height: '100%' }} />
);

// ----------------------------------------------------------------------

const RootStyle = styled(Box)(({ theme }) => ({
  backgroundColor: '#fff',
  borderRadius: '39px',
  height: '80vh',
  paddingTop: '30px',
  paddingLeft: '20px',
  paddingRight: '20px',
  overflow: 'hidden',
  paddingBottom: '5rem',
  margin: '1rem .5rem 0 0',
  width: '25%',
  '.viewType': {
    fontSize: '14px',
    margin: '10px 0',
    color: theme.palette.common.black // '#194D92'
  }
}));

const ChatHeadStyle = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingBottom: '1rem',
  '.chatHistory': {
    fontSize: '1rem',
    fontWeight: 'bold'
  },
  '.newChat': {
    borderRadius: '28px',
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

const ChatListStyle = styled(Box)(({ theme }) => ({
  // marginTop: '.8rem',

  '.listBox': {
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: '1rem',
    cursor: 'pointer',
    borderRadius: '5px',
    '.itemText': {
      fontSize: '12px'
    }
  }
}));

const ListItemIconStyle = styled(ListItemIcon)({
  width: 35,
  height: 35,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '50%',
  backgroundColor: '#E9F1F5',
  padding: '10px'
});

// ----------------------------------------------------------------------

IconCollapse.propTypes = {
  onToggleCollapse: PropTypes.func,
  collapseClick: PropTypes.bool
};

function IconCollapse({ onToggleCollapse, collapseClick }) {
  return (
    <Tooltip title="Mini Menu">
      <CardActionArea
        onClick={onToggleCollapse}
        sx={{
          width: 18,
          height: 18,
          display: 'flex',
          cursor: 'pointer',
          borderRadius: '50%',
          alignItems: 'center',
          color: 'text.primary',
          justifyContent: 'center',
          border: 'solid 1px currentColor',
          ...(collapseClick && {
            borderWidth: 2
          })
        }}
      >
        <Box
          sx={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            bgcolor: 'currentColor',
            transition: (theme) => theme.transitions.create('all'),
            ...(collapseClick && {
              width: 0,
              height: 0
            })
          }}
        />
      </CardActionArea>
    </Tooltip>
  );
}

ChatSidebar.propTypes = {
  // isOpenSidebar: PropTypes.bool,
  // onCloseSidebar: PropTypes.func
};

export default function ChatSidebar() {
  const dispatch = useDispatch();
  const { chatList, isChatListLoading, selectedChatId } = useSelector((state) => state.chat);

  const handleChatBox = (id) => {
    dispatch(handleSelectedChat(id));
    dispatch(handleChatCards());
    dispatch(getSingleChat(id));
  };

  const handleNewChat = () => {
    dispatch(handleClearChat());
    dispatch(newChat());
    dispatch(handleSelectedChat(null));
  };

  const reversedKeys = Object.keys(chatList).reverse();

  return (
    <RootStyle>
      <ChatHeadStyle>
        <Typography component="h2" className="chatHistory">
          Chat History
        </Typography>
        <Button variant="contained" className="newChat" onClick={() => handleNewChat()}>
          New Chat
        </Button>
      </ChatHeadStyle>
      <Scrollbar>
        {isChatListLoading ? (
          <ChatSideBarSkeleton />
        ) : (
          reversedKeys.map((key) => (
            <>
              <Typography component="p" className="viewType">
                {key}
              </Typography>
              {chatList[key]?.map((item) => (
                <ChatListStyle key={item?.id}>
                  <>
                    <Box
                      className="listBox"
                      sx={{
                        backgroundColor: item?.id === selectedChatId ? '#4fc9e6 !important' : '',
                        ':hover': {
                          backgroundColor: '#0d8baa0f'
                        }
                      }}
                      onClick={() => handleChatBox(item?.id)}
                    >
                      <ListItemIconStyle>{getIcon('chat_icon')}</ListItemIconStyle>
                      <Typography component="p" className="itemText">
                        {item?.topic}
                      </Typography>
                    </Box>
                    <Divider />
                  </>
                </ChatListStyle>
              ))}
            </>
          ))
        )}
      </Scrollbar>
    </RootStyle>
  );
}
