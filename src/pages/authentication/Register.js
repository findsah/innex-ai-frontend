import { capitalCase } from 'change-case';
import { Link as RouterLink } from 'react-router-dom';
// material
import { Box, Card, Link, Container, Typography, Tooltip, styled, Stack } from '@mui/material';
// hooks
import useAuth from '../../hooks/useAuth';
// routes
import { PATH_AUTH } from '../../routes/paths';
// layouts
import AuthLayout from '../../layouts/AuthLayout';
// components
import Page from '../../components/Page';
import { MHidden } from '../../components/@material-extend';
import { RegisterForm } from '../../components/authentication/register';
import AuthFirebaseSocials from '../../components/authentication/AuthFirebaseSocial';

// ----------------------------------------------------------------------

const RootStyle = styled(Page)(({ theme }) => ({
  [theme.breakpoints.up('md')]: {
    display: 'flex'
  }
}));

const SectionStyle = styled(Card)(({ theme }) => ({
  width: '100%',
  maxWidth: 550,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  margin: theme.spacing(4, 0, 6, 4),
  borderRadius: '10px',
  background: 'linear-gradient(332.37deg, #47CCBB -12.09%, #194D92 81.83%)'
}));

const ContentStyle = styled('div')(({ theme }) => ({
  maxWidth: 550,
  margin: 'auto',
  display: 'flex',
  minHeight: '100vh',
  flexDirection: 'column',
  justifyContent: 'center',
  padding: theme.spacing(12, 0)
}));

// ----------------------------------------------------------------------

export default function Register() {
  const { method } = useAuth();

  return (
    <RootStyle title="Register | Innex.ai">
      <MHidden width="mdDown">
        <SectionStyle>
          <Box sx={{ px: 5, mt: 10, mb: 5, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <img src="/static/static_logo.svg" alt="static_logo" />
          </Box>
          <Box
            sx={{
              height: '90%',
              width: '90%',
              margin: 'auto',
              img: {
                height: '100%',
                width: '100%',
                marginTop: '-7rem'
              }
            }}
          >
            <img src="/static/illustrations/illustration_login.svg" alt="login" />
          </Box>
        </SectionStyle>
      </MHidden>
      <Container maxWidth="md">
        <ContentStyle>
          <Stack direction="row" alignItems="center" sx={{ mb: 5 }}>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h4" gutterBottom>
                New to innex.ai?
              </Typography>
              <Typography sx={{ color: 'text.secondary' }}>
                Join us and revolutionize your facility management with AI.
              </Typography>
            </Box>
          </Stack>

          {method === 'firebase' && <AuthFirebaseSocials />}

          <RegisterForm />

          <MHidden width="smUp">
            <Typography variant="subtitle2" sx={{ mt: 3, textAlign: 'center' }}>
              Already have an account?&nbsp;
              <Link to={PATH_AUTH.login} component={RouterLink}>
                Login
              </Link>
            </Typography>
          </MHidden>
        </ContentStyle>
      </Container>
    </RootStyle>
  );
}
