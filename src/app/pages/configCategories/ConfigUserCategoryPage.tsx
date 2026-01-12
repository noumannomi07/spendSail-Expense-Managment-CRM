import { Fragment, useEffect, useState } from 'react';
import ReactPaginate from 'react-paginate';
import Select from 'react-select';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';
import { KTSVG } from '../../../_metronic/helpers';
import { PageTitle } from '../../../_metronic/layout/core';
import { selectAuth } from '../../../features/authSlice';
import { useAppSelector } from '../../../hooks';
import { useGetAllUsersQuery } from '../../../services/authApi';
import { useDepartmentsLookupQuery, useGetAllDesignationWithoutRoleQuery, useGetAllOrganizationLookUpQuery } from '../../../services/GeneralApi';
import labelKey from "../../localization/label.json";
import CategoriesModal from './CategoriesModal';
import UpdateCategoryModal from './UpdateCategoryModal';
import DateComp from '../../../components/dateComponent/DateComp';
import Pagination from '../../../components/pagination/Pagination';
import { FaArrowDown, FaArrowUp } from 'react-icons/fa';
import NoRecordFound from '../../../components/noRecord/NoRecordFound';
import { LoadingComponent } from '../../../components/loadingComponent/LoadingComponent';

const ConfigUserCategoryPage = () => {
    const { userInOrgId } = useAppSelector(selectAuth);
    const { data: getAllOrganizationLookUp } = useGetAllOrganizationLookUpQuery('');
    const { data: designationLookUp } = useGetAllDesignationWithoutRoleQuery('');
    const { data: deparmentLookUp } = useDepartmentsLookupQuery('');
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(10);
    const [searchStr, setSearchStr] = useState('');
    const [sortBy, setSortBy] = useState("createDT");
    const [sortOrder, setSortOrder] = useState("desc");
    const [orgId, setOrgId] = useState(userInOrgId);
    const [filterByDepartment, setFilterByDepartment] = useState('');
    const [filterByDesignation, setFilterByDesignation] = useState('');
    const [filterByRoleId, setFilterByRoleId] = useState(5);
    const [sortedColumn, setSortedColumn] = useState("createDT");

    const { data: getAllUsersData,
        isError: usersDataIsError,
        isLoading: getAllUsersIsLoading,
        refetch } = useGetAllUsersQuery({
            pageNumber: page,
            pageSize: pageSize,
            sortBy: sortBy,
            sortOrder: sortOrder,
            searchStr: searchStr,
            orgId: orgId,
            filterByDepartment: filterByDepartment,
            filterByDesignation: filterByDesignation,
            filterByRoleId: filterByRoleId,
        });
    const handleSort = (property: string) => {
        setSortBy(property);
        if (sortedColumn === property) {
            setSortOrder(prevSortOrder => (prevSortOrder === "asc" ? "desc" : "asc"));
        } else {
            setSortedColumn(property);
            setSortOrder("asc");
        }
    };
    const handlePageSizeChange = (e: any) => {
        const newSize = parseInt(e.target.value);
        setPageSize(newSize);
        setPage(1); // Reset page number to 1
    };
    // pagination
    const handlePageClick = (e: any) => {
        setPage(e.selected + 1);
    };
    //per page record
    const handlePageRecords = (e: any) => {
        setPage(1); // Reset the page to 1
    };
    const handleSearchChange = (e: any) => {
        setSearchStr(e.target.value);
    }
    const handleOrgChange = (selectedOption: any) => {
        setOrgId(selectedOption.value);
    };
    const handleDeparmentChange = (selectedOption: any) => {
        setFilterByDepartment(selectedOption.value);
    };
    const handleDesignationChange = (selectedOption: any) => {
        setFilterByDesignation(selectedOption.value);
    };
    const [showAddExistingExpensetModal, setShowAddExistingExpenseModal] = useState(false)
    const eidtProjectModalHandler = () => {
        setShowAddExistingExpenseModal((prev) => !prev);
    };
    const [showUpdateCategoryModal, setShowUpdateCategoryModal] = useState(false)
    const [editData, setEditData] = useState()

    const updateCategoryModalHandler = () => {
        setShowUpdateCategoryModal((prev) => !prev);
    };

    useEffect(() => {
        if (showUpdateCategoryModal === false) {
            refetch()
        }
    }, [showUpdateCategoryModal])

    const [selectedUserAccountIds, setSelectedUserAccountIds] = useState<number[]>([]);
    const [isTableHeadChecked, setIsTableHeadChecked] = useState(false);
    const handleTableHeadChange = (e: any) => {
        const isChecked = e.target.checked;
        setIsTableHeadChecked(isChecked);

        // If the table head checkbox is checked, set all checkboxes in the table body to be checked
        if (isChecked) {
            const allExpenseItemIds = getAllUsersData?.result?.data?.map((data: any) => data.userAccountID) || [];
            setSelectedUserAccountIds(allExpenseItemIds);
        } else {
            // If the table head checkbox is unchecked, clear the selection in the table body
            setSelectedUserAccountIds([]);
        }
    };

    // handleCheckbox
    const handleCheckItem = (e: any, itemId: any) => {
        const isChecked = e.target.checked;

        setSelectedUserAccountIds((prevItems) => {
            // Create a copy of the previous selectedUserAccountIds array
            const updatedIds = [...prevItems];

            if (isChecked) {
                // If the checkbox is checked, add the itemId to the selectedUserAccountIds array
                updatedIds.push(itemId);
            } else {
                // If the checkbox is unchecked, remove the itemId from the selectedUserAccountIds array
                const index = updatedIds.indexOf(itemId);
                if (index !== -1) {
                    updatedIds.splice(index, 1);
                }
            }

            // Update the table head checkbox state based on the current state of the checkboxes in the body
            setIsTableHeadChecked(updatedIds.length === getAllUsersData?.result?.data?.length);

            return updatedIds;
        });
    };

    // Whether any checkbox in the table body is checked
    const isAnyCheckboxChecked = selectedUserAccountIds.length > 0;

    return (
        <>
            <CategoriesModal
                show={showAddExistingExpensetModal}
                handleClose={() => setShowAddExistingExpenseModal(false)}
                selectedUserAccountIds={selectedUserAccountIds}
            />
            <UpdateCategoryModal
                show={showUpdateCategoryModal}
                handleClose={() => setShowUpdateCategoryModal(false)}
                data={editData}
            />
            <PageTitle breadcrumbs={[]}>{labelKey.categoryAllocation}</PageTitle>
            <div className={`card`}>
                {/* begin::Header */}
                <div className='card-header border-0 pt-6'>
                    <div className='card-title'>
                        <div className='d-flex align-items-center position-relative my-1'>
                            <KTSVG
                                path='/media/icons/duotune/general/gen021.svg'
                                className='svg-icon-1 position-absolute ms-6'
                            />
                            <input
                                type='text'
                                data-kt-user-table-filter='search'
                                className='form-control form-control-solid w-250px ps-14'
                                placeholder='Search User'
                                onChange={handleSearchChange}
                            />
                        </div>
                    </div>
                    <div className='card-toolbar'>
                        <div className='d-flex justify-content-end' data-kt-user-table-toolbar='base'>
                            <div>
                                <button
                                    type='button'
                                    className='btn btn-light-primary me-3'
                                    data-kt-menu-trigger='click'
                                    data-kt-menu-placement='bottom-end'
                                >
                                    <KTSVG path='/media/icons/duotune/general/gen031.svg' className='svg-icon-2' />
                                    {labelKey.filter}
                                </button>
                                <div className='menu menu-sub menu-sub-dropdown w-300px w-md-325px' data-kt-menu='true'>
                                    <div className='px-7 py-5'>
                                        <div className='fs-5 text-dark fw-bold'>{labelKey.filterOptions}</div>
                                    </div>

                                    <div className='separator border-gray-200'></div>

                                    <div className='px-7 py-5' data-kt-user-table-filter='form'>
                                        <div className='mb-5'>
                                            <label className='form-label fs-5 fw-semibold'>{labelKey.department}</label>
                                            <Select
                                                options={[
                                                    // { value: '', label: 'All' }, // Add the empty option
                                                    ...(deparmentLookUp?.result || []).map((option: any) => ({
                                                        value: option.value,
                                                        label: option?.value,
                                                        key: option?.value,
                                                    })),
                                                ]}
                                                placeholder={`${filterByDepartment ? `${filterByDepartment}` : 'Select Department'}`}
                                                value={filterByDepartment}
                                                onChange={handleDeparmentChange}
                                            />
                                        </div>
                                        <div className='mb-5'>
                                            <label className='form-label fs-5 fw-semibold'>{labelKey.designation}</label>
                                            <Select
                                                options={[
                                                    // { value: '', label: 'All' }, // Add the empty option
                                                    ...(designationLookUp?.result || []).map((option: any) => ({
                                                        value: option.value,
                                                        label: option?.value,
                                                        key: option?.value,
                                                    })),
                                                ]}
                                                placeholder={`${filterByDesignation ? `${filterByDesignation}` : 'Select Designation'}`}
                                                value={filterByDesignation}
                                                onChange={handleDesignationChange}
                                            />
                                        </div>

                                    </div>
                                </div>
                            </div>


                            {isAnyCheckboxChecked && (
                                <button type='button' className='btn btn-primary' onClick={() => {
                                    eidtProjectModalHandler();
                                }}>
                                    {labelKey.allowCategories}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
                <div className='card-body py-8'>
                    <div className='table-responsive' style={{ maxHeight: "66vh" }}>
                        <table className='table table-row-dashed table-row-gray-300 align-middle gs-0 gy-4'>
                            <thead>
                                <tr className='fw-bold text-muted'>
                                    <th className='min-w-40px text-center ps-4 rounded-start'>
                                        <div className='form-check form-check-sm form-check-custom form-check-solid me-3'>
                                            <input type="checkbox" className='form-check-input'
                                                checked={isTableHeadChecked} onChange={handleTableHeadChange}
                                            />
                                        </div>
                                    </th>
                                    <th className='min-w-120px'
                                        onClick={() => handleSort("firstName")}
                                    >
                                        <div className='table-arrow'>
                                            {labelKey.name}
                                            {sortedColumn === "firstName" ? (
                                                <>
                                                    {sortOrder === "desc" ? <FaArrowDown /> : <FaArrowUp />}
                                                </>
                                            ) :
                                                ''
                                            }
                                        </div>
                                    </th>

                                    <th className='min-w-120px' onClick={() => handleSort("department")}>
                                        <div className='table-arrow'>
                                            {labelKey.department}
                                            {sortedColumn === "department" ? (
                                                <>
                                                    {sortOrder === "desc" ? <FaArrowDown /> : <FaArrowUp />}
                                                </>
                                            ) :
                                                ''
                                            }
                                        </div>
                                    </th>
                                    <th className='min-w-120px'
                                        onClick={() => handleSort("designation")}
                                    >
                                        <div className='table-arrow'>
                                            {labelKey.designation}
                                            {sortedColumn === "designation" ? (
                                                <>
                                                    {sortOrder === "desc" ? <FaArrowDown /> : <FaArrowUp />}
                                                </>
                                            ) :
                                                ''
                                            }
                                        </div>
                                    </th>

                                    <th className='min-w-140px'
                                        onClick={() => handleSort("cellphone")}
                                    >
                                        <div className='table-arrow'>
                                            {labelKey.cellPhone}
                                            {sortedColumn === "cellphone" ? (
                                                <>
                                                    {sortOrder === "desc" ? <FaArrowDown /> : <FaArrowUp />}
                                                </>
                                            ) :
                                                ''
                                            }
                                        </div>
                                    </th>
                                    <th className='min-w-140px'
                                        onClick={() => handleSort("createDT")}
                                    >
                                        <div className='table-arrow'>
                                            {labelKey.createdDate}
                                            {sortedColumn === "createDT" ? (
                                                <>
                                                    {sortOrder === "desc" ? <FaArrowDown /> : <FaArrowUp />}
                                                </>
                                            ) :
                                                ''
                                            }
                                        </div>
                                    </th>
                                    <th className='rounded-end text-end'>{labelKey.action}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {!getAllUsersIsLoading && (
                                    <>
                                        {getAllUsersData?.result?.data?.length > 0 ?
                                            <>
                                                {getAllUsersData?.result?.data?.map((data: any, index: any) => (
                                                    <Fragment key={data?.userAccountID}>
                                                        {data?.userRole?.roleID === 5 ?
                                                            <tr >
                                                                <td className='ps-4'>
                                                                    <div className='form-check form-check-sm form-check-custom form-check-solid me-3'>
                                                                        <input type="checkbox" className='form-check-input'
                                                                            checked={isTableHeadChecked || selectedUserAccountIds.includes(data?.userAccountID)}
                                                                            onChange={(e) => handleCheckItem(e, data?.userAccountID)}
                                                                        />
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <div className="d-flex align-items-center">
                                                                        <div className="symbol symbol-circle symbol-50px overflow-hidden me-3">
                                                                            {/* {data?.imageUrl ? <img src={data?.imageUrl} alt="" /> : */}
                                                                            <div className="symbol-label fs-3 bg-light-info text-info text-capitalize">{data?.firstName.charAt(0)}</div>
                                                                            {/* } */}
                                                                        </div>
                                                                        <div className="d-flex flex-column">
                                                                            <a href="#" className="text-gray-800 fw-bold text-hover-primary mb-1 text-capitalize">{data?.firstName} {data?.lastName}</a>
                                                                            <span className='text-lowercase'>{data?.email}</span>
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td>{data?.department?.title}</td>
                                                                <td>{data?.designation?.title}</td>
                                                                <td>{data?.cellPhone}</td>
                                                                <td><DateComp formattedDate={data?.createDT} /></td>
                                                                <td>
                                                                    <div className='d-flex align-items-center justify-content-end gap-2' >
                                                                        <Tooltip id="update-categories" place="bottom" />
                                                                        <div
                                                                            data-tooltip-id="update-categories" data-tooltip-content='Update Categories'

                                                                            className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1'
                                                                            onClick={() => {
                                                                                updateCategoryModalHandler();
                                                                                setEditData(data?.userAccountID)
                                                                            }}
                                                                        >
                                                                            <KTSVG path='/media/icons/duotune/art/art005.svg' className='svg-icon-3' />
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                            : ""}
                                                    </Fragment>
                                                ))}
                                            </> :
                                            <tr>
                                                <td colSpan={6}>
                                                    <NoRecordFound />
                                                </td>
                                            </tr>
                                        }
                                    </>
                                )}
                                {getAllUsersIsLoading && (
                                    <tr>
                                        <td colSpan={6} className="text-center">
                                            <LoadingComponent />
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    <Pagination
                        totalResult={getAllUsersData?.result?.totalRecords === 0 ? 0 : ((getAllUsersData?.result?.pageNumber - 1) * getAllUsersData?.result?.pageSize) + 1}
                        toResult={getAllUsersData?.result?.totalRecords === 0 ? 0 : Math.min(getAllUsersData?.result?.pageNumber * getAllUsersData?.result?.pageSize, getAllUsersData?.result?.totalRecords)}
                        ofResult={getAllUsersData?.result?.totalRecords}
                        onChange={handlePageSizeChange}
                        pageSize={pageSize}
                        onPageChange={handlePageClick}
                        pageCount={getAllUsersData?.result?.totalPages || 0}
                    />
                    {/* end::Table container */}
                </div>
                {/* begin::Body */}
            </div>
        </>
    )
}

export default ConfigUserCategoryPage