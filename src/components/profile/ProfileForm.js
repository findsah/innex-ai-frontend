import * as Yup from 'yup';
import { useEffect, useState } from 'react';
import { useFormik, Form, FormikProvider } from 'formik';
// material
import {
  TextField,
  Button,
  Grid,
  Container,
  Select,
  MenuItem,
  Checkbox,
  FormControl,
  InputLabel,
  FormControlLabel
} from '@mui/material';
import { LoadingButton } from '@mui/lab';
// routes
import { useSelector } from 'react-redux';
// hooks
import useIsMountedRef from '../../hooks/useIsMountedRef';
import ProfileDeleteModel from './ProfileDeleteModel';
import ProfilePasswordConfirmation from './ProfilePasswordConfirmation';
//

// ----------------------------------------------------------------------

const AREA_EXPERT_LIST = [
  'Decontamination',
  'Medical gases',
  'Heating & ventilation systems',
  'Water systems',
  'Fire safety',
  'Electrical services',
  'Environment & sustainability',
  'Specialist services',
  'Capital Projects',
  'Clinical Engineering',
  'Health & Safety',
  'Portering',
  'Linen & Laundry',
  'Parking',
  'Cleaning',
  'Security',
  'Project Management'
];

export default function ProfileForm() {
  const isMountedRef = useIsMountedRef();
  const { isEditMode, profileData } = useSelector((state) => state.profile);

  const [isOpen, setOpen] = useState(false);
  const [isConfirm, setConfirm] = useState(false);
  const [dataObj, setDataObj] = useState({
    firstName: profileData?.firstname || '',
    lastName: profileData?.surname || '',
    jobTitle: profileData?.job_title || '',
    email: profileData?.email || '',
    agreement: profileData?.agreement || false,
    areas_of_interest: (profileData?.areas_of_interest && profileData?.areas_of_interest[0]) || '',
    password: ''
  });

  const ProfileSchema = Yup.object().shape({
    firstName: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('First name required'),
    lastName: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('Last name required'),
    jobTitle: Yup.string().min(2, 'Too Short!').max(50, 'Too Long!').required('Job title name required'),
    email: Yup.string().email('Email must be a valid email address').required('Email is required'),
    agreement: Yup.boolean(),
    areas_of_interest: Yup.string(),
    password: Yup.string()
  });
  // .oneOf([true], 'You must agree to the terms and conditions')

  const formik = useFormik({
    initialValues: {
      firstName: profileData?.firstname || '',
      lastName: profileData?.surname || '',
      jobTitle: profileData?.job_title || '',
      email: profileData?.email || '',
      agreement: profileData?.agreement || false,
      areas_of_interest: (profileData?.areas_of_interest && profileData?.areas_of_interest[0]) || '',
      password: ''
    },
    validationSchema: ProfileSchema,
    onSubmit: async (values, { setSubmitting }) => {
      const body = {
        firstname: values.firstName,
        surname: values.lastName,
        new_email: values.email,
        job_title: values.jobTitle,
        areas_of_interest: [values.areas_of_interest || ''],
        agreement: values.agreement,
        password: values.password || ''
      };
      setDataObj(body);
      setConfirm(true);
      if (isMountedRef.current) {
        setSubmitting(false);
      }
    }
  });

  const { errors, touched, handleSubmit, isSubmitting, getFieldProps, setValues, setFieldValue } = formik;

  useEffect(() => {
    if (profileData) {
      setFieldValue('firstName', profileData?.firstname);
      setFieldValue('lastName', profileData?.surname);
      setFieldValue('jobTitle', profileData?.job_title);
      setFieldValue('email', profileData?.email);
      setFieldValue('agreement', profileData?.agreement);
      setFieldValue('areas_of_interest', (profileData?.areas_of_interest && profileData?.areas_of_interest[0]) || '');
    }
  }, [profileData, setFieldValue]);

  return (
    <>
      <Container>
        <FormikProvider value={formik}>
          <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  focused
                  label="First name"
                  disabled={!isEditMode}
                  // InputProps={{ readOnly: !isEditMode }}
                  {...getFieldProps('firstName')}
                  error={Boolean(touched.firstName && errors.firstName)}
                  helperText={touched.firstName && errors.firstName}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  focused
                  label="Last name"
                  disabled={!isEditMode}
                  // InputProps={{ readOnly: !isEditMode }}
                  {...getFieldProps('lastName')}
                  error={Boolean(touched.lastName && errors.lastName)}
                  helperText={touched.lastName && errors.lastName}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  focused
                  autoComplete="username"
                  type="email"
                  label="Email"
                  disabled={!isEditMode}
                  // InputProps={{ readOnly: !isEditMode }}
                  {...getFieldProps('email')}
                  error={Boolean(touched.email && errors.email)}
                  helperText={touched.email && errors.email}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  focused
                  label="Job Title"
                  disabled={!isEditMode}
                  // InputProps={{ readOnly: !isEditMode }}
                  {...getFieldProps('jobTitle')}
                  error={Boolean(touched.jobTitle && errors.jobTitle)}
                  helperText={touched.jobTitle && errors.jobTitle}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <FormControl fullWidth focused>
                  <InputLabel id="Select expert areas">Select expert areas</InputLabel>
                  <Select
                    labelId="Select expert areas"
                    id="Select expert areas"
                    label="Select expert areas"
                    disabled={!isEditMode}
                    // InputProps={{ readOnly: !isEditMode }}
                    {...getFieldProps('areas_of_interest')}
                    // value={values.category}
                    // onChange={(e) => handleChange(e, 'Source Category', 'category')}
                  >
                    <MenuItem disabled value="">
                      Select expert areas
                    </MenuItem>
                    {AREA_EXPERT_LIST?.map((item) => (
                      <MenuItem key={item} value={item}>
                        {item}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid
                item
                xs={12}
                sx={{
                  display: 'flex',
                  justifyContent: 'flex-start',
                  alignItems: 'center'
                }}
              >
                <FormControlLabel
                  {...getFieldProps('agreement')}
                  error={Boolean(touched.agreement && errors.agreement)}
                  helperText={touched.agreement && errors.agreement}
                  disabled={!isEditMode}
                  control={
                    <Checkbox
                      sx={{
                        color: touched.agreement && errors.agreement ? 'red' : 'inherit'
                      }}
                    />
                  }
                  label="Agree to be contacted via Email by Other Users?"
                />
              </Grid>

              <Grid
                item
                xs={12}
                md={6}
                sx={{
                  display: { xs: 'block', md: 'flex' },
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                  marginBottom: '4rem'
                }}
              >
                <LoadingButton
                  size="large"
                  disabled={!isEditMode}
                  sx={{
                    background: 'linear-gradient(332.37deg, #47CCBB -12.09%, #194D92 81.83%)',
                    borderRadius: '28px',
                    fontSize: '1rem',
                    fontWeight: 'normal',
                    boxShadow: 'none',
                    marginRight: { md: '1rem' },
                    marginBottom: { xs: '1rem', md: '0' },
                    width: { xs: '100%', md: 'auto' },
                    textTransform: 'math-auto'
                  }}
                  type="submit"
                  variant="contained"
                  loading={isSubmitting}
                >
                  Confirm changes and save
                </LoadingButton>
                <Button
                  variant="outlined"
                  size="large"
                  type="button"
                  sx={{
                    borderRadius: '28px',
                    fontSize: '1rem',
                    fontWeight: 'normal',
                    boxShadow: 'none',
                    width: { xs: '100%', md: 'auto' },
                    textTransform: 'math-auto'
                  }}
                  onClick={() => setOpen(true)}
                >
                  Delete account
                </Button>
              </Grid>
            </Grid>
          </Form>
        </FormikProvider>
      </Container>
      {isConfirm && (
        <ProfilePasswordConfirmation open={isConfirm} onClose={() => setConfirm(false)} dataObj={dataObj} />
      )}
      {isOpen && <ProfileDeleteModel open={isOpen} onClose={() => setOpen(false)} />}
    </>
  );
}
