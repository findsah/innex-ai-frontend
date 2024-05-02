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
  '.heading': {
    fontSize: '22px',
    fontWeight: '700',
    color: '#194D92'
  },
  '.content': {
    fontSize: '14px',
    fontWeight: '400',
    color: '#3A3A3A'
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
  currentCard: PropTypes.object
};

export default function ChatCard({ currentCard }) {
  return (
    <RootStyle>
      <Grid
        container
        spacing={3}
        sx={{
          paddingTop: '30px',
          paddingLeft: '20px',
          paddingRight: '20px',
          paddingBottom: '84px'
        }}
      >
        {[1, 2, 3, 4]?.map((_i, index) => (
          <Grid item xs={12} md={6} key={index}>
            <ChatCardStyle>
              <Typography className="heading">What is the guidance on waste water management?</Typography>
              <Typography className="content">
                Safe and sustainable management of healthcare waste does not specifically cover guidance on waste water
                management in NHS hospitals. This guidance primarily focuses on the management of healthcare waste,
                e.g., ...
              </Typography>
              <Box className="footer">
                <Box className="circleIcon">1</Box>
                <a
                  href="https://www.england.nhs.uk/wp-content/uploads/2021/05/B2159iii-health-technical-memorandum-07-01.pdf#page=12.0"
                  target="_blank"
                  rel="noreferrer"
                >
                  Health Technical Memorandum 07-01
                </a>
              </Box>
            </ChatCardStyle>
          </Grid>
        ))}
      </Grid>
    </RootStyle>
  );
}
