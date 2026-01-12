import { useFormik } from 'formik'
import { useEffect, useState } from 'react'
import { Modal } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import { useLocation, useNavigate } from 'react-router'
import { toast } from 'react-toastify'
import * as Yup from 'yup'
import { KTSVG } from '../../../_metronic/helpers'
import { constraintConfig } from '../../../constraintConfig'
import { selectAuth, setOriginalEmail, startImpersonating } from '../../../features/authSlice'
import { handleSetUser } from '../../../helpers/SetUserHelper'
import { useAppDispatch } from '../../../hooks'
import { useImpersonateUserMutation } from '../../../services/authApi'
import labelKey from "../../localization/label.json"
import tosterKey from "../../localization/toster.json"

type Props = {
    show: boolean
    handleClose: () => void
    data: any
}
const ImpersonateUserModal = ({ show, handleClose, data }: Props) => {
    const auth = useSelector(selectAuth);
    const [impersonateUser, { data: imersonateData, isLoading, isSuccess, isError, error }] = useImpersonateUserMutation()
    const location = useLocation();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    localStorage.setItem("impersonatePath", location.pathname);
    const initialValues = {
        email: ''
    }
    const validationSchema = Yup.object().shape({
        email: Yup.string()
            .email('Wrong email format')
            .min(3, 'Minimum 3 symbols')
            .max(50, 'Maximum 50 symbols')
            .required('Email is required'),
    })
    const [updateId, setUpdateId] = useState(0);

    useEffect(() => {
        if (data) {
            setUpdateId(data?.userAccountID);
            formik.setValues({ ...data })
        } else {
            setUpdateId(0);
            formik.resetForm();
        }
    }, [data]);
    const formik = useFormik({
        initialValues,
        validationSchema: validationSchema,
        onSubmit: (values, { resetForm }) => {

            dispatch(setOriginalEmail(auth.email || ''));
            impersonateUser({email:values.email})
            formik.resetForm();
        }
    })
    // console.log(imersonateData?.result?.userAccountBasicInfo?.userPermission);

    useEffect(() => {
        if (isSuccess) {
            handleSetUser({
                dispatch,
                data: imersonateData,
                overrides: {
                    isHomeAddressPopup: false,
                    isCreditCardInfoPopup: false,
                }
            });
            dispatch(startImpersonating());
            // if (imersonateData.result.userAccountBasicInfo.roleID === 10) {
            //     navigate("/ap-approved");
            // } else {
            //     navigate("/dashboard");
            // }
            if (imersonateData.result.userAccountBasicInfo.roleID === 10) {
                setTimeout(() => {
                    navigate("/ap-approved");
                }, 0);
            } else if (imersonateData.result.userAccountBasicInfo.roleID === 13) {
                setTimeout(() => {
                    navigate("/portal-support-requests");
                }, 0);
            } else if (imersonateData.result.userAccountBasicInfo.roleID === constraintConfig.roleID.roleExecutive) {
                setTimeout(() => {
                    navigate("/approval-queue");
                }, 0);
            } else {
                setTimeout(() => {
                    navigate("/dashboard");
                }, 0);
            }

            // Clear the specific cache storage
            caches.open('api-cache').then((cache) => {
                cache.keys().then((keys) => {
                    keys.forEach((request) => {
                        cache.delete(request).then((success) => {
                            if (success) {
                                // console.log(`Cache cleared for: ${request.url}`);
                            }
                        });
                    });
                });
            });

            toast.success(tosterKey.impersonateLoginSuccessfully);
            handleClose();
        }
    }, [isSuccess]);


    useEffect(() => {
        if (isError && error) {
            let errorMessage: string = 'Something went wrong';

            if ('data' in error && error.data && typeof error.data === 'object' && 'message' in error.data) {
                errorMessage = (error.data as { message: string }).message;
            }
            toast.error(errorMessage);
            handleClose();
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
                <div className='modal-header py-5'>
                    <h2 className='mb-0'>{labelKey.impersonateLogin}</h2>
                    {/* begin::Close */}
                    <div className='btn btn-sm btn-icon btn-active-color-primary' onClick={handleClose}>
                        <KTSVG className='svg-icon-1' path='/media/icons/duotune/arrows/arr061.svg' />
                    </div>
                    {/* end::Close */}
                </div>
                <form
                    className='form w-100'
                    onSubmit={formik.handleSubmit}
                >
                    <div className='modal-body py-3'>
                        <div className="row">
                            <div className='col-md-12 mb-5'>
                                <p className='fs-5 fw-semibold mb-0'>{labelKey.areYouSureToImpersonateLogin} with <span className='text-primary text-capitalize'>{data?.firstName} {data?.middleName} {data?.lastName}?</span></p>
                            </div>
                        </div>
                    </div>
                    <div className='modal-footer justify-content-center py-3'>
                        <p className='btn btn-light' onClick={handleClose}>{labelKey.cancel}</p>
                        <button
                            type='submit'
                            className='btn btn-primary'
                            disabled={isLoading}
                        >
                            {!isLoading && <span className='indicator-label'>{labelKey.yes}</span>}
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

export default ImpersonateUserModal