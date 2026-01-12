import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { KTSVG } from '../../../_metronic/helpers';
import { useGetConfigCategoryWithUserQuery, useUpdateUserCategoryMutation } from '../../../services/GeneralApi';
import labelKey from "../../localization/label.json";
import tosterKey from "../../localization/toster.json";
import { useAppSelector } from '../../../hooks';
import { selectAuth } from '../../../features/authSlice';
import { baseUrl} from '../../../services/baseUrl'
import axios from 'axios';
type Props = {
    show: boolean
    handleClose: () => void
    data?: any
}
type CategoryData = {
    categoryId: number;
    title: string; // Update this according to your actual data structure
    active: boolean;
    // Add other properties if needed
};
const UpdateCategoryModal = ({ show, handleClose, data }: Props) => {
    const { token ,baseURL } = useAppSelector(selectAuth);
    const [userCategoriesData, setUserCategoriesData] = useState<any>(null); // Initialize with null
    const [userCategoriesDataIsLoading, setUserCategoriesDataIsLoading] = useState(false);
    useEffect(() => {
        const fetchData = async () => {
            if (show && data) {
                setUserCategoriesDataIsLoading(true); // Set loading state to true
                try {
                    const headers = {
                        Authorization: `Bearer ${token}`,
                    };
                    const getExpenseLogResponse = await axios.get(
                        `${baseURL}/api/General/GetConfigCategoryByUser?userAccountId=${data}`,
                        {
                            headers,
                        }
                    );
                    const userCategoriesData = getExpenseLogResponse.data;
                    setUserCategoriesData(userCategoriesData);
                } catch (error) {
                    console.error('Error fetching data:', error);
                } finally {
                    setUserCategoriesDataIsLoading(false); // Set loading state to false after fetching data
                }
            }
        };
        fetchData();
    }, [show, data, token]);

    const [updateUserCategory, { isSuccess, isError, isLoading, error }] = useUpdateUserCategoryMutation();
    const initialCheckboxState: { [key: number]: boolean } = {};

    const [checkboxState, setCheckboxState] = useState<{ [key: number]: boolean }>({});
    const [selectAllChecked, setSelectAllChecked] = useState(false);

    useEffect(() => {
        if (userCategoriesData?.result) {
            const initialCheckboxState: { [key: number]: boolean } = {};
            userCategoriesData.result.forEach((data: CategoryData) => {
                initialCheckboxState[data.categoryId] = data.active;
            });
            setCheckboxState(initialCheckboxState);
        }
    }, [userCategoriesData]);

    useEffect(() => {
        const allChecked = Object.values(checkboxState).every((isChecked) => isChecked);
        setSelectAllChecked(allChecked);
    }, [checkboxState]);

    const toggleSelectAll = () => {
        setSelectAllChecked((prevState) => !prevState);
        const updatedCheckboxState: { [key: number]: boolean } = {};
        userCategoriesData.result.forEach((data: CategoryData) => {
            updatedCheckboxState[data.categoryId] = !selectAllChecked;
        });
        setCheckboxState(updatedCheckboxState);
    };

    const toggleSingleCheckbox = (categoryId: number) => {
        setCheckboxState((prevState) => ({
            ...prevState,
            [categoryId]: !prevState[categoryId],
        }));
    };

    const initialValues =
    {
        userAccountId: data,
        categories: [
            {
                categoryId: 0,
                title: '',
                active: true
            }
        ]
    }

    const formik = useFormik({
        initialValues,
        onSubmit: (values, { resetForm }) => {
            ;

            const selectedCategories = Object.keys(checkboxState)
                .filter(categoryId => checkboxState[parseInt(categoryId)])
                .map(categoryId => parseInt(categoryId));

            const updatedValues = {
                userAccountId: values.userAccountId,
                categories: selectedCategories.map(categoryId => ({
                    categoryId: String(categoryId), // Convert to string
                    title: '', // You might need to update this based on your data structure
                    active: true,
                })),
            };

            updateUserCategory({ ...updatedValues, userAccountId: data });
        }
    });

    useEffect(() => {

        if (isSuccess) {
            toast.success(tosterKey.allowCategoryUpdateSuccessfully);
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
        }
    }, [isError, error]);
    return (
        <>
            <Modal
                aria-hidden='true'
                dialogClassName='modal-dialog modal-md modal-dialog-centered'
                show={show}
                onHide={handleClose}
                backdrop="static"
            >
                <div className='modal-header'>
                    <h2 className='mb-0'>{labelKey.allowCategories}</h2>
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
                    <div className='modal-body py-lg-10 px-lg-10'>
                        <div className='table-responsive' style={{ maxHeight: "55vh" }}>
                            <table className='table table-row-dashed table-row-gray-300 align-middle gs-0 gy-4'>
                                <thead>
                                    <tr>
                                        <th className='ps-4'>
                                            <div className='form-check form-check-sm form-check-custom form-check-solid me-3'>
                                                <input
                                                    type='checkbox'
                                                    className='form-check-input'
                                                    checked={selectAllChecked}
                                                    onChange={toggleSelectAll}
                                                />
                                            </div>
                                        </th>
                                        <th>{labelKey.categories}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {!userCategoriesDataIsLoading && <>
                                        {userCategoriesData?.result?.map((data: any) => (
                                            <tr key={data?.categoryId}>
                                                <td className='ps-4'>
                                                    <div className='form-check form-check-sm form-check-custom form-check-solid me-3'>
                                                        <input
                                                            type='checkbox'
                                                            className='form-check-input'
                                                            name={`categories[${data?.categoryId}].categoryId`}
                                                            checked={checkboxState[data?.categoryId] || false}
                                                            onChange={() => toggleSingleCheckbox(data?.categoryId)}
                                                        />
                                                    </div>
                                                </td>
                                                <td>{data?.title}</td>
                                            </tr>
                                        ))}
                                    </>}
                                    {userCategoriesDataIsLoading && (
                                        <tr>
                                            <td colSpan={2} className="text-center">{labelKey.loading} ....</td>
                                        </tr>
                                    )}
                                </tbody>

                            </table>
                        </div>
                    </div>
                    <div className='modal-footer justify-content-center'>
                        <span className='btn btn-light' onClick={handleClose}>{labelKey.cancel}</span>
                        <button
                            type='submit'
                            className='btn btn-primary mb-5 mt-5'
                            disabled={isLoading}
                        >
                            {!isLoading && <span className='indicator-label'>{labelKey.submit}</span>}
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

export default UpdateCategoryModal