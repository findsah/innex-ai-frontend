import * as Yup from 'yup';
import PropTypes from 'prop-types';
import React, { useEffect, useRef } from 'react';
import { Form, FormikProvider, useFormik } from 'formik';
import {
  Grid,
  styled,
  Select,
  FormControl,
  MenuItem,
  OutlinedInput,
  Divider,
  Checkbox,
  ListItemText,
  Box,
  Typography,
  IconButton
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { GetChatFilters, handleChatFilters } from '../../redux/slices/chat';
import { DialogAnimate } from '../../components/animate';
// ----------------------------------------------------------------------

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

ChatFiltersMobileView.propTypes = {
  isEdit: PropTypes.bool,
  currentFilter: PropTypes.object,
  open: PropTypes.bool,
  onClose: PropTypes.func
};

export default function ChatFiltersMobileView({ currentFilter, open, onClose }) {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { CATEGORY_OPTION, DOMAIN_OPTION, SUBDOMAIN_OPTION, DOCUMENT_OPTION } = useSelector((state) => state.chat);

  const FilterSchema = Yup.object().shape({
    category: Yup.array(),
    domain: Yup.array(),
    subDomain: Yup.array(),
    document: Yup.array()
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      category: currentFilter?.category || ['Source Category'],
      domain: currentFilter?.domain || ['Domain'],
      subDomain: currentFilter?.subDomain || ['Sub Domain'],
      document: currentFilter?.document || ['Document']
    },
    validationSchema: FilterSchema
    // onSubmit: async (values, { setSubmitting, resetForm, setErrors }) => {
    //   console.log(values);
    // }
  });

  const { values, handleSubmit, setFieldValue, getFieldProps } = formik;

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = false;
    dispatch(GetChatFilters());
  }, []);

  useEffect(() => {
    dispatch(handleChatFilters(values));
  }, [values, dispatch]);

  const handleChange = (event, placeholder, type) => {
    const {
      target: { value }
    } = event;
    if (typeof value === 'string') {
      setFieldValue(type, value.split(','));
    } else if (value[0] === placeholder) {
      setFieldValue(type, value.slice(1, value.length));
    } else if (value?.length <= 0) {
      setFieldValue(type, [placeholder]);
    } else {
      setFieldValue(type, value);
    }
  };

  return (
    <DialogAnimate open={open} onClose={onClose}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingLeft: '20px',
          paddingTop: '5px'
        }}
      >
        <Typography>Filters:</Typography>
        <IconButton onClick={onClose}>
          <CancelOutlinedIcon />
        </IconButton>
      </Box>
      <RootStyle>
        <FormikProvider value={formik}>
          <Form noValidate autoComplete="off" onSubmit={handleSubmit}>
            <Grid
              container
              spacing={3}
              sx={{
                padding: '20px'
              }}
            >
              <Grid item xs={12} md={3}>
                <ChatSelectStyle fullWidth size="small">
                  <Select
                    size="small"
                    displayEmpty
                    multiple
                    {...getFieldProps('category')}
                    value={values.category}
                    onChange={(e) => handleChange(e, 'Source Category', 'category')}
                    input={<OutlinedInput />}
                    inputProps={{ 'aria-label': 'Without label' }}
                    renderValue={(selected) => selected?.join(', ')}
                  >
                    <MenuItem disabled value="">
                      Source Category
                    </MenuItem>
                    {CATEGORY_OPTION?.map((category) => (
                      <MenuItem key={category} value={category}>
                        <Checkbox checked={values?.category?.indexOf(category) > -1} />
                        <ListItemText primary={category} />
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
                    multiple
                    {...getFieldProps('domain')}
                    value={values.domain}
                    onChange={(e) => handleChange(e, 'Domain', 'domain')}
                    input={<OutlinedInput />}
                    inputProps={{ 'aria-label': 'Without label' }}
                    renderValue={(selected) => selected?.join(', ')}
                  >
                    <MenuItem disabled value="">
                      Domain
                    </MenuItem>
                    {DOMAIN_OPTION?.map((domain) => (
                      <MenuItem key={domain} value={domain}>
                        <Checkbox checked={values?.domain?.indexOf(domain) > -1} />
                        <ListItemText primary={domain} />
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
                    multiple
                    {...getFieldProps('subDomain')}
                    value={values.subDomain}
                    onChange={(e) => handleChange(e, 'Sub Domain', 'subDomain')}
                    input={<OutlinedInput />}
                    inputProps={{ 'aria-label': 'Without label' }}
                    renderValue={(selected) => selected?.join(', ')}
                  >
                    <MenuItem disabled value="">
                      Sub Domain
                    </MenuItem>
                    {SUBDOMAIN_OPTION?.map((subDomain) => (
                      <MenuItem key={subDomain} value={subDomain}>
                        <Checkbox checked={values?.subDomain?.indexOf(subDomain) > -1} />
                        <ListItemText primary={subDomain} />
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
                    multiple
                    {...getFieldProps('document')}
                    value={values.document}
                    onChange={(e) => handleChange(e, 'Document', 'document')}
                    input={<OutlinedInput />}
                    inputProps={{ 'aria-label': 'Without label' }}
                    renderValue={(selected) => selected?.join(', ')}
                  >
                    <MenuItem disabled value="">
                      Document
                    </MenuItem>
                    {DOCUMENT_OPTION?.map((document) => (
                      <MenuItem key={document} value={document}>
                        <Checkbox checked={values?.document?.indexOf(document) > -1} />
                        <ListItemText primary={document} />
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
    </DialogAnimate>
  );
}
