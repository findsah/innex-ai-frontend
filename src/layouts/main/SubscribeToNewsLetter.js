import * as Yup from 'yup';
// material
import {
  styled,
  Box,
  Typography,
  Button,
  Icon,
  TextField,
  InputAdornment,
  IconButton,
  FormControl,
  OutlinedInput
} from '@mui/material';
import eyeFill from '@iconify/icons-eva/eye-fill';
import eyeOffFill from '@iconify/icons-eva/eye-off-fill';
import { useFormik, Form, FormikProvider } from 'formik';
import { useDispatch } from 'react-redux';
import { useSnackbar } from 'notistack';
import { useState } from 'react';
import useIsMountedRef from '../../hooks/useIsMountedRef';

// ---------------------------------------

const ChatInputStyle = styled(FormControl)(({ theme }) => ({
  border: '1px solid #0e8fa9',
  //   border: '1px solid transparent',
  //   borderImage: 'linear-gradient(332.37deg, #47CCBB -12.09%, #194D92 81.83%)',
  //   borderImageSlice: 1,
  //   backgroundClip: 'padding-box',
  borderRadius: '5rem',
  '.MuiOutlinedInput-notchedOutline': {
    border: 'none'
  },
  '.MuiOutlinedInput-root': {
    // backgroundColor: '#fff',
    borderRadius: '5rem'
  },
  '.MuiOutlinedInput-input': {
    padding: '14.5px 14px'
  },
  '.continueBtnStyle': {
    borderRadius: '28px',
    fontSize: '1rem',
    fontWeight: 'normal',
    boxShadow: 'none',
    background: 'linear-gradient(332.37deg, #47CCBB -12.09%, #194D92 81.83%)',
    [theme.breakpoints.down('md')]: {
      width: '100%'
      //   marginBottom: '10px'
    }
  }
}));

SubscribeToNewsLetter.propTypes = {};

export default function SubscribeToNewsLetter() {
  const dispatch = useDispatch();
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
  const isMountedRef = useIsMountedRef();

  const DeleteModelSchema = Yup.object().shape({
    email: Yup.string().email('Email must be a valid email address').required('Email is required')
  });

  const formik = useFormik({
    initialValues: {
      password: ''
    },
    validationSchema: DeleteModelSchema,
    onSubmit: async (values, { setErrors, setSubmitting, resetForm }) => {
      try {
        const body = {
          email: ''
        };
        // dispatch(UpdateProfile(body)).then((data) => {
        //   enqueueSnackbar(data?.detail ? data?.detail : 'Profile Updated Successfully', {
        //     variant: data?.detail ? 'error' : 'success',
        //     action: (key) => (
        //       <MIconButton size="small" onClick={() => closeSnackbar(key)}>
        //         <Icon icon={closeFill} />
        //       </MIconButton>
        //     )
        //   });
        //   if (!data?.detail) {
        //     dispatch(handleEditProfile(false));
        //     if (isMountedRef.current) {
        //       setSubmitting(false);
        //     }
        //   }
        // });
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

  return (
    <>
      <FormikProvider value={formik}>
        <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
          <ChatInputStyle fullWidth variant="outlined">
            <OutlinedInput
              id="outlined-adornment"
              focused
              placeholder="Enter email"
              {...getFieldProps('email')}
              endAdornment={
                <InputAdornment position="end">
                  <Button variant="contained" type="submit" className="continueBtnStyle">
                    Subscribe
                  </Button>
                </InputAdornment>
              }
              inputProps={{ 'aria-label': 'Without label' }}
              error={Boolean(touched.email && errors.email)}
              helperText={touched.email && errors.email}
            />
          </ChatInputStyle>
        </Form>
      </FormikProvider>
    </>
  );
}
