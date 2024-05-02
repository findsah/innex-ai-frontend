import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import React, { useCallback } from 'react';
import { Form, FormikProvider, useFormik } from 'formik';
import { Grid, styled, Select, InputLabel, FormControl, MenuItem, OutlinedInput, Divider } from '@mui/material';
// ----------------------------------------------------------------------

const GENDER_OPTION = ['Men', 'Women', 'Kids'];

const RootStyle = styled('div')(({ theme }) => ({
  [theme.breakpoints.up('lg')]: {
    flexShrink: 0,
    transition: theme.transitions.create('width', {
      duration: theme.transitions.duration.complex
    })
  }
}));

const ChatSelectStyle = styled(FormControl)(({ theme }) => ({
  '.MuiOutlinedInput-notchedOutline': {
    border: 'none'
  },
  '.MuiOutlinedInput-root': {
    backgroundColor: '#F5F5F5',
    borderRadius: '5rem'
  }
}));

// ----------------------------------------------------------------------

ChatFilters.propTypes = {
  isEdit: PropTypes.bool,
  currentFilter: PropTypes.object
};

export default function ChatFilters({ currentFilter }) {
  const navigate = useNavigate();

  const NewProductSchema = Yup.object().shape({
    name: Yup.string().required('Name is required'),
    description: Yup.string().required('Description is required')
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      category: currentFilter?.category || '',
      description: currentFilter?.description || ''
    },
    validationSchema: NewProductSchema,
    onSubmit: async (values, { setSubmitting, resetForm, setErrors }) => {
      console.log(values);
    }
  });

  const { errors, values, touched, handleSubmit, isSubmitting, setFieldValue, getFieldProps } = formik;
  return (
    <RootStyle>
      <FormikProvider value={formik}>
        <Form noValidate autoComplete="off" onSubmit={handleSubmit}>
          <Grid
            container
            spacing={3}
            sx={{
              // paddingTop: '30px',
              paddingLeft: '20px',
              paddingRight: '20px',
              paddingBottom: '22px'
            }}
          >
            <Grid item xs={12} md={3}>
              <ChatSelectStyle fullWidth size="small">
                <Select
                  size="small"
                  displayEmpty
                  {...getFieldProps('category')}
                  value={values.category}
                  input={<OutlinedInput />}
                  inputProps={{ 'aria-label': 'Without label' }}
                >
                  <MenuItem disabled value="">
                    Source Category
                  </MenuItem>
                  {GENDER_OPTION?.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </ChatSelectStyle>
            </Grid>
            <Grid item xs={12} md={3}>
              <ChatSelectStyle fullWidth size="small">
                <Select
                  size="small"
                  displayEmpty
                  {...getFieldProps('category')}
                  value={values.category}
                  input={<OutlinedInput />}
                  inputProps={{ 'aria-label': 'Without label' }}
                >
                  <MenuItem disabled value="">
                    Domain
                  </MenuItem>
                  {GENDER_OPTION?.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </ChatSelectStyle>
            </Grid>
            <Grid item xs={12} md={3}>
              <ChatSelectStyle fullWidth size="small">
                <Select
                  size="small"
                  displayEmpty
                  {...getFieldProps('category')}
                  value={values.category}
                  input={<OutlinedInput />}
                  inputProps={{ 'aria-label': 'Without label' }}
                >
                  <MenuItem disabled value="">
                    Sub-Domain
                  </MenuItem>
                  {GENDER_OPTION?.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </ChatSelectStyle>
            </Grid>
            <Grid item xs={12} md={3}>
              <ChatSelectStyle fullWidth size="small">
                <Select
                  size="small"
                  displayEmpty
                  {...getFieldProps('category')}
                  value={values.category}
                  input={<OutlinedInput />}
                  inputProps={{ 'aria-label': 'Without label' }}
                >
                  <MenuItem disabled value="">
                    Document
                  </MenuItem>
                  {GENDER_OPTION?.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </ChatSelectStyle>
            </Grid>
          </Grid>
          <Divider />
        </Form>
      </FormikProvider>
    </RootStyle>
  );
}
