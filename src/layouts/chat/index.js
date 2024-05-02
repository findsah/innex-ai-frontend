// material
import { styled } from '@mui/material';
import { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { getChats } from '../../redux/slices/chat';
import ChatNavbar from './ChatNavbar';
import ChatSidebar from './ChatSidebar';
import Page from '../../components/Page';
import ChatMessageView from './ChatMessageView';
import { MHidden } from '../../components/@material-extend';
import MainFooter from '../main/MainFooter';

// ----------------------------------------------------------------------

const NAVBAR_WIDTH = 90;

const RootStyle = styled('div')(({ theme }) => ({
  minHeight: '100%',
  paddingTop: theme.spacing(2),
  paddingBottom: theme.spacing(2),
  margin: theme.spacing('auto'),
  width: `${NAVBAR_WIDTH}%`,
  overflow: 'hidden'
}));

const ChatStyle = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
}));

// ----------------------------------------------------------------------

export default function ChatLayout() {
  const dispatch = useDispatch();
  const fetchRef = useRef();

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(getChats());
  }, [dispatch]);

  return (
    <>
      <Page title="Chat | Innex.ai">
        <RootStyle>
          <ChatNavbar />
          <ChatStyle>
            <MHidden width="lgDown">
              <ChatSidebar />
            </MHidden>
            <ChatMessageView />
          </ChatStyle>
        </RootStyle>
        <MainFooter />
      </Page>
    </>
  );
}
