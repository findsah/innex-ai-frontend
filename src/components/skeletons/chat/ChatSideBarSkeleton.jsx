import { Box, Skeleton } from '@mui/material';
import React from 'react';

// -----------------------------------
const SIDBAR_SKELETON_LIST = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const ChatSideBarSkeleton = () => (
  <Box>
    <Skeleton variant="rectangular" width={135} height={20} sx={{ marginBottom: '10px' }} />
    {SIDBAR_SKELETON_LIST?.map((item) => (
      <Box
        key={item}
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1rem'
        }}
      >
        <Skeleton variant="circular" width={40} height={40} />
        <Skeleton variant="rectangular" width={250} height={60} />
      </Box>
    ))}
  </Box>
);

export default ChatSideBarSkeleton;
