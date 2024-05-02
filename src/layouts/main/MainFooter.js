import { Icon } from '@iconify/react';
// import googleFill from '@iconify/icons-eva/google-fill';
// import twitterFill from '@iconify/icons-eva/twitter-fill';
// import facebookFill from '@iconify/icons-eva/facebook-fill';
import linkedinFill from '@iconify/icons-eva/linkedin-fill';
import { Link as ScrollLink } from 'react-scroll';
import { Link as RouterLink } from 'react-router-dom';
// material
import { Grid, Link, Container, Typography, IconButton, Stack, styled } from '@mui/material';
// routes
import { PATH_PAGE } from '../../routes/paths';
//
import SubscribeToNewsLetter from './SubscribeToNewsLetter';

// ----------------------------------------------------------------------

const FooterLogo = styled(Grid)(({ theme }) => ({
  [theme.breakpoints.down('md')]: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1rem'
  }
}));

const RootStyle = styled('div')(({ theme }) => ({
  position: 'relative',
  backgroundColor: '#E9F1F5'
}));

// ----------------------------------------------------------------------

const SOCIALS = [
  // { name: 'FaceBook', icon: facebookFill },
  // { name: 'Google', icon: googleFill },
  { name: 'Linkedin', icon: linkedinFill }
  // { name: 'Twitter', icon: twitterFill }
];
const FOOTERTERMS = [
  { name: 'Privacy Policy', href: PATH_PAGE.about },
  { name: 'Terms of Service', href: PATH_PAGE.about },
  { name: 'Cookies', href: PATH_PAGE.about },
  { name: 'Settings', href: PATH_PAGE.about }
];

const QUICKLINKS = [
  {
    headline: 'Quick Links',
    children: [
      { name: 'About us', href: PATH_PAGE.about },
      { name: 'Support', href: PATH_PAGE.contact },
      { name: 'Legal', href: PATH_PAGE.contact },
      { name: 'Contact', href: PATH_PAGE.contact }
      // { name: 'FAQs', href: PATH_PAGE.faqs }
    ]
  }
];

// ----------------------------------------------------------------------

export default function MainFooter() {
  return (
    <>
      <RootStyle>
        {/* <Divider /> */}
        <Container maxWidth="lg" sx={{ pt: 10, pb: 8, backgroundColor: '#E9F1F5' }}>
          <Grid
            container
            justifyContent={{ xs: 'center', md: 'space-between' }}
            sx={{ textAlign: { xs: 'center', md: 'left' } }}
          >
            <FooterLogo item xs={12} md={3}>
              <ScrollLink to="move_top" spy smooth>
                <img src="/static/icons/navbar/ic_innex.svg" width="140px" alt="static_logo" />
              </ScrollLink>
            </FooterLogo>

            <Grid item xs={12} md={9}>
              <Stack spacing={5} direction={{ xs: 'column', md: 'row' }} justifyContent="space-between">
                {QUICKLINKS.map((list) => {
                  const { headline, children } = list;
                  return (
                    <Stack key={headline} spacing={2}>
                      <Typography component="p" variant="overline">
                        {headline}
                      </Typography>
                      {children.map((link) => (
                        <Link
                          to={link.href}
                          key={link.name}
                          color="inherit"
                          variant="body2"
                          component={RouterLink}
                          sx={{ display: 'block' }}
                        >
                          {link.name}
                        </Link>
                      ))}
                    </Stack>
                  );
                })}
                <Stack spacing={2}>
                  <Typography component="p" variant="overline">
                    Subscribe to Newsletter
                  </Typography>
                  <SubscribeToNewsLetter />
                </Stack>
                <Stack spacing={2}>
                  <Typography component="p" variant="overline">
                    Follow Us
                  </Typography>
                  <Stack
                    spacing={1.5}
                    direction="row"
                    justifyContent={{ xs: 'center', md: 'flex-start' }}
                    sx={{ mt: 5, mb: { xs: 5, md: 0 } }}
                  >
                    {SOCIALS.map((social) => (
                      <IconButton key={social.name} color="primary" sx={{ p: 1 }}>
                        <Icon icon={social.icon} width={16} height={16} />
                      </IconButton>
                    ))}
                  </Stack>
                </Stack>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </RootStyle>
      <Container
        maxWidth="lg"
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          height: '4rem'
        }}
      >
        <Typography
          component="p"
          variant="body2"
          sx={{
            fontSize: 13,
            textAlign: { xs: 'center', md: 'left' }
          }}
        >
          © 2023 innex ai. All rights reserved
        </Typography>
        <Stack spacing={1.5} direction="row" justifyContent={{ xs: 'center', md: 'flex-start' }}>
          {FOOTERTERMS.map((link) => (
            <Link
              to={link.href}
              key={link.name}
              color="inherit"
              variant="body2"
              component={RouterLink}
              sx={{ display: 'block' }}
            >
              {link.name}
            </Link>
          ))}
        </Stack>
      </Container>
    </>
  );
}
