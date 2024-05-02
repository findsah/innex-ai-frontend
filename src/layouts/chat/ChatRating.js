import * as Yup from 'yup';
import PropTypes from 'prop-types';
// material
import { styled, Box, Typography, IconButton, Button, FormControl, OutlinedInput } from '@mui/material';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { useState } from 'react';
import { useFormik, Form, FormikProvider } from 'formik';
import { useDispatch } from 'react-redux';
import { DialogAnimate } from '../../components/animate';
import useIsMountedRef from '../../hooks/useIsMountedRef';
import { sendFeedBack } from '../../redux/slices/chat';

// ---------------------------------------

const ChatRatingStyle = styled('div')(({ theme }) => ({
  paddingLeft: '20px',
  paddingRight: '20px',
  paddingTop: '20px',
  paddingBottom: '20px',
  backgroundColor: '#F6F6F6',
  '.btnStyle': {
    borderRadius: '28px',
    fontSize: '12px',
    fontWeight: 'normal',
    marginRight: '5px',
    boxShadow: 'none'
  }
}));

const ChatInputStyle = styled(FormControl)(({ theme }) => ({
  borderRadius: '5rem',
  marginTop: '1.5rem',
  marginBottom: '1.5rem'
}));

ChatRating.propTypes = {
  open: PropTypes.bool,
  onClose: PropTypes.func,
  setIsSubmit: PropTypes.bool,
  thumbType: PropTypes.string
};

export default function ChatRating({ open, onClose, setIsSubmit, thumbType }) {
  const dispatch = useDispatch();
  const isMountedRef = useIsMountedRef();
  const [selected, setSelected] = useState([]);

  const RatingSchema = Yup.object().shape({
    search: Yup.string(),
    isCorrect: false,
    isEasy: false,
    isComplete: false
  });

  const formik = useFormik({
    initialValues: {
      search: '',
      isCorrect: false,
      isEasy: false,
      isComplete: false
    },
    validationSchema: RatingSchema,
    onSubmit: async (values, { setErrors, setSubmitting, resetForm }) => {
      try {
        dispatch(
          sendFeedBack({
            message: values.search,
            rating: thumbType === 'up' ? 2 : 1
          })
        );
        setIsSubmit(true);
        resetForm();
        onClose();
        setSelected([]);
        if (isMountedRef.current) {
          setSubmitting(false);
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

  const { errors, touched, values, isSubmitting, handleSubmit, getFieldProps, setFieldValue, resetForm } = formik;

  const handleBtnValue = (value) => {
    const isvalue = selected?.find((i) => i === value);
    if (isvalue) {
      const fArr = selected?.filter((i) => i !== value);
      setSelected(fArr);
      setFieldValue('search', fArr?.toString());
    } else {
      setSelected([...selected, value]);
      setFieldValue('search', [...selected, value]?.toString());
    }
    if (value === 'Correct' || value === 'Incomplete Reference') {
      setFieldValue('isCorrect', !values?.isCorrect);
    } else if (value === 'Easy to understand' || value === 'Wrong Answer') {
      setFieldValue('isEasy', !values?.isEasy);
    } else {
      setFieldValue('isComplete', !values?.isComplete);
    }
  };

  const ThumbUpContent = (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center'
      }}
    >
      <Button
        variant={values?.isCorrect ? 'contained' : 'outlined'}
        className="btnStyle"
        type="button"
        sx={{
          ...(values.isCorrect && {
            borderColor: '#0e8fa9 !important'
          })
        }}
        onClick={() => handleBtnValue('Correct')}
      >
        Correct
      </Button>
      <Button
        variant={values?.isEasy ? 'contained' : 'outlined'}
        className="btnStyle"
        type="button"
        sx={{
          ...(values.isEasy && {
            borderColor: '#0e8fa9 !important'
          })
        }}
        onClick={() => handleBtnValue('Easy to understand')}
      >
        Easy to understand
      </Button>
      <Button
        variant={values?.isComplete ? 'contained' : 'outlined'}
        className="btnStyle"
        type="button"
        sx={{
          ...(values.isComplete && {
            borderColor: '#0e8fa9 !important'
          })
        }}
        onClick={() => handleBtnValue('Complete references')}
      >
        Complete references
      </Button>
    </Box>
  );

  const ThumbDownContent = (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center'
      }}
    >
      <Button
        variant={values?.isCorrect ? 'contained' : 'outlined'}
        className="btnStyle"
        type="button"
        onClick={() => handleBtnValue('Incomplete Reference')}
      >
        Incomplete Reference
      </Button>
      <Button
        variant={values?.isEasy ? 'contained' : 'outlined'}
        className="btnStyle"
        type="button"
        onClick={() => handleBtnValue('Wrong Answer')}
      >
        Wrong Answer
      </Button>
      <Button
        variant={values?.isComplete ? 'contained' : 'outlined'}
        className="btnStyle"
        type="button"
        onClick={() => handleBtnValue('Not Helpful')}
      >
        Not Helpful
      </Button>
    </Box>
  );

  return (
    <>
      <DialogAnimate
        open={open}
        onClose={() => {
          onClose();
          resetForm();
          setSelected([]);
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingLeft: '20px',
            paddingTop: '5px'
          }}
        >
          <Typography>Why did you choose this rating?</Typography>
          <IconButton
            onClick={() => {
              onClose();
              resetForm();
              setSelected([]);
            }}
          >
            <CancelOutlinedIcon />
          </IconButton>
        </Box>
        <ChatRatingStyle>
          {thumbType === 'up' ? ThumbUpContent : ThumbDownContent}
          <FormikProvider value={formik}>
            <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
              <ChatInputStyle fullWidth variant="outlined">
                <OutlinedInput
                  id="outlined-adornment"
                  focused
                  placeholder="Provide additional feedback"
                  {...getFieldProps('search')}
                  inputProps={{ 'aria-label': 'Without label' }}
                  error={Boolean(touched.search && errors.search)}
                  helperText={touched.search && errors.search}
                />
              </ChatInputStyle>
              <Button
                variant="contained"
                type="submit"
                sx={{
                  borderRadius: '28px',
                  fontSize: '1rem',
                  fontWeight: 'normal',
                  boxShadow: 'none',
                  background: 'linear-gradient(332.37deg, #47CCBB -12.09%, #194D92 81.83%)'
                }}
              >
                Submit
              </Button>
            </Form>
          </FormikProvider>
        </ChatRatingStyle>
      </DialogAnimate>
    </>
  );
}
