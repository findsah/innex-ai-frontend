import * as Yup from 'yup';
import PropTypes from 'prop-types';
// material
import { styled, Box, Typography, Button, Icon, TextField, InputAdornment, IconButton } from '@mui/material';
import eyeFill from '@iconify/icons-eva/eye-fill';
import closeFill from '@iconify/icons-eva/close-fill';
import eyeOffFill from '@iconify/icons-eva/eye-off-fill';
import { useFormik, Form, FormikProvider } from 'formik';
import { useDispatch } from 'react-redux';
import { useSnackbar } from 'notistack';
import { useState } from 'react';
import { DialogAnimate } from '../animate';
import useIsMountedRef from '../../hooks/useIsMountedRef';
import { MIconButton } from '../@material-extend';
import { UpdateProfile, handleEditProfile } from '../../redux/slices/profile';

// ---------------------------------------

const RootStyle = styled('div')(({ theme }) => ({
  paddingLeft: '20px',
  paddingRight: '20px',
  paddingTop: '20px',
  paddingBottom: '20px',
  backgroundColor: '#F6F6F6',
  '.footerStyle': {
    display: 'flex',
    marginTop: '1rem',
    justifyContent: 'space-between',
    alignItems: 'center',
    [theme.breakpoints.down('md')]: {
      flexDirection: 'column-reverse'
    },
    '.cancelBtnStyle': {
      borderRadius: '28px',
      fontSize: '1rem',
      fontWeight: 'normal',
      boxShadow: 'none',
      [theme.breakpoints.down('md')]: {
        width: '100%'
      }
    },
    '.continueBtnStyle': {
      borderRadius: '28px',
      fontSize: '1rem',
      fontWeight: 'normal',
      boxShadow: 'none',
      background: 'linear-gradient(332.37deg, #47CCBB -12.09%, #194D92 81.83%)',
      [theme.breakpoints.down('md')]: {
        width: '100%',
        marginBottom: '10px'
      }
    }
  },
  '.headStyle': {
    fontWeight: 'bold',
    fontSize: '1.5rem'
  }
}));

ProfilePasswordConfirmation.propTypes = {
  open: PropTypes.bool,
  onClose: PropTypes.func,
  dataObj: PropTypes.object
};

export default function ProfilePasswordConfirmation({ open, onClose, dataObj }) {
  const dispatch = useDispatch();
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
  const isMountedRef = useIsMountedRef();

  const [showPassword, setShowPassword] = useState(false);

  const DeleteModelSchema = Yup.object().shape({
    password: Yup.string().required('Password is required')
  });

  const formik = useFormik({
    initialValues: {
      password: ''
    },
    validationSchema: DeleteModelSchema,
    onSubmit: async (values, { setErrors, setSubmitting, resetForm }) => {
      try {
        const body = {
          firstname: dataObj.firstname,
          surname: dataObj.surname,
          new_email: dataObj.new_email,
          job_title: dataObj.job_title,
          areas_of_interest: dataObj.areas_of_interest || '',
          agreement: dataObj.agreement,
          password: values.password || ''
        };
        dispatch(UpdateProfile(body)).then((data) => {
          enqueueSnackbar(data?.detail ? data?.detail : 'Profile Updated Successfully', {
            variant: data?.detail ? 'error' : 'success',
            action: (key) => (
              <MIconButton size="small" onClick={() => closeSnackbar(key)}>
                <Icon icon={closeFill} />
              </MIconButton>
            )
          });
          if (!data?.detail) {
            onClose();
            dispatch(handleEditProfile(false));
            if (isMountedRef.current) {
              setSubmitting(false);
            }
          }
        });
      } catch (error) {
        console.error(error);
        resetForm();
        if (isMountedRef.current) {
          setSubmitting(false);
          setErrors({ afterSubmit: error.message });
        }
      }
    }
  });

  const { errors, touched, handleSubmit, getFieldProps } = formik;

  const handleShowPassword = () => {
    setShowPassword((show) => !show);
  };

  return (
    <>
      <DialogAnimate open={open} onClose={onClose}>
        <FormikProvider value={formik}>
          <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
            <RootStyle>
              <Box>
                <Typography className="headStyle">Update Account?</Typography>
                <Typography sx={{ mt: '1rem', mb: '1rem' }}>
                  To update account details, please enter password.
                </Typography>
              </Box>
              <TextField
                fullWidth
                autoComplete="current-password"
                type={showPassword ? 'text' : 'password'}
                label="Password"
                {...getFieldProps('password')}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={handleShowPassword} edge="end">
                        <Icon icon={showPassword ? eyeFill : eyeOffFill} />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
                error={Boolean(touched.password && errors.password)}
                helperText={touched.password && errors.password}
              />
              <Box className="footerStyle">
                <Button variant="outlined" type="button" className="cancelBtnStyle" onClick={onClose}>
                  Cancel
                </Button>
                <Button variant="contained" type="submit" className="continueBtnStyle">
                  Continue
                </Button>
              </Box>
            </RootStyle>
          </Form>
        </FormikProvider>
      </DialogAnimate>
    </>
  );
}
