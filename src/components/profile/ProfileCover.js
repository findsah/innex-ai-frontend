import PropTypes from 'prop-types';
// material
import { Avatar, Box, Button, IconButton, Typography, alpha, styled } from '@mui/material';
// hooks
import { useDispatch, useSelector } from 'react-redux';
import AddAPhotoOutlinedIcon from '@mui/icons-material/AddAPhotoOutlined';
import { useEffect, useRef, useState } from 'react';
import { GetProfileImg, UploadrofileImg, handleEditProfile } from '../../redux/slices/profile';
import useAuth from '../../hooks/useAuth';
import MyAvatar from '../MyAvatar';

// ----------------------------------------------------------------------

const RootStyle = styled('div')(({ theme }) => ({
  '&:before': {
    top: 0,
    zIndex: 9,
    width: '100%',
    content: "''",
    height: '100%',
    position: 'absolute',
    backgroundColor: '#dddddd',
    borderRadius: '25px'
  }
}));

const InfoStyle = styled('div')(({ theme }) => ({
  left: 0,
  right: 0,
  zIndex: 99,
  position: 'absolute',
  marginTop: theme.spacing(1),
  [theme.breakpoints.up('md')]: {
    right: 'auto',
    display: 'flex',
    alignItems: 'center',
    left: '7rem',
    bottom: '-5.5rem'
  }
}));

const EditProfile = styled(Button)(({ theme }) => ({
  position: 'absolute',
  zIndex: 100,
  bottom: '-4rem',
  right: '7rem',
  borderRadius: '28px',
  fontSize: '1rem',
  fontWeight: 'normal',
  boxShadow: 'none',
  minWidth: '6rem',
  [theme.breakpoints.down('md')]: {
    right: '2rem',
    bottom: '1.5rem'
  }
}));

const CoverImgStyle = styled('img')({
  display: 'none',
  zIndex: 8,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  position: 'absolute'
});

// ----------------------------------------------------------------------

ProfileCover.propTypes = {
  myProfile: PropTypes.object
};

export default function ProfileCover({ myProfile }) {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { profileData } = useSelector((state) => state.profile);

  const [profileImg, setProfileImg] = useState(null);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetProfileImg()).then((data) => {
      setProfileImg(data?.data[0]);
    });
  }, [dispatch]);

  const handleEdit = () => {
    // console.log('ASF');
    dispatch(handleEditProfile(true));
  };

  // async function getBase64(file) {
  //   return new Promise((resolve, reject) => {
  //     const reader = new FileReader();
  //     reader.readAsDataURL(file);
  //     reader.onload = () => {
  //       resolve(reader.result);
  //     };
  //     reader.onerror = reject;
  //   });
  // }

  const handleProfileImg = (e) => {
    const [file] = e.target.files;
    setProfileImg(URL.createObjectURL(file));
    dispatch(
      UploadrofileImg({
        file
      })
    );

    // getBase64(file)
    //   .then((res) => {
    //   })
    //   .catch((err) => console.log(err));
  };

  return (
    <>
      <RootStyle>
        <CoverImgStyle alt="profile cover" src={`${myProfile?.cover}` || `/static/mock-images/covers/cover_18.jpg`} />
        <InfoStyle>
          <Box
            sx={{
              position: 'relative',
              mx: 'auto',
              borderWidth: 2,
              width: 150,
              height: 150
            }}
          >
            <MyAvatar
              sx={{
                mx: 'auto',
                borderWidth: 2,
                width: 150,
                height: 150
              }}
              // src="/static/mock-images/avatars/avatar_default.jpg"
              src={profileImg || ''}
            />
            <IconButton
              component="label"
              sx={{
                position: 'absolute',
                left: '0',
                top: '0',
                backgroundColor: '#e9e9e9',
                ':hover': {
                  backgroundColor: '#e9e9e9'
                }
              }}
              onChange={(e) => handleProfileImg(e)}
            >
              <AddAPhotoOutlinedIcon />
              <input type="file" hidden />
            </IconButton>
          </Box>
          <Box
            sx={{
              ml: { md: 3 },
              mt: { xs: 1, md: 5.5 },
              textAlign: { xs: 'center', md: 'left' }
            }}
          >
            <Typography variant="h4">{`${profileData?.firstname || ''} ${profileData?.surname || ''}`}</Typography>
            <Typography sx={{ opacity: 0.72 }}>{profileData?.job_title || ''}</Typography>
          </Box>
        </InfoStyle>
        <EditProfile variant="contained" size="medium" type="button" onClick={() => handleEdit()}>
          Edit
        </EditProfile>
      </RootStyle>
    </>
  );
}
