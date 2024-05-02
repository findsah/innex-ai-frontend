import React, { useEffect, useRef, useState } from 'react';
import { Box, styled, Grid, Skeleton, IconButton, CircularProgress } from '@mui/material';
import { useSelector } from 'react-redux';
import FilterListIcon from '@mui/icons-material/FilterList';
import Scrollbar from '../../components/Scrollbar';
import ChatFilters from './ChatFilters';
import ChatCard from './ChatCard';
import ChatSearchInput from './ChatSearchInput';
import ChatMessageItem from './ChatMessageItem';
import ChatMsgSkeleton from '../../components/skeletons/chat/ChatMsgSkeleton';
import ChatFiltersMobileView from './ChatFiltersMobileView';
import { MHidden } from '../../components/@material-extend';
// ----------------------------------------------------------------------

const CHAT_MSG_SKELETON_LIST = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const RootStyle = styled(Scrollbar)(({ theme }) => ({
  minHeight: '22rem',
  paddingBottom: '12rem'
  // overflow: 'scroll'
  // [theme.breakpoints.up('lg')]: {
  //   flexShrink: 0,
  //   transition: theme.transitions.create('width', {
  //     duration: theme.transitions.duration.complex
  //   })
  // }
}));

const ChatViewStyle = styled(Box)(({ theme }) => ({
  position: 'relative',
  backgroundColor: '#fff',
  borderRadius: '39px',
  height: '80vh',
  paddingTop: '30px',
  margin: '1rem 0 0 .5rem',
  paddingBottom: '10px',
  overflow: 'hidden',
  width: '75%',
  '.chatGrid': {
    padding: '20px'
  },
  [theme.breakpoints.down('lg')]: {
    width: '100%',
    paddingTop: '10px'
  }
}));

const LoadingChatIcon = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  '.MuiCircularProgress-root': {
    width: '20px !important',
    height: '20px !important'
  }
}));

// ----------------------------------------------------------------------

export default function ChatMessageView() {
  const scrollRef = useRef();
  const { conversation, CHART_CARD_JSON, msgListLoading, msgSearchLoading } = useSelector((state) => state?.chat);

  const [open, setOpen] = useState(false);

  useEffect(() => {
    const scrollMessagesToBottom = () => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    };
    scrollMessagesToBottom();
  }, [conversation, scrollRef]);

  return (
    <>
      <ChatViewStyle>
        <MHidden width="mdDown">
          <ChatFilters />
        </MHidden>
        <MHidden width="mdUp">
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              width: '100%',
              paddingRight: '20px'
            }}
          >
            <IconButton onClick={() => setOpen(true)}>
              <FilterListIcon />
            </IconButton>
          </Box>
        </MHidden>
        <RootStyle scrollableNodeProps={{ ref: scrollRef }}>
          <Box className="chatGrid">
            <Grid container marginBottom={1} spacing={2}>
              {CHART_CARD_JSON?.map((item, index) => (
                <Grid item xs={12} md={6} key={index}>
                  <ChatCard currentCard={item} index={index} />
                </Grid>
              ))}
            </Grid>
          </Box>

          {msgListLoading ? (
            <LoadingChatIcon>
              <CircularProgress />
            </LoadingChatIcon>
          ) : (
            conversation?.map((message, index) => (
              <ChatMessageItem
                key={`${index}_${message.isMe}`}
                message={message}
                conversation={conversation}
                // onOpenLightbox={handleOpenLightbox}
              />
            ))
          )}
          {msgSearchLoading && (
            <LoadingChatIcon>
              <CircularProgress />
            </LoadingChatIcon>
          )}
        </RootStyle>
        <ChatSearchInput />
      </ChatViewStyle>
      <ChatFiltersMobileView open={open} onClose={() => setOpen(false)} />
    </>
  );
}
