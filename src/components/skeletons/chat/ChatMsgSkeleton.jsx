import { Box, Skeleton } from '@mui/material';
import React from 'react';

// -----------------------------------
const CHAT_MSG_SKELETON_LIST = [
  {
    content: '',
    role: 'user'
  },
  {
    content: '',
    role: 'assistant'
  },
  {
    content: '',
    role: 'user'
  },
  {
    content: '',
    role: 'assistant'
  },
  {
    content: '',
    role: 'user'
  },
  {
    content: '',
    role: 'assistant'
  },
  {
    content: '',
    role: 'user'
  },
  {
    content: '',
    role: 'assistant'
  }
];

const ChatMsgSkeleton = () => (
  <>
    {CHAT_MSG_SKELETON_LIST?.map((item, index) => {
      const isMe = item?.role === 'user';
      return (
        <Box
          key={index}
          sx={{
            display: 'flex',
            position: 'relative',
            paddingLeft: '20px',
            paddingRight: '20px',
            ...(isMe && {
              ml: 'auto',
              flexDirection: 'row-reverse'
            })
          }}
        >
          <Skeleton variant="circular" width={40} height={40} sx={{ mx: '.5rem' }} />
          <Box
            sx={{
              ...(!isMe && {
                maxWidth: 890,
                bgcolor: '#E9F1F5'
              }),
              ...(isMe && {
                maxWidth: 890,
                color: 'grey.800',
                bgcolor: '#F6F6F6'
              })
            }}
          >
            <Skeleton variant="rectangular" width={250} height={60} />
          </Box>
        </Box>
      );
    })}
  </>
);

export default ChatMsgSkeleton;
