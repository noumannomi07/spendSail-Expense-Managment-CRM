import { useFormik } from 'formik';
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import SearchSelect from '../../../../../../components/textFields/SearchSelect';
import { constraintConfig } from '../../../../../../constraintConfig';
import { selectAuth } from '../../../../../../features/authSlice';
import { handleSetUser } from '../../../../../../helpers/SetUserHelper';
import { useAppDispatch, useAppSelector } from '../../../../../../hooks';
import { useGetPreferencesQuery, useRenewTokenMutation, useUpdateUserPreferencesMutation } from '../../../../../../services/authApi';
import { useGetAllDistancePreferencesQuery, useGetAllNotificationPreferencesQuery, useGetAllTimeZoneQuery } from '../../../../../../services/GeneralApi';
import tosterKey from '../../../../../localization/toster.json';
import SelectField from '../../../../../../components/textFields/SelectField';
interface NotificationsRootState {
  toast: {
    showToast: boolean;
  };
}

const Notifications: React.FC = () => {
  const { userAccountID, roleID } = useAppSelector(selectAuth);
  // const [userPrefrences, { isLoading, isSuccess, isError, error }] = useUserPrefferencesMutation()
  const [updatePrefrences, { isLoading, isSuccess, isError, error }] = useUpdateUserPreferencesMutation()
  const { data: allNotificationPrefrences } = useGetAllNotificationPreferencesQuery('')
  const { data: allDistancePrefrences } = useGetAllDistancePreferencesQuery('')
  const { data: timeZoneLookUp } = useGetAllTimeZoneQuery('')
  const [tokenRenew, { data: renewToken }] = useRenewTokenMutation();
  const dispatch = useAppDispatch();

  const { data: getPreferences, refetch: getPreferencesRefetch, } = useGetPreferencesQuery({ userAccountId: userAccountID });
  const navigate = useNavigate();


  const initialValues = {
    userAccountId: userAccountID,
    distancePreferences: {
      id: 2,
      title: ''
    },
    notificationPreferences: {
      id: 3,
      title: ''
    },
    timeZone: {
      id: 0,
      title: ''
    }
  }

  useEffect(() => {
    if (userAccountID) {
      if (getPreferences) {
        formik.setValues({
          ...getPreferences.result
        })
      }
    } else {
      formik.setValues({ ...initialValues })
    }
    getPreferencesRefetch();
  }, [userAccountID, getPreferences]);
  const formik = useFormik({
    initialValues,
    onSubmit: async (values, { resetForm }) => {
      if (!formik.values.notificationPreferences.id) {
        toast.error(tosterKey.notificationPreferencesRequired);
      } else if (roleID === constraintConfig.roleID.role5 && !formik.values.distancePreferences.id) {
        toast.error(tosterKey.distancePreferencesRequired);
      } else {
        // Both notification and distance preferences are available, so proceed with update
        await updatePrefrences(values);
      }
    }
  });

  useEffect(() => {
    if (isSuccess) {
      toast.success(tosterKey.preferenceSetSuccessfully);
      navigate('/account/overview');

      const handleSuccess = async () => {
        try {
          // Call tokenRenew with the required argument and unwrap the response
          const renewToken = await tokenRenew({ token: 'renewToken' }).unwrap();

          // Dispatch the response data to the Redux store
          handleSetUser({
            dispatch,
            data: renewToken,
            overrides: {}
          });
        } catch (error) {
          // Handle any errors from the token renewal
          toast.error('Failed to renew token. Please try again.');
        }
      };

      handleSuccess();
    }
  }, [isSuccess, dispatch, navigate, tokenRenew]);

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
    <div className='card mb-5 mb-xl-10'>
      <div
        className='card-header border-0 cursor-pointer'
        role='button'
        data-bs-toggle='collapse'
        data-bs-target='#kt_account_notifications'
        aria-expanded='true'
        aria-controls='kt_account_notifications'
      >
        <div className='card-title m-0'>
          <h3 className='fw-bold m-0'>User Preferences</h3>
        </div>
      </div>

      <div id='kt_account_notifications' className='collapse show'>
        <form className='form' onSubmit={formik.handleSubmit}>
          <div className='card-body border-top px-9 pt-3 pb-4'>
            {/* <div className='table-responsive'> */}
            <table className='table table-row-dashed border-gray-300 align-middle gy-6'>
              <tbody className='fs-6 fw-semibold'>
                <>
                  {/* <tr>
                      <td className='min-w-250px fs-4 fw-bold'>Toaster</td>
                      <td>
                        <Toaster />
                      </td>
                    </tr> */}
                  <tr>
                    <td className='min-w-250px fs-4 fw-bold'>Time Zone</td>
                    <td className='w-200px'>
                      <SearchSelect
                        options={timeZoneLookUp?.result?.map((option: any) => ({
                          label: option?.value,
                          value: option?.id
                        }))}
                        value={
                          formik.values?.timeZone?.id
                            ? {
                              value: formik.values?.timeZone?.id,
                              label: formik.values?.timeZone?.title || '',
                            }
                            : null
                        }
                        onChange={(selectedOption) => {
                          formik.setFieldValue(`timeZone.id`, selectedOption?.value || null);
                          formik.setFieldValue(`timeZone.title`, selectedOption?.label || null);
                        }}
                        placeholder='Select Time Zone'
                      />
                    </td>
                  </tr>
                  <tr>
                    <td className='min-w-250px fs-4 fw-bold'>Notification</td>
                    <td className='w-200px'>
                      <SelectField
                        // className='form-select form-select-solid'
                        {...formik.getFieldProps(`notificationPreferences.id`)}>
                        <option value="">Select Preferences</option>
                        {allNotificationPrefrences?.result.map((option: any, index: any) => (
                          <option key={option.id} value={option.id}
                          >{option?.value}</option>
                        ))}
                      </SelectField>
                    </td>
                  </tr>
                  {roleID !== constraintConfig.roleID.role1 &&
                    <tr>
                      <td className='min-w-250px fs-4 fw-bold'>Distance</td>
                      <td className='w-200px'>
                        <SelectField
                          // className='form-select form-select-solid'
                          {...formik.getFieldProps(`distancePreferences.id`)}>
                          <option value="">Select Distance</option>
                          {allDistancePrefrences?.result.map((option: any, index: any) => (
                            <option key={option.id} value={option.id}
                            >{option?.value}</option>
                          ))}
                        </SelectField>
                      </td>
                    </tr>
                  }

                </>
              </tbody>
            </table>
            {/* </div> */}
          </div>

          <div className='card-footer d-flex justify-content-end py-6 px-9'>
            {/* <button className='btn btn-light btn-active-light-primary me-2'>Discard</button> */}
            <button type='submit' className='btn btn-primary' disabled={isLoading}>
              {!isLoading && 'Save Changes'}
              {isLoading && (
                <span className='indicator-progress' style={{ display: 'block' }}>
                  Please wait...{' '}
                  <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export { Notifications };

