/* eslint-disable jsx-a11y/anchor-has-content */
import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useFormik, Form, FormikProvider } from 'formik';
import React from 'react';
import { styled, Box, Typography, InputAdornment, IconButton, OutlinedInput, FormControl } from '@mui/material';
// hooks
import { useDispatch, useSelector } from 'react-redux';
import useIsMountedRef from '../../hooks/useIsMountedRef';
import { getChatResponse, handleChatCards } from '../../redux/slices/chat';
// ----------------------------------------------------------------------

const RootStyle = styled(Box)(({ theme }) => ({
  position: 'absolute',
  bottom: '0',
  paddingTop: '10px',
  paddingLeft: '20px',
  paddingRight: '20px',
  backgroundColor: '#fff',
  width: '100%',
  [theme.breakpoints.down('lg')]: {
    paddingLeft: '0',
    paddingRight: '0'
  }
}));

const ChatInputStyle = styled(FormControl)(({ theme }) => ({
  border: '10px solid #E0E5EC',
  borderRadius: '5rem',
  '.MuiOutlinedInput-notchedOutline': {
    border: 'none'
  },
  '.MuiOutlinedInput-root': {
    backgroundColor: '#fff',
    borderRadius: '5rem'
  },
  '.sendIconStyle': {
    backgroundColor: '#194D92',
    marginRight: '0px',
    img: {
      width: '22px',
      height: '22px'
    }
  }
}));

const ChatFooterStyle = styled(Typography)(({ theme }) => ({
  fontSize: '12px',
  margin: '0 1rem',
  paddingBottom: '5px',
  paddingTop: '5px',
  [theme.breakpoints.down('lg')]: {
    display: 'none'
  }
}));

// ----------------------------------------------------------------------

ChatSearchInput.propTypes = {
  isEdit: PropTypes.bool
};

export default function ChatSearchInput() {
  const dispatch = useDispatch();
  const isMountedRef = useIsMountedRef();
  const { chatFilters } = useSelector((state) => state.chat);
  const SearchSchema = Yup.object().shape({
    search: Yup.string().required('Enter something...')
  });

  const formik = useFormik({
    initialValues: {
      search: ''
    },
    validationSchema: SearchSchema,
    onSubmit: async (values, { setErrors, setSubmitting, resetForm }) => {
      try {
        dispatch(handleChatCards([]));
        const body = {
          data: { detail: [{ msg: values?.search }] },
          category_filter: chatFilters?.category,
          document_filter: chatFilters?.document,
          domain_filter: chatFilters?.domain,
          reference_filter: chatFilters?.subDomain
        };
        dispatch(getChatResponse(body));
        resetForm();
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

  const { errors, touched, values, isSubmitting, handleSubmit, getFieldProps } = formik;
  return (
    <RootStyle>
      <FormikProvider value={formik}>
        <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
          <ChatInputStyle fullWidth variant="outlined">
            <OutlinedInput
              id="outlined-adornment"
              focused
              placeholder="Ask innex.ai anything..."
              {...getFieldProps('search')}
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label="chat_send_icon"
                    className="sendIconStyle"
                    type="submit"
                    // onClick={handleClickShowPassword}
                    // onMouseDown={handleMouseDownPassword}
                    edge="end"
                  >
                    <img src="/static/chat/chat_send_icon.svg" alt="chat_send_icon" />
                  </IconButton>
                </InputAdornment>
              }
              inputProps={{ 'aria-label': 'Without label' }}
              error={Boolean(touched.search && errors.search)}
              helperText={touched.search && errors.search}
            />
          </ChatInputStyle>
          <ChatFooterStyle>
            innex.ai may display inaccurate info, so double-check its responses and always involve professional
            engineering expertise in decision-making processes.
          </ChatFooterStyle>
        </Form>
      </FormikProvider>
    </RootStyle>
  );
}
