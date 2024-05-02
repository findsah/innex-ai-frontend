/* eslint-disable jsx-a11y/anchor-has-content */
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import React, { useCallback } from 'react';
import { Grid, styled, Typography, InputLabel, FormControl, MenuItem, OutlinedInput, Box } from '@mui/material';
// ----------------------------------------------------------------------

const RootStyle = styled('div')(({ theme }) => ({
  [theme.breakpoints.up('lg')]: {
    flexShrink: 0,
    transition: theme.transitions.create('width', {
      duration: theme.transitions.duration.complex
    })
  }
}));

const ChatCardStyle = styled(Box)(({ theme }) => ({
  backgroundColor: '#E9F1F5',
  borderRadius: '30px',
  padding: '24px',
  minHeight: '12rem',
  '.heading': {
    fontSize: '22px',
    fontWeight: '700',
    color: '#194D92',
    lineHeight: '25.83px',
    width: '354px',
    [theme.breakpoints.down('lg')]: {
      width: 'auto',
      marginBotom: '1rem'
    }
  },
  '.content': {
    fontSize: '14px',
    fontWeight: '400',
    color: '#3A3A3A',
    lineHeight: '16.44px'
  },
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
    a: {
      color: '#3A3A3A',
      fontSize: '14px'
    }
  }
}));

// ----------------------------------------------------------------------

ChatCard.propTypes = {
  isEdit: PropTypes.bool,
  currentCard: PropTypes.object,
  index: PropTypes.number
};

export default function ChatCard({ currentCard, index }) {
  return (
    <ChatCardStyle>
      <Typography className="heading">{currentCard?.title}</Typography>
      <Typography className="content">{currentCard?.description}</Typography>
      <Box className="footer">
        <Box className="circleIcon">{index + 1}</Box>
        <a href={currentCard?.link} target="_blank" rel="noreferrer">
          {currentCard?.linkText}
        </a>
      </Box>
    </ChatCardStyle>
  );
}
