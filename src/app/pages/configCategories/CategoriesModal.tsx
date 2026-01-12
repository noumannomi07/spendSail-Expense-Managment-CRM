import React, { useState, useEffect } from 'react'
import { KTSVG } from '../../../_metronic/helpers';
import { Modal } from 'react-bootstrap';
import { useFormik } from 'formik';
import { useConfigCategoryUserLevelMutation, useGetAllCategoryQuery } from '../../../services/GeneralApi';
import { toast } from 'react-toastify';
import labelKey from "../../localization/label.json";
import tosterKey from "../../localization/toster.json";

type Props = {
    show: boolean
    handleClose: () => void
    selectedUserAccountIds: any
}
type CategoryData = {
    categoryId: number;
    title: string; // Update this according to your actual data structure
    active: boolean;
    // Add other properties if needed
};
const CategoriesModal = ({ show, handleClose, selectedUserAccountIds }: Props) => {
    const { data: categoriesData } = useGetAllCategoryQuery('')
    const [configUserLevelCategory, { isSuccess, isError, isLoading, error }] = useConfigCategoryUserLevelMutation();
    const [checkboxState, setCheckboxState] = useState<{ [key: number]: boolean }>({});
    const [selectAllChecked, setSelectAllChecked] = useState(false);
    const initialValues =
    {
        categoriesIds: [
            0
        ],
        userAccountIds: [
            0
        ]
    }
    const assignToExistingExpense = async (values: any) => {
        try {
            const response = await configUserLevelCategory({
                categoriesIds: values.categoriesIds,
                userAccountIds: selectedUserAccountIds
            });
            // Handle success if needed
        } catch (err) {
            console.error('API Error:', err);
            // Handle error if needed
        }
    };
    const formik = useFormik({
        initialValues,
        // validationSchema: validationSchema,
        onSubmit: (values, { resetForm }) => {

            if (!values.categoriesIds) {
                toast.error(tosterKey.pleaseSelectAnCategory);
            } else {
                assignToExistingExpense(values);
            }
            resetForm()
            // Reset the checkbox state as well
            const initialCheckboxState: { [key: number]: boolean } = {};
            categoriesData.result.forEach((data: CategoryData) => {
                initialCheckboxState[data.categoryId] = data.active;
            });
            setCheckboxState(initialCheckboxState);
        }
    })
    useEffect(() => {
        if (isSuccess) {
            toast.success(tosterKey.categoryAllowSuccessfully);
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

    useEffect(() => {
        if (categoriesData?.result) {
            const initialCheckboxState: { [key: number]: boolean } = {};
            categoriesData.result.forEach((data: CategoryData) => {
                initialCheckboxState[data.categoryId] = data.active;
            });
            setCheckboxState(initialCheckboxState);
        }
    }, [categoriesData]);
    useEffect(() => {
        const allChecked = Object.values(checkboxState).every((isChecked) => isChecked);
        setSelectAllChecked(allChecked);
    }, [checkboxState]);
    const toggleSelectAll = () => {
        const updatedCheckboxState: { [key: number]: boolean } = {};
        categoriesData.result.forEach((data: CategoryData) => {
            updatedCheckboxState[data.categoryId] = !selectAllChecked;
        });
        setCheckboxState(updatedCheckboxState);
        setSelectAllChecked((prevState) => !prevState);

        // Update the selected category IDs in the formik state
        const updatedCategoryIds = selectAllChecked
            ? []
            : categoriesData.result.map((data: CategoryData) => data.categoryId);
        formik.setFieldValue('categoriesIds', updatedCategoryIds);
    };


    const toggleSingleCheckbox = (categoryId: number) => {
        setCheckboxState((prevState) => ({
            ...prevState,
            [categoryId]: !prevState[categoryId],
        }));

        // Update the selected category IDs in the formik state
        const updatedCategoryIds = formik.values.categoriesIds.includes(categoryId)
            ? formik.values.categoriesIds.filter((id: number) => id !== categoryId)
            : [...formik.values.categoriesIds, categoryId];

        formik.setFieldValue('categoriesIds', updatedCategoryIds);
    };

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
                                    {categoriesData?.result?.map((data: any, index: any) => (
                                        <tr key={data?.categoryId}>
                                            <td className='ps-4'>
                                                <div className='form-check form-check-sm form-check-custom form-check-solid me-3'>
                                                    <input
                                                        type="checkbox"
                                                        className='form-check-input'
                                                        {...formik.getFieldProps('categoryId')}
                                                        value={data.categoryId}
                                                        onChange={() => toggleSingleCheckbox(data?.categoryId)}
                                                        checked={checkboxState[data.categoryId]}
                                                    />
                                                </div>
                                            </td>
                                            <td>{data?.title}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className='modal-footer justify-content-center'>
                        <button className='btn btn-light' onClick={handleClose}>{labelKey.cancel}</button>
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

export default CategoriesModal