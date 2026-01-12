import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import Select from 'react-select';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import { KTSVG } from '../../../../_metronic/helpers';
import TextAreaField from '../../../../components/textFields/TextAreaField';
import TextField from '../../../../components/textFields/TextField';
import { useDepartmentsLookupQuery } from '../../../../services/GeneralApi';
import { useAddDepartmentLocationMutation, useUpdateDepartmentLocationMutation } from '../../../../services/OrgSettingsApi';
import labelKey from "../../../localization/label.json";
import tosterKey from "../../../localization/toster.json";


type Props = {
  show: boolean
  handleClose: () => void
  data?: any
  refetch?:any
}

const AddUpdateDepartmentLocationModal = ({ show, handleClose, data,refetch }: Props) => {
  const [addCard, { data: addDptLocData, isLoading, isSuccess, isError, error }] = useAddDepartmentLocationMutation()
  const [updateCard, { data: updateDptLocData, isLoading: updateIsLoading, isSuccess: updateIsSuccess, isError: updateIsError, error: updateError }] = useUpdateDepartmentLocationMutation()
  const { data: departmentLookup } = useDepartmentsLookupQuery('');


  const initialValues = {
    deptLocId: 0,
    deptLocName: '',
    description: '',
    locationCode: '',
    department: {
      id: 0,
      title: ''
    }
  }

  const [updateId, setUpdateId] = useState(0);
  const [formValues, setFormValues] = useState(initialValues);
  // Store form values when the modal is closed
  const handleModalClose = () => {
    setFormValues(formik.values);
    handleClose();
  };
  useEffect(() => {
    // Restore form values when the modal reopens
    if (show && !data && Object.keys(formValues).length !== 0) {
      formik.setValues(formValues);
    }
    // Update form values based on data received
    if (data) {
      setUpdateId(data?.deptLocId);
      formik.setValues({ ...data });
    } else if (!show) {
      // Reset form values only when closing and it's not an update action
      setUpdateId(0);
      formik.resetForm();
    }
  }, [show, data]);

  const validationSchema = Yup.object().shape({
    deptLocName: Yup.string().required('Department Name is required'),
    locationCode: Yup.string().nullable().required('Location Code Name is required'),
    department: Yup.object().shape({
      id: Yup.number().min(1, 'Department is required').required('Department is required'),
    }),
  })
  const formik = useFormik({
    initialValues,
    validationSchema: validationSchema,
    onSubmit: (values, { resetForm }) => {
      if (updateId) {
        updateCard(values)
      } else {
        addCard(values)
      }
    }
  })
  const { resetForm } = formik;

  useEffect(() => {
    if (isSuccess) {
      const responseData = (addDptLocData as any)?.message;
      const successMessage = responseData;
      toast.success(successMessage);
      handleClose();
      resetForm();
      refetch();
    }
  }, [isSuccess, addDptLocData]);

  useEffect(() => {

    if (updateIsSuccess) {
      const responseData = (updateDptLocData as any)?.message;
      const successMessage = responseData;
      toast.success(successMessage);
      handleClose();
      refetch();
    }
  }, [updateIsSuccess, updateDptLocData]);

  useEffect(() => {
    if (isError && error) {
      let errorMessage: string = 'Something went wrong';

      if ('data' in error && error.data && typeof error.data === 'object' && 'message' in error.data) {
        errorMessage = (error.data as { message: string }).message;
      }
      toast.error(errorMessage);
    }
  }, [isError, error]);
  useEffect(() => {
    if (updateIsError && updateError) {
      let errorMessage: string = 'Something went wrong';

      if ('data' in updateError && updateError.data && typeof updateError.data === 'object' && 'message' in updateError.data) {
        errorMessage = (updateError.data as { message: string }).message;
      }
      toast.error(errorMessage);
    }
  }, [updateIsError, updateError]);
  return (
    <>
      <Modal
        aria-hidden='true'
        dialogClassName='modal-dialog modal-md modal-dialog-centered'
        show={show}
        onHide={handleModalClose}
      >
        <div className='modal-header'>
          <h2 className='mb-0'>{updateId ? <>{labelKey.updateDepartment}</> : <>{labelKey.addDepartment}</>}</h2>
          {/* begin::Close */}
          <div className='btn btn-sm btn-icon btn-active-color-primary' onClick={handleClose}>
            <KTSVG className='svg-icon-1' path='/media/icons/duotune/arrows/arr061.svg' />
          </div>
          {/* end::Close */}
        </div>

        <form
          className='form w-100'
          onSubmit={(e) => {
            e.preventDefault();
            formik.handleSubmit();
            formik.setTouched({
              deptLocName: true,
              locationCode: true,
              department: {
                id: true,
                title: true
              }
            }, true); // Set touched for all fields to trigger validation display
          }}
        >
          <div className='modal-body py-lg-10 px-lg-10'>
            <div className="row">


              <div className='col-md-6 mb-5'>
                <TextField
                  label={labelKey.deptLocName}
                  required={true}
                  type='text'
                  placeholder='Enter Department Location'
                  // labelClass={`${formik.touched.deptLocName && formik.errors.deptLocName ? 'is-invalid' : ''}`}
                  {...formik.getFieldProps('deptLocName')}
                  value={formik.values.deptLocName || ''}
                />
                {formik.touched.deptLocName && formik.errors.deptLocName && (
                  <div className='fv-plugins-message-container'>
                    <div className='fv-help-block'>
                      <span role='alert'>{formik.errors.deptLocName}</span>
                    </div>
                  </div>
                )}
              </div>
              <div className='col-md-6 mb-5'>
                <TextField
                  label={labelKey.locationCode}
                  required={true}
                  type='text'
                  placeholder='Enter Location Code'
                  // labelClass={`${formik.touched.locationCode && formik.errors.locationCode ? 'is-invalid' : ''}`}
                  {...formik.getFieldProps('locationCode')}
                  value={formik.values.locationCode || ''}
                />
                {formik.touched.locationCode && formik.errors.locationCode && (
                  <div className='fv-plugins-message-container'>
                    <div className='fv-help-block'>
                      <span role='alert'>{formik.errors.locationCode}</span>
                    </div>
                  </div>
                )}
              </div>
              <div className="col-md-12 mb-5">
                <label className='form-label fs-5 fw-bold required'>{labelKey.department}</label>
                <Select
                  options={(departmentLookup?.result || []).map((option: any) => ({
                    value: option.id,
                    label: option.value,
                    key: option.id,
                  }))}
                  placeholder='Select Department'
                  value={
                    formik.values.department?.id
                      ? {
                        value: formik.values.department?.id,
                        label: formik.values.department?.title || '',
                      }
                      : null
                  }
                  onChange={(selectedOption: any) => {
                    formik.setFieldValue('department.id', selectedOption.value);
                    formik.setFieldValue('department.title', selectedOption.label);
                  }}
                />
                {formik.touched.department?.id && formik.errors.department?.id && (
                  <div className='fv-plugins-message-container'>
                    <div className='fv-help-block'>
                      <span role='alert'>{formik.errors.department?.id}</span>
                    </div>
                  </div>
                )}
              </div>
              <div className='col-md-12 mb-5'>
                <TextAreaField
                  label={labelKey.description}
                  placeholder='Enter Discription'
                  rows={5}
                  // labelClass={`${formik.touched.description && formik.errors.description ? 'is-invalid' : ''}`}
                  {...formik.getFieldProps('description')}
                  value={formik.values.description || ''}

                />
              </div>
            </div>
          </div>
          <div className='modal-footer justify-content-center'>
            <span className='btn btn-light' onClick={handleClose}>{labelKey.cancel}</span>
            <button
              type='submit'
              className='btn btn-primary mb-5 mt-5'
              disabled={isLoading}
            >
              {!isLoading && !updateIsLoading && <span className='indicator-label'>{updateId ? <>{labelKey.update}</> : <>{labelKey.submit}</>}</span>}

              {updateId ?
                <>
                  {updateIsLoading && (
                    <span className='indicator-progress' style={{ display: 'block' }}>
                      {labelKey.pleaseWait}...
                      <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
                    </span>
                  )}
                </> :
                <>
                  {isLoading && (
                    <span className='indicator-progress' style={{ display: 'block' }}>
                      {labelKey.pleaseWait}...
                      <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
                    </span>
                  )}
                </>
              }


            </button>
          </div>
        </form>
      </Modal>
    </>
  )
}

export default AddUpdateDepartmentLocationModal