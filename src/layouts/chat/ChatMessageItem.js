import PropTypes from 'prop-types';
// material
import { styled, Box, Typography, Avatar } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getIcon } from './ChatSidebar';
import ChatSources from './ChatSources';
import ChatRating from './ChatRating';
import { GetProfileImg } from '../../redux/slices/profile';

// ----------------------------------------------------------------------

const ContentStyle = styled('div')(({ theme }) => ({
  maxWidth: 500,
  padding: theme.spacing(1.5),
  marginTop: theme.spacing(1),
  marginBottom: theme.spacing(1),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.neutral,
  '.msgContent': {
    sup: {
      color: '#194D92',
      fontSize: '10px',
      fontWeight: 'bold'
    }
  }
}));

const RightTringleStyle = styled('div')(({ theme }) => ({
  position: 'absolute',
  width: 0,
  height: 0,
  top: '20px',
  left: '61px',
  borderTop: '5px solid transparent',
  borderRight: '7px solid #E9F1F5',
  borderBottom: '5px solid transparent',
  '&::before': {
    backgroundColor: 'blue',
    border: '2px solid red'
  }
}));

const LeftTringleStyle = styled('div')(({ theme }) => ({
  position: 'absolute',
  width: 0,
  height: 0,
  top: '20px',
  right: '62px',
  borderTop: '5px solid transparent',
  borderLeft: '7px solid #F6F6F6',
  borderBottom: '5px solid transparent'
}));

const LikeDislikeStyle = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  paddingLeft: '10px',
  paddingBottom: '20px'
}));

const ThumbIconStyle = styled('div')(({ theme }) => ({
  width: 35,
  height: 35,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '50%',
  color: '#3A3A3A',
  backgroundColor: '#F6F6F6',
  padding: '10px',
  marginLeft: theme.spacing(0.5),
  marginRight: theme.spacing(0.5),
  cursor: 'pointer'
}));

// ----------------------------------------------------------------------

ChatMessageItem.propTypes = {
  message: PropTypes.object.isRequired
};

export default function ChatMessageItem({ message }) {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { profileImg } = useSelector((state) => state.profile);

  const [tUp, setTup] = useState(false);
  const [tDown, setTDown] = useState(false);
  const [open, setOpen] = useState(false);
  const [thumbType, setThumbType] = useState('');
  const [isSubmit, setIsSubmit] = useState(false);

  // useEffect(() => {
  //   if (!profileImg) {
  //     dispatch(GetProfileImg());
  //   }
  // }, [dispatch, profileImg]);

  const senderDetails = message.role === 'user' ? { avatar: profileImg } : { avatar: '/static/chat/innex_logo.png' };

  const isMe = message?.role === 'user';
  const content = message?.content;

  useEffect(() => {
    if (isSubmit) {
      if (thumbType === 'up') {
        setTup(!tUp);
        setTDown(false);
        setIsSubmit(false);
      } else if (thumbType === 'down') {
        setTDown(!tDown);
        setTup(false);
        setIsSubmit(false);
      }
    }
  }, [isSubmit, thumbType, tUp, tDown]);

  const handleThumbUp = () => {
    setThumbType('up');
    setOpen(true);
  };
  const handleThumbDown = () => {
    setThumbType('down');
    setOpen(true);
  };

  return (
    <>
      <Box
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
        <Avatar
          alt={senderDetails.avatar}
          src={senderDetails.avatar}
          sx={{
            width: 32,
            height: 32,
            mt: '.5rem',
            // borderRadius: '0',
            img: {
              width: 'auto'
            }
          }}
        />
        <Box
          sx={{
            mx: 2
          }}
        >
          {isMe ? <LeftTringleStyle /> : <RightTringleStyle />}
          <ContentStyle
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
            <Typography variant="body2" className="msgContent" dangerouslySetInnerHTML={{ __html: content }} />
          </ContentStyle>
          <LikeDislikeStyle>
            {!isMe && (
              <ThumbIconStyle
                sx={{
                  ...(tUp && {
                    color: '#fff',
                    backgroundColor: '#194D92'
                  })
                }}
                onClick={() => handleThumbUp()}
              >
                {getIcon('thumb_up')}
              </ThumbIconStyle>
            )}
            {!isMe && (
              <ThumbIconStyle
                sx={{
                  ...(tDown && {
                    color: '#fff',
                    backgroundColor: '#194D92'
                  })
                }}
                onClick={() => handleThumbDown()}
              >
                {getIcon('thumb_down')}
              </ThumbIconStyle>
            )}
          </LikeDislikeStyle>
        </Box>
      </Box>
      {!isMe && <ChatSources message={message} />}
      <ChatRating open={open} onClose={() => setOpen(false)} setIsSubmit={setIsSubmit} thumbType={thumbType} />
      {/* <div ref={messagesEndRef} /> */}
    </>
  );
}
