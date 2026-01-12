/* eslint-disable jsx-a11y/anchor-is-valid */
import { useFormik } from 'formik'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import * as Yup from 'yup'
import { useChangePasswordMutation } from '../../../../../../services/authApi'


const passwordFormValidationSchema = Yup.object().shape({
  currentPassword: Yup.string()
    .min(8, 'Minimum 8 symbols')
    .max(16, 'Maximum 16 symbols')
    .test('uppercase', 'Password must contain at least one capital letter', (value) => {
      return /[A-Z]/.test(value || '');
    })
    .test('specialCharacter', 'Password must contain at least one special character', (value) => {
      return /[\W_]/.test(value || '');
    })
    .test('number', 'Password must contain at least one number', (value) => {
      return /[0-9]/.test(value || '');
    })
    .test('lowercase', 'Password must contain at least one lowercase letter', (value) => {
      return /[a-z]/.test(value || '');
    })
    .required('Password is required'),
  password: Yup.string()
    .min(8, 'Minimum 8 symbols')
    .max(16, 'Maximum 16 symbols')
    .test('uppercase', 'Password must contain at least one capital letter', (value) => {
      return /[A-Z]/.test(value || '');
    })
    .test('specialCharacter', 'Password must contain at least one special character', (value) => {
      return /[\W_]/.test(value || '');
    })
    .test('number', 'Password must contain at least one number', (value) => {
      return /[0-9]/.test(value || '');
    })
    .test('lowercase', 'Password must contain at least one lowercase letter', (value) => {
      return /[a-z]/.test(value || '');
    })
    .required('Password is required')
    .when(['currentPassword'], {
      is: (currentPassword:any, schema:any) => currentPassword && currentPassword.length > 0,
      then: Yup.string().notOneOf([Yup.ref('currentPassword')], "New password must be different from the current password"),
    }),
  passwordConfirmation: Yup.string()
    .required('Password confirmation is required')
    .when('password', {
      is: (val: string) => (val && val.length > 0 ? true : false),
      then: Yup.string().oneOf([Yup.ref('password')], "New Password and Confirm Password didn't match"),
    }),
})

const SignInMethod: React.FC = () => {
  const [showPasswordForm, setPasswordForm] = useState<boolean>(false)
  const [showPassword, setShowPassword] = useState(true)
  const [showNewPassword, setShowNewPassword] = useState(true)
  const [showConfirmPassword, setShowConfirmPassword] = useState(true)



  const initialValues = {
    currentPassword: "",
    password: "",
    passwordConfirmation: "",
  }

  const [changePassword, {
    isError,
    isSuccess,
    error,
    isLoading: changePasswordIsLoading },] = useChangePasswordMutation();

  // const { token } = useAppSelector(selectAuth);

  const formik2 = useFormik({
    initialValues,
    validationSchema: passwordFormValidationSchema,
    onSubmit: (values,{ resetForm }) => {
      changePassword({ ...values })
      resetForm();
    }
  })

  useEffect(() => {
    if (isSuccess) {
      toast.success('Password Updated Successfully');
    }
  }, [isSuccess]);
  useEffect(() => {
    if (isError && error) {
      let errorMessage: string = 'Something went wrong';

      if ('data' in error && error.data && typeof error.data === 'object' && 'message' in error.data) {
        errorMessage = (error.data as { message: string }).message;
      }
      toast.error(errorMessage);
    }
  }, [isError, error]);

  return (
    <div className='card mb-5 mb-xl-10 h-100'>
      <div
        className='card-header border-0 cursor-pointer'
        role='button'
        data-bs-toggle='collapse'
        data-bs-target='#kt_account_signin_method'
      >
        <div className='card-title m-0'>
          <h3 className='fw-bold m-0'>Change Password</h3>
        </div>
      </div>

      <div id='kt_account_signin_method' className='collapse show'>
        <div className='card-body border-top p-9 min-h-250px'>
          <div className='d-flex flex-wrap align-items-center mb-10'>
            <div id='kt_signin_password' className={' ' + (showPasswordForm && 'd-none')}>
              <div className='fs-6 fw-bold mb-1'>Password</div>
              <div className='fw-semibold text-gray-600'>************</div>
            </div>

            <div
              id='kt_signin_password_edit'
              className={'flex-row-fluid ' + (!showPasswordForm && 'd-none')}
            >
              <form
                onSubmit={formik2.handleSubmit}
                id='kt_signin_change_password'
                className='form'
                noValidate
              >
                <div className='row mb-1'>
                  <div className='col-lg-6 col-xl-4'>
                    <div className='fv-row mb-5'>
                      <label htmlFor='currentpassword' className='form-label fs-6 fw-bold mb-3 required'>
                        Current Password
                      </label>
                      <input
                        type={showPassword ? "password" : "text"}
                        className='form-control form-control-lg form-control-solid '
                        id='currentpassword'
                        placeholder='Enter Current Password'
                        {...formik2.getFieldProps('currentPassword')}
                      />
                      <div style={{ float: "right" }}>
                        <i className={`fa ${showPassword ? "fa-eye" : "fa-eye-slash"} position-absolute`}
                          style={{ marginLeft: "-30px", marginTop: "-24px", cursor: "pointer" }}
                          onClick={() => setShowPassword(!showPassword)}></i>
                      </div>
                      {formik2.touched.currentPassword && formik2.errors.currentPassword && (
                        <div className='fv-plugins-message-container'>
                          <div className='fv-help-block'>{formik2.errors.currentPassword}</div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className='col-lg-6 col-xl-4'>
                    <div className='fv-row mb-5'>
                      <label htmlFor='newpassword' className='form-label fs-6 fw-bold mb-3 required'>
                        New Password
                      </label>
                      <input
                        type={showNewPassword ? "password" : "text"}
                        className='form-control form-control-lg form-control-solid '
                        id='newpassword'
                        placeholder='Enter New Password'
                        {...formik2.getFieldProps('password')}
                      />
                      <div style={{ float: "right" }}>
                        <i className={`fa ${showNewPassword ? "fa-eye" : "fa-eye-slash"} position-absolute`}
                          style={{ marginLeft: "-30px", marginTop: "-24px", cursor: "pointer" }}
                          onClick={() => setShowNewPassword(!showNewPassword)}></i>
                      </div>
                      {formik2.touched.password && formik2.errors.password && (
                        <div className='fv-plugins-message-container'>
                          <div className='fv-help-block'>{formik2.errors.password}</div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className='col-lg-6 col-xl-4'>
                    <div className='fv-row mb-5'>
                      <label htmlFor='confirmpassword' className='form-label fs-6 fw-bold mb-3 required'>
                        Confirm New Password
                      </label>
                      <input
                        type={showConfirmPassword ? "password" : "text"}
                        className='form-control form-control-lg form-control-solid '
                        id='confirmpassword'
                        placeholder='Enter Confirm Password'
                        {...formik2.getFieldProps('passwordConfirmation')}
                      />
                      <div style={{ float: "right" }}>
                        <i className={`fa ${showConfirmPassword ? "fa-eye" : "fa-eye-slash"} position-absolute`}
                          style={{ marginLeft: "-30px", marginTop: "-24px", cursor: "pointer" }}
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}></i>
                      </div>
                      {formik2.touched.passwordConfirmation && formik2.errors.passwordConfirmation && (
                        <div className='fv-plugins-message-container'>
                          <div className='fv-help-block'>{formik2.errors.passwordConfirmation}</div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className='form-text mb-5'>
                  Password must be at least 8 character and contain symbols
                </div>

                <div className='d-flex justify-content-end'>
                  <button
                    id='kt_password_submit'
                    type='submit'
                    className='btn btn-primary me-2 px-6'
                    disabled={changePasswordIsLoading}
                  >
                    {!changePasswordIsLoading && 'Update Password'}
                    {changePasswordIsLoading && (
                      <span className='indicator-progress' style={{ display: 'block' }}>
                        Please wait...{' '}
                        <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => {
                      setPasswordForm(false)
                    }}
                    id='kt_password_cancel'
                    type='button'
                    className='btn btn-color-gray-400 btn-active-light-primary px-6'
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>

            <div
              id='kt_signin_password_button'
              className={'ms-auto ' + (showPasswordForm && 'd-none')}
            >
              <button
                onClick={() => {
                  setPasswordForm(true)
                }}
                className='btn btn-light btn-active-light-primary'
              >
               Change Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export { SignInMethod }

