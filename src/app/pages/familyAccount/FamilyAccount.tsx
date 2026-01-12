import React, { useEffect, useState } from 'react'
import { OverlayTrigger, Tooltip } from 'react-bootstrap'
import { toast } from 'react-toastify'
import { KTSVG } from '../../../_metronic/helpers'
import { PageTitle } from '../../../_metronic/layout/core'
import { selectAuth } from '../../../features/authSlice'
import { useAppSelector } from '../../../hooks'
import { useDeleteFamilyMemberAccountMutation, useGetAllFamilyMemberUsersQuery } from '../../../services/FamilyMemberApi'
import { CreateAppModal } from './create-app-stepper/CreateFamilyAccountModal'
import { UpdateFamilyAccountModal } from './update-app-stepper/UpdateFamilyAccountModal'
import DeleteFamilyAccount from './DeleteFamilyAccount'
import DataTable from 'react-data-table-component';
import { Pagination } from 'react-bootstrap';
import FamilyMemberDetailModal from './FamilyMemberDetailModal'
import { useParams } from 'react-router-dom'

type Props = {
    className: string
}
const FamilyAccount: React.FC<Props> = ({ className }) => {
    const { id } = useParams();
    const { data: userData, refetch: userDataRefetch } = useGetAllFamilyMemberUsersQuery(id)
    const [showCreateFamilyAccountModal, setShowCreateFamilyAccountModal] = useState<boolean>(false)
    const { userAccountID } = useAppSelector(selectAuth);
    const { data, isLoading, refetch } = useGetAllFamilyMemberUsersQuery(userAccountID)
    const [showUpdateFamilyAccountModal, setShowUpdateFamilyAccountModal] = useState(false)
    const [editData, setEditData] = useState({});
    const editUserHandler = () => {
        setShowUpdateFamilyAccountModal((prev) => !prev);
    };

    const [showExpenseDeleteModal, setShowExpenseDeleteModal] = useState(false)
    const [expenseDeleteData, setExpenseDeleteData] = useState({});

    const deleteHandler = () => {
        setShowExpenseDeleteModal((prev) => !prev);
    };
    const [showExpenseDetailModal, setShowExpenseDetailModal] = useState(false)
    const [expenseDetailData, setExpenseDetailData] = useState({});
    const expenseDetailHandler = () => {
        setShowExpenseDetailModal((prev) => !prev);
    };

    useEffect(() => {
        if (showCreateFamilyAccountModal == false || showUpdateFamilyAccountModal == false || showExpenseDeleteModal == false) {
            refetch();
            userDataRefetch();
        }
    }, [showCreateFamilyAccountModal, showUpdateFamilyAccountModal, showExpenseDeleteModal])

    const itemsPerPage = 10; // Specify the number of items per page


    const column = [
        {
            name: "No.",
            cell: (row: any, index: number) => index + 1,
            width: "60px",
            center: true,
        },
        {
            name: "Name",
            selector: (row: any) => row?.userAccount?.firstName,
            sortable: true,
            cell: (row: any) => (
                <div className='d-flex align-items-center'>
                    <div className='symbol symbol-50px me-5'>
                        <div className="symbol-label fs-3 bg-light-info text-info text-capitalize">
                            {row?.userAccount?.firstName?.charAt(0)}
                        </div>
                    </div>
                    <div className='d-flex justify-content-start flex-column'>
                        <a href='#' className='text-dark fw-bold text-hover-primary mb-1 fs-6 text-capitalize'>
                            {row?.userAccount?.firstName} {row?.userAccount?.lastName}
                        </a>
                        <span className='text-muted fw-semibold text-muted d-block fs-7'>
                            {row?.userAccount?.email}
                        </span>
                    </div>
                </div>
            )
        },
        {
            name: "Relationship",
            selector: (row: any) => row?.familyRelationship?.title,
            sortable: true
        },
        {
            name: "Status",
            selector: (row: any) => row?.status?.title,
            // sortable: true,
            cell: (row: any) => (
                <span className='badge badge-light-primary fs-7 fw-semibold'> {row?.status?.title}</span>
            )
        },
        {
            name: "Actions",
            selector: (row: any) => row.relativeId,
            right: true,
            cell: (row: any) => (
                <div className="d-flex gap-2 justify-content-end">
                    <OverlayTrigger
                        delay={{ show: 250, hide: 350 }}
                        overlay={
                            <Tooltip>Update Account</Tooltip>
                        }
                    >
                        <div
                            className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm'
                            onClick={() => {
                                setEditData(row);
                                setShowUpdateFamilyAccountModal(true);
                            }}
                        >
                            <KTSVG path='/media/icons/duotune/art/art005.svg' className='svg-icon-3' />
                        </div>
                    </OverlayTrigger>
                    <OverlayTrigger
                        delay={{ show: 250, hide: 350 }}
                        overlay={
                            <Tooltip>Delete Account</Tooltip>
                        }
                    >
                        <div
                            className='btn btn-icon btn-bg-light btn-active-color-danger btn-sm'
                            onClick={() => {
                                setExpenseDeleteData(row.relativeId);
                                setShowExpenseDeleteModal(true);
                            }}
                        >
                            <KTSVG path='/media/icons/duotune/general/gen027.svg' className='svg-icon-3' />
                        </div>
                    </OverlayTrigger>
                    <OverlayTrigger
                        delay={{ show: 250, hide: 350 }}
                        overlay={
                            <Tooltip>
                                Expense Detail
                            </Tooltip>
                        }
                    >
                        <div className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm'
                            onClick={() => {
                                setExpenseDetailData(row);
                                expenseDetailHandler();
                            }} >
                            <KTSVG
                                path='/media/icons/duotune/arrows/arr064.svg'
                                className='svg-icon-3'
                            />
                        </div>
                    </OverlayTrigger>
                </div>
            )
        }


    ];


    const [filteredData, setFilteredData] = useState([]); // Add a new state variable

    const handleFilter = (e: any) => {
        const filterValue = e.target.value.toLowerCase();
        const filtered = data?.result?.filter((row: any) => {
            const firstName = row?.userAccount?.firstName?.toLowerCase();
            const lastName = row?.userAccount?.lastName?.toLowerCase();
            const relationship = row?.familyRelationship?.title?.toLowerCase();
            const status = row?.status?.title?.toLowerCase();

            return (
                firstName.includes(filterValue) ||
                lastName.includes(filterValue) ||
                relationship.includes(filterValue) ||
                status.includes(filterValue)
            );
        });
        setFilteredData(filtered);
    };
    return (
        <>
            <CreateAppModal show={showCreateFamilyAccountModal} handleClose={() => setShowCreateFamilyAccountModal(false)} />
            <UpdateFamilyAccountModal show={showUpdateFamilyAccountModal}
                handleClose={() => setShowUpdateFamilyAccountModal(false)} data={editData} />
            <DeleteFamilyAccount show={showExpenseDeleteModal} handleClose={() => setShowExpenseDeleteModal(false)} data={expenseDeleteData} />
            <FamilyMemberDetailModal show={showExpenseDetailModal} handleClose={() => setShowExpenseDetailModal(false)} data={expenseDetailData} />


            <PageTitle breadcrumbs={[]}>Family Account </PageTitle>
            <div className={`card ${className}`}>
                {/* begin::Header */}
                <div className='card-header border-0 pt-5'>
                    <h3 className='card-title align-items-start flex-column'>
                        <span className='card-label fw-bold fs-3 mb-1'>Family Account Listing</span>
                        {/* <div className='d-flex align-items-center position-relative my-1'>
                            <KTSVG
                                path='/media/icons/duotune/general/gen021.svg'
                                className='svg-icon-1 position-absolute ms-6'
                            />
                            <input
                                type='text'
                                data-kt-user-table-filter='search'
                                className='form-control form-control-solid w-250px ps-14'
                                placeholder='Search user'
                                onChange={handleFilter}
                            />
                        </div> */}
                        {/* <span className='text-muted mt-1 fw-semibold fs-7'>Over 500 new products</span> */}
                    </h3>
                    <div className='card-toolbar'>
                        <button className='btn btn-sm btn-light-primary' onClick={() => setShowCreateFamilyAccountModal(true)}>
                            <KTSVG path='/media/icons/duotune/arrows/arr075.svg' className='svg-icon-2' />
                            New Member
                        </button>
                    </div>
                </div>
                {/* end::Header */}
                {/* begin::Body */}
                <div className='card-body py-3'>
                    {/* begin::Table container */}
                    <div className='table-responsive'>
                        {/* <DataTable
                            columns={column}
                            // data={data?.result}
                            data={filteredData.length > 0 ? filteredData : data?.result}
                            pagination
                            noDataComponent="No matching records found"
                            progressPending={isLoading}
                            paginationPerPage={10}
                        /> */}
                        <table className='table align-middle gs-0 gy-4'>
                            <thead>
                                <tr className='fw-bold text-muted bg-light'>
                                    <th className='ps-4 min-w-280px rounded-start'>id</th>
                                    <th className='min-w-225px'>Name</th>
                                    <th className='min-w-225px'>Relationship</th>
                                    <th className='min-w-150px'>Status</th>
                                    <th className='min-w-200px text-end rounded-end pe-4'>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {!isLoading &&
                                    <>
                                        {id ?
                                            <>
                                                {userData?.result?.length > 0 ?
                                                    <>
                                                        {userData?.result.map((data: any, index: any) => (
                                                            <tr>
                                                                <td className='ps-4'>{index + 1}</td>
                                                                <td>
                                                                    <div className='d-flex align-items-center'>
                                                                        <div className='symbol symbol-50px me-5'>
                                                                            <div className="symbol-label fs-3 bg-light-info text-info text-capitalize"
                                                                            >{data?.userAccount?.firstName?.charAt(0)}</div>
                                                                        </div>
                                                                        <div className='d-flex justify-content-start flex-column'>
                                                                            <a href='#' className='text-dark fw-bold text-hover-primary mb-1 fs-6'>
                                                                                {data?.userAccount?.firstName}  {data?.userAccount?.lastName}
                                                                            </a>
                                                                            <span className='text-muted fw-semibold text-muted d-block fs-7'>
                                                                                {data?.userAccount?.email}
                                                                            </span>
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <p className='text-dark  text-hover-primary d-block mb-1 fs-6'>
                                                                        {data?.familyRelationship?.title}
                                                                    </p>
                                                                </td>

                                                                <td>
                                                                    <span className='badge badge-light-primary fs-7 fw-semibold'> {data?.status?.title}</span>
                                                                </td>
                                                                <td className='text-end'>
                                                                    <OverlayTrigger
                                                                        delay={{ show: 250, hide: 350 }}
                                                                        overlay={
                                                                            <Tooltip>
                                                                                Update Account
                                                                            </Tooltip>
                                                                        }>
                                                                        <div className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1'
                                                                            onClick={() => {
                                                                                setEditData(data);
                                                                                editUserHandler();
                                                                            }}
                                                                        >
                                                                            <KTSVG path='/media/icons/duotune/art/art005.svg' className='svg-icon-3' />
                                                                        </div>
                                                                    </OverlayTrigger>
                                                                    <OverlayTrigger
                                                                        delay={{ show: 250, hide: 350 }}
                                                                        overlay={
                                                                            <Tooltip>
                                                                                Delete Account
                                                                            </Tooltip>
                                                                        }>
                                                                        <div className='btn btn-icon btn-bg-light btn-active-color-danger btn-sm'
                                                                            onClick={() => {
                                                                                setExpenseDeleteData(data?.relativeId);
                                                                                deleteHandler();
                                                                            }}
                                                                        >
                                                                            <KTSVG path='/media/icons/duotune/general/gen027.svg' className='svg-icon-3' />
                                                                        </div>
                                                                    </OverlayTrigger>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </> :
                                                    <tr>
                                                        <td colSpan={5}>
                                                            <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                                                                No matching records found
                                                            </div>
                                                        </td>
                                                    </tr>
                                                }
                                            </> :
                                            <>
                                                {data?.result?.length > 0 ?
                                                    <>
                                                        {data?.result.map((data: any, index: any) => (
                                                            <tr>
                                                                <td className='ps-4'>{index + 1}</td>
                                                                <td>
                                                                    <div className='d-flex align-items-center'>
                                                                        <div className='symbol symbol-50px me-5'>
                                                                            <div className="symbol-label fs-3 bg-light-info text-info text-capitalize"
                                                                            >{data?.userAccount?.firstName?.charAt(0)}</div>
                                                                        </div>
                                                                        <div className='d-flex justify-content-start flex-column'>
                                                                            <a href='#' className='text-dark fw-bold text-hover-primary mb-1 fs-6'>
                                                                                {data?.userAccount?.firstName}   {data?.userAccount?.middleName}  {data?.userAccount?.lastName}
                                                                            </a>
                                                                            <span className='text-muted fw-semibold text-muted d-block fs-7'>
                                                                                {data?.userAccount?.email}
                                                                            </span>
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <p className='text-dark  text-hover-primary d-block mb-1 fs-6'>
                                                                        {data?.familyRelationship?.title}
                                                                    </p>
                                                                </td>

                                                                <td>
                                                                    <span className='badge badge-light-primary fs-7 fw-semibold'> {data?.status?.title}</span>
                                                                </td>
                                                                <td className='text-end'>
                                                                    <OverlayTrigger
                                                                        delay={{ show: 250, hide: 350 }}
                                                                        overlay={
                                                                            <Tooltip>
                                                                                Update Account
                                                                            </Tooltip>
                                                                        }>
                                                                        <div className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1'
                                                                            onClick={() => {
                                                                                setEditData(data);
                                                                                editUserHandler();
                                                                            }}
                                                                        >
                                                                            <KTSVG path='/media/icons/duotune/art/art005.svg' className='svg-icon-3' />
                                                                        </div>
                                                                    </OverlayTrigger>
                                                                    <OverlayTrigger
                                                                        delay={{ show: 250, hide: 350 }}
                                                                        overlay={
                                                                            <Tooltip>
                                                                                Delete Account
                                                                            </Tooltip>
                                                                        }>
                                                                        <div className='btn btn-icon btn-bg-light btn-active-color-danger btn-sm'
                                                                            onClick={() => {
                                                                                setExpenseDeleteData(data?.relativeId);
                                                                                deleteHandler();
                                                                            }}
                                                                        >
                                                                            <KTSVG path='/media/icons/duotune/general/gen027.svg' className='svg-icon-3' />
                                                                        </div>
                                                                    </OverlayTrigger>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </> :
                                                    <tr>
                                                        <td colSpan={5}>
                                                            <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                                                                No matching records found
                                                            </div>
                                                        </td>
                                                    </tr>
                                                }
                                            </>}
                                    </>
                                }
                                {isLoading && (
                                    <tr>
                                        <td colSpan={5} className="text-center">Loading ....</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                        {/* end::Table */}
                    </div>
                    {/* end::Table container */}
                </div>
                {/* begin::Body */}
            </div>

        </>
    )
}

export default FamilyAccount