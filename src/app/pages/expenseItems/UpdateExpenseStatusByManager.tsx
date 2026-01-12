import React, { useEffect, useState } from 'react'
import { useUpdateStatusToApproveExpenseMutation } from '../../../services/WorkFlowApi'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { KTSVG } from '../../../_metronic/helpers'
import { Modal } from 'react-bootstrap'
import { useWorkflowApproverStatusQuery } from '../../../services/GeneralApi'
import { toast } from 'react-toastify'
import labelKey from "../../localization/label.json";
import tosterKey from "../../localization/toster.json";
import SelectField from '../../../components/textFields/SelectField'
import TextAreaField from '../../../components/textFields/TextAreaField'

type Props = {
    show: boolean
    handleClose: () => void
    data: any
}
const validationSchema = Yup.object().shape({
    status: Yup.object().shape({
        id: Yup.number().required('Status is required'),
    }),
});
const UpdateExpenseStatusByManager = ({ show, handleClose, data }: Props) => {
    const { data: workflowApproverStatus } = useWorkflowApproverStatusQuery('')
    const [updateAprroverStatus, { isLoading, isSuccess, isError, error }] = useUpdateStatusToApproveExpenseMutation()

    const initialValues = {
        approverId: 0,
        status: {
            id: 0,
            title: ''
        },
        comments: ''
    }

    const [id, setId] = useState(0);
    useEffect(() => {
        if (data) {
            setId(data?.expenseId);
            formik.setValues({
                ...initialValues,
                status: data?.fk_ExpenseStatus?.id,
            })
        }
    }, [data]);
    const formik = useFormik({
        initialValues,
        validationSchema: validationSchema,
        onSubmit: (values, { resetForm }) => {
            ;
            updateAprroverStatus(values)
        },
    })

    useEffect(() => {
        if (isSuccess) {
            toast.success(tosterKey.statusUpdatedSuccessfully);
            handleClose()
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
        <>
            <Modal
                aria-hidden='true'
                dialogClassName='modal-dialog modal-md modal-dialog-centered'
                show={show}
                onHide={handleClose}
            >
                <div className='modal-header'>
                    <h2 className='mb-0'>{labelKey.updateApproverStatus}</h2>
                    <div className='btn btn-sm btn-icon btn-active-color-primary' onClick={handleClose}>
                        <KTSVG className='svg-icon-1' path='/media/icons/duotune/arrows/arr061.svg' />
                    </div>
                </div>

                <form
                    className='form w-100'
                    onSubmit={formik.handleSubmit}
                >
                    <div className='modal-body py-lg-4 px-lg-10'>
                        <div className="row">
                            <div className='col-md-12 mb-5'>
                                <SelectField
                                    label={labelKey.approverStatus}
                                    required={true}
                                    selectClass={`${formik.touched.status?.id && formik.errors.status?.id ? 'is-invalid' : ''}`}
                                    {...formik.getFieldProps('status.id')}
                                >
                                    <option value="">{labelKey.selectStatus}</option>
                                    {workflowApproverStatus?.result.map((option: any, index: any) => (
                                        <option key={index.id} value={option.id}
                                        >{option?.value}</option>
                                    ))}
                                </SelectField>
                                {formik.touched.status?.id && formik.errors.status?.id && (
                                    <div className='fv-plugins-message-container'>
                                        <div className='fv-help-block'>
                                            <span role='alert'>{formik.errors.status?.id}</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="col-md-12">
                                <TextAreaField
                                    label={labelKey.comment}
                                    rows={5}
                                    placeholder='Enter a Comment'
                                    {...formik.getFieldProps('comments')}
                                />
                            </div>
                        </div>
                    </div>
                    <div className='modal-footer justify-content-center'>
                        <button
                            type='button'
                            className='btn btn-lg btn-light'
                            onClick={handleClose}
                        >
                            {labelKey.cancel}
                        </button>
                        <button
                            type='submit'
                            className='btn btn-lg btn-primary'
                            disabled={isLoading}
                        >
                            {!isLoading && <span className='indicator-label'>{labelKey.update}</span>}
                            {isLoading && (
                                <span className='indicator-progress' style={{ display: 'block' }}>
                                    {labelKey.pleaseWait}...{' '}
                                    <span className='spinner-border spinner-border-sm align-middle ms-2'></span>
                                </span>
                            )}
                        </button>
                    </div>
                </form>
            </Modal>
        </>
    )
}

export default UpdateExpenseStatusByManager