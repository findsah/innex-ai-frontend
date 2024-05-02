import PropTypes from 'prop-types';
import { formatDistanceToNowStrict } from 'date-fns';
// material
import { styled, Box, Typography, Avatar, IconButton, Divider } from '@mui/material';
import { useState } from 'react';

// ---------------------------------------

const ChatSourcesStyle = styled('div')(({ theme }) => ({
  paddingLeft: '20px',
  paddingRight: '20px',
  paddingTop: '20px',
  paddingBottom: '20px',
  //   marginTop: '20px',
  //   marginBottom: '20px',
  '.circleIcon': {
    width: '13px',
    height: '13px',
    background: 'linear-gradient(45deg, #47CCBB, #194D92)',
    fontSize: '10px',
    color: ' #fff',
    fontWeight: 'bold',
    borderRadius: '50%',
    textAlign: 'center',
    marginRight: '5px'
  },
  '.footer': {
    display: 'flex',
    alignItems: 'center',
    span: {
      fontSize: '10px'
    },
    a: {
      color: '#3A3A3A',
      fontSize: '12px'
    }
  }
}));

ChatSources.propTypes = {
  message: PropTypes.object
};

export default function ChatSources({ message }) {
  return (
    message?.sources?.length > 0 && (
      <>
        <Divider />
        <ChatSourcesStyle>
          <Typography>Sources</Typography>
          {message?.sources?.map((sItem, index) => (
            <Box className="footer" key={index + 1}>
              <Box className="circleIcon">{index + 1}</Box>
              <Box>
                <a href={sItem?.url || ''} target="_blank" rel="noreferrer">
                  {` ${sItem?.title}` || ''}
                </a>
                <span>{` Page: ${sItem?.page || ''}, Publication Date: ${sItem?.date || ''}`}</span>
              </Box>
            </Box>
          ))}
        </ChatSourcesStyle>
        <Divider />
      </>
    )
  );
}
