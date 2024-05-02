import * as Yup from 'yup';
import PropTypes from 'prop-types';
// material
import { styled, Box, Typography, Button, FormControl, OutlinedInput, Icon } from '@mui/material';
import { useFormik, Form, FormikProvider } from 'formik';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import closeFill from '@iconify/icons-eva/close-fill';
import { useSnackbar } from 'notistack';
import { DialogAnimate } from '../animate';
import useIsMountedRef from '../../hooks/useIsMountedRef';
import axiosInstance from '../../utils/axios';
import { MIconButton } from '../@material-extend';
import { setSession } from '../../utils/jwt';
import { PATH_CHAT } from '../../routes/paths';

// ---------------------------------------

const RootStyle = styled('div')(({ theme }) => ({
  paddingLeft: '20px',
  paddingRight: '20px',
  paddingTop: '20px',
  paddingBottom: '20px',
  backgroundColor: '#F6F6F6',
  '.footerStyle': {
    display: 'flex',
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
  },
  '.warnStyle': {
    color: 'red',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: 'bold',
    marginBottom: '1rem'
  },
  '.deletemyProjectStyle': {
    fontSize: '1rem',
    fontWeight: 'bold'
  }
}));

const ChatInputStyle = styled(FormControl)(({ theme }) => ({
  borderRadius: '5rem',
  marginBottom: '1.5rem'
}));

ProfileDeleteModel.propTypes = {
  open: PropTypes.bool,
  onClose: PropTypes.func
};

export default function ProfileDeleteModel({ open, onClose }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
  const isMountedRef = useIsMountedRef();

  const DeleteModelSchema = Yup.object().shape({
    deleteText: Yup.string().required()
  });

  const formik = useFormik({
    initialValues: {
      deleteText: ''
    },
    validationSchema: DeleteModelSchema,
    onSubmit: async (values, { setErrors, setSubmitting, resetForm }) => {
      try {
        if (values?.deleteText !== 'delete my account') {
          enqueueSnackbar('Incorrect text.', {
            variant: 'success',
            action: (key) => (
              <MIconButton size="small" onClick={() => closeSnackbar(key)}>
                <Icon icon={closeFill} />
              </MIconButton>
            )
          });
        } else {
          const response = await axiosInstance.post(`delete`);
          console.log(response);
          enqueueSnackbar(response?.data?.message, {
            variant: 'success',
            action: (key) => (
              <MIconButton size="small" onClick={() => closeSnackbar(key)}>
                <Icon icon={closeFill} />
              </MIconButton>
            )
          });
          setSession(null);
          resetForm();
          onClose();
          navigate(PATH_CHAT.root);
          window.location.reload();
          if (isMountedRef.current) {
            setSubmitting(false);
          }
        }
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
      <DialogAnimate open={open} onClose={onClose}>
        <RootStyle>
          <Box>
            <Typography className="headStyle">Delete Account?</Typography>
            <Typography sx={{ mt: '1rem', mb: '1rem' }}>
              This Account will be deleted, along with all of its Searches, Data, Variables, Settings.
            </Typography>
            <Typography className="warnStyle">Warning: This action is not reversible. Please be certain.</Typography>
          </Box>
          <Typography sx={{ fontSize: '14px' }}>
            To verify, type <span className="deletemyProjectStyle">delete my account</span> below:
          </Typography>
          <FormikProvider value={formik}>
            <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
              <ChatInputStyle fullWidth variant="outlined">
                <OutlinedInput
                  id="outlined-adornment"
                  focused
                  {...getFieldProps('deleteText')}
                  inputProps={{ 'aria-label': 'Without label' }}
                  error={Boolean(touched.deleteText && errors.deleteText)}
                  helperText={touched.deleteText && errors.deleteText}
                />
              </ChatInputStyle>
              <Box className="footerStyle">
                <Button variant="outlined" type="button" className="cancelBtnStyle" onClick={onClose}>
                  Cancel
                </Button>
                <Button variant="contained" type="submit" className="continueBtnStyle">
                  Continue
                </Button>
              </Box>
            </Form>
          </FormikProvider>
        </RootStyle>
      </DialogAnimate>
    </>
  );
}
