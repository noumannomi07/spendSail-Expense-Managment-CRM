import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import { KTSVG } from '../../../../_metronic/helpers';
import TextAreaField from '../../../../components/textFields/TextAreaField';
import TextField from '../../../../components/textFields/TextField';
import { useAddActiveExpenseViolationsMutation, useUpdateActiveExpenseViolationsMutation } from '../../../../services/OrgSettingsApi';
import labelKey from "../../../localization/label.json";
import tosterKey from "../../../localization/toster.json";


type Props = {
  show: boolean
  handleClose: () => void
  data?: any
  refetch?: any
}

const AddUpdateActiveExpenseVioloationModal = ({ show, handleClose, data,refetch }: Props) => {
  const [addActiveExpenseViolation, { data: activeExpViola, isLoading, isSuccess, isError, error }] = useAddActiveExpenseViolationsMutation()
  const [updateActiveExpenseVioloation, { data: updateActiveExpViola, isLoading: updateIsLoading, isSuccess: updateIsSuccess, isError: updateIsError, error: updateError }] = useUpdateActiveExpenseViolationsMutation()

  const initialValues = {
    activeExpenseViolationId: 0,
    lineItemId: 0,
    expenseReport: {
      id: 0,
      name: ''
    },
    description: '',
    userEntryAmount: 0,
    ocrAmount: 0,
    ocrDate: '',
    invoiceDate: '',
    receiptRequired: true,
    amountMismatch: true,
    daysExceeded: true,
    policyComplianceViolation: true,
    duplicate: true,
    isActive: true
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
      setUpdateId(data?.activeExpenseViolationId);
      formik.setValues({ ...data });
    } else if (!show) {
      // Reset form values only when closing and it's not an update action
      setUpdateId(0);
      formik.resetForm();
    }
  }, [show, data]);

  const validationSchema = Yup.object().shape({
    userEntryAmount: Yup.string().required('User Entery Amount is required'),
    ocrAmount: Yup.string().required('Ocr Name is required'),
    // department: Yup.object().shape({
    //   id: Yup.number().min(1, 'Department is required').required('Department is required'),
    // }),
  })
  const formik = useFormik({
    initialValues,
    validationSchema: validationSchema,
    onSubmit: (values, { resetForm }) => {
      if (updateId) {
        updateActiveExpenseVioloation(values)
      } else {
        addActiveExpenseViolation(values)
      }
    }
  })
  const { resetForm } = formik;

  useEffect(() => {
    if (isSuccess) {
      const responseData = (activeExpViola as any)?.message;
      const successMessage = responseData;
      toast.success(successMessage);
      handleClose();
      resetForm();
      refetch();
    }
  }, [isSuccess, activeExpViola]);
  useEffect(() => {

    if (updateIsSuccess) {
      const responseData = (updateActiveExpViola as any)?.message;
      const successMessage = responseData;
      toast.success(successMessage);
      handleClose();
      refetch();
    }
  }, [updateIsSuccess, updateActiveExpViola]);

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
          <h2 className='mb-0'>{updateId ? <>{labelKey.updateActiveExpenseViolation}</> : <>{labelKey.addActiveExpenseViolation}</>}</h2>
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
              userEntryAmount: true,
              ocrAmount: true,
            }, true); // Set touched for all fields to trigger validation display
          }}
        >
          <div className='modal-body py-lg-10 px-lg-10'>
            <div className="row">
              <div className='col-md-6 mb-5'>
                <TextField
                  label={labelKey.userEntryAmount}
                  required={true}
                  type='number'
                  placeholder='Enter Entry Amount'
                  labelClass={`${formik.touched.userEntryAmount && formik.errors.userEntryAmount ? 'is-invalid' : ''}`}
                  {...formik.getFieldProps('userEntryAmount')}
                // value={formik.values.userEntryAmount || ''}
                />
                {formik.touched.userEntryAmount && formik.errors.userEntryAmount && (
                  <div className='fv-plugins-message-container'>
                    <div className='fv-help-block'>
                      <span role='alert'>{formik.errors.userEntryAmount}</span>
                    </div>
                  </div>
                )}
              </div>
              <div className='col-md-6 mb-5'>
                <TextField
                  label={labelKey.ocrAmount}
                  required={true}
                  type='number'
                  placeholder='Enter Ocr Amount'
                  {...formik.getFieldProps('ocrAmount')}
                // value={formik.values.ocrAmount || ''}
                />
                {formik.touched.ocrAmount && formik.errors.ocrAmount && (
                  <div className='fv-plugins-message-container'>
                    <div className='fv-help-block'>
                      <span role='alert'>{formik.errors.ocrAmount}</span>
                    </div>
                  </div>
                )}
              </div>
              <div className='col-md-6 mb-5'>
                <TextField
                  label={labelKey.ocrDate}
                  type='date'
                  {...formik.getFieldProps('ocrDate')}
                // value={formik.values.ocrDate || ''}
                />
              </div>
              <div className='col-md-6 mb-5'>
                <TextField
                  label={labelKey.invoiceDate}
                  type='date'
                  {...formik.getFieldProps('invoiceDate')}
                // value={formik.values.invoiceDate || ''}
                />
              </div>

              <div className='col-md-12 mb-5'>
                <TextAreaField
                  label={labelKey.description}
                  placeholder='Enter Location Code'
                  rows={5}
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

export default AddUpdateActiveExpenseVioloationModal