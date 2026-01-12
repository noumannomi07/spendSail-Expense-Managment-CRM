import { debounce } from 'lodash';
import { useCallback, useEffect, useState } from 'react';
import { FaArrowDown, FaArrowUp } from 'react-icons/fa';
import ReactReadMoreReadLess from "react-read-more-read-less";
import { Tooltip } from 'react-tooltip';
import { KTSVG } from '../../../../_metronic/helpers';
import DateComp from '../../../../components/dateComponent/DateComp';
import Pagination from '../../../../components/pagination/Pagination';
import SearchBarComponent from '../../../../components/searchBar/SearchBarComponent';
import { useGetAllActiveExpenseViolationsQuery } from '../../../../services/OrgSettingsApi';
import labelKey from '../../../localization/label.json';
import ActiveExpenseViolationConfirmationModal from './ActiveExpenseViolationConfirmationModal';
import AddUpdateActiveExpenseVioloationModal from './AddUpdateActiveExpenseVioloationModal';
import NoRecordFound from '../../../../components/noRecord/NoRecordFound';
import { LoadingComponent } from '../../../../components/loadingComponent/LoadingComponent';

const ActiveExpenseViolationPage = () => {
    const [pageNumber, setPageNumber] = useState(1)
    const [pageSize, setPageSize] = useState(10);
    const [searchStr, setSearchStr] = useState(''); // debounce search
    const [sortBy, setSortBy] = useState("createDT");
    const [sortOrder, setSortOrder] = useState("desc");
    const [sortedColumn, setSortedColumn] = useState("createDT");
    const [filterByStatus, setFilterByStatus] = useState("");
    const [immediateSearchStr, setImmediateSearchStr] = useState('');

    const { data, isLoading, refetch } = useGetAllActiveExpenseViolationsQuery({
        pageNumber: pageNumber,
        pageSize: pageSize,
        searchStr: searchStr,
        sortBy: sortBy,
        sortOrder: sortOrder,
        filterByStatus: filterByStatus
    })
    const [showAddUpdateExpenseViolationModal, setShowAddUpdateExpenseViolationModal] = useState(false)
    const [showDepartmentEdit, setShowDepartmentEdit] = useState({})
    const expenseViolationModalHandler = () => {
        setShowAddUpdateExpenseViolationModal((prev) => !prev);
    };
    const [showExpenseViolationActiveConfirmationModal, setShowExpenseViolationActiveConfirmationModal] = useState(false)
    const expenseViolationActiveConfirmationHandler = () => {
        setShowExpenseViolationActiveConfirmationModal((prev) => !prev);
    };
    const handlePageSizeChange = (e: any) => {
        const newSize = parseInt(e.target.value);
        setPageSize(newSize);
        setPageNumber(1); // Reset page number to 1
    };
    // pagination
    const handlePageClick = (e: any) => {
        setPageNumber(e.selected + 1);
    };
    //per page record
    const handlePageRecords = (e: any) => {
        setPageNumber(1); // Reset the page to 1
    };
    const handleSort = (property: string) => {
        setSortBy(property);
        if (sortedColumn === property) {
            setSortOrder(prevSortOrder => (prevSortOrder === "asc" ? "desc" : "asc"));
        } else {
            setSortedColumn(property);
            setSortOrder("asc");
        }
        // Perform additional sorting logic...
    };
    const handleSearchChange = (e: any) => {
        const { value } = e.target;
        setImmediateSearchStr(value); // Update immediate search state
        delayedSearch(value); // Update debounced search state
    };

    const delayedSearch = useCallback(
        debounce((searchValue) => {
            setSearchStr(searchValue);
        }, 500),
        []
    );
    useEffect(() => {
        if (searchStr === "" ||
            sortOrder === "" ||
            sortBy === "") {
            refetch();
        }
    }, [searchStr, sortOrder, sortBy]);


    
    return (
        <>
            <AddUpdateActiveExpenseVioloationModal show={showAddUpdateExpenseViolationModal}
                handleClose={() => setShowAddUpdateExpenseViolationModal(false)} data={showDepartmentEdit} refetch={refetch} />
            <ActiveExpenseViolationConfirmationModal show={showExpenseViolationActiveConfirmationModal} handleClose={() => setShowExpenseViolationActiveConfirmationModal(false)} data={showDepartmentEdit} refetch={refetch} />

            <div className='card mb-5'>
                <div className='card-header border-0 pt-6'>
                    <SearchBarComponent
                        placeholder='Active Expense Violation'
                        value={immediateSearchStr}
                        onChange={handleSearchChange}
                    />
                    <div className='d-flex align-items-center ms-auto'>
                        <div className='card-toolbar'>
                            <button className='btn btn-sm btn-light-primary'
                                onClick={() => {
                                    setShowDepartmentEdit(true);
                                    expenseViolationModalHandler();
                                }}
                            >
                                <KTSVG path='/media/icons/duotune/arrows/arr075.svg' className='svg-icon-2' />
                                {labelKey.addActiveExpenseViolation}
                            </button>
                        </div>
                    </div>
                </div>
                <div className='card-body py-8'>
                    <div className="row w-100">
                        <div className="col-md-12">
                            <div className='table-responsive table-height'>
                                <table className='table table-row-dashed table-row-gray-300 align-middle gs-0 gy-4'>
                                    <thead>
                                        <tr className='fw-bold text-muted'>
                                            <th className='ps-4 rounded-start'>{labelKey.sr}</th>
                                            <th onClick={() => handleSort("userEntryAmount")}>
                                                <div className='table-arrow'>
                                                    {labelKey.userEntryAmount}
                                                    {sortedColumn === "userEntryAmount" ? (
                                                        <>
                                                            {sortOrder === "desc" ? <FaArrowDown /> : <FaArrowUp />}
                                                        </>
                                                    ) :
                                                        ''
                                                    }
                                                </div>
                                            </th>
                                            <th onClick={() => handleSort("ocrAmount")}>
                                                <div className='table-arrow'>
                                                    {labelKey.ocrAmount}
                                                    {sortedColumn === "ocrAmount" ? (
                                                        <>
                                                            {sortOrder === "desc" ? <FaArrowDown /> : <FaArrowUp />}
                                                        </>
                                                    ) :
                                                        ''
                                                    }
                                                </div>
                                            </th>
                                            <th onClick={() => handleSort("expenseReport")}>
                                                <div className='table-arrow'>
                                                    {labelKey.expenseReport}
                                                    {sortedColumn === "expenseReport" ? (
                                                        <>
                                                            {sortOrder === "desc" ? <FaArrowDown /> : <FaArrowUp />}
                                                        </>
                                                    ) :
                                                        ''
                                                    }
                                                </div>
                                            </th>

                                            <th onClick={() => handleSort("ocrDate")}>
                                                <div className='table-arrow'>
                                                    {labelKey.ocrDate}
                                                    {sortedColumn === "ocrDate" ? (
                                                        <>
                                                            {sortOrder === "desc" ? <FaArrowDown /> : <FaArrowUp />}
                                                        </>
                                                    ) :
                                                        ''
                                                    }
                                                </div>
                                            </th>
                                            <th onClick={() => handleSort("invoiceDate")}>
                                                <div className='table-arrow'>
                                                    {labelKey.invoiceDate}
                                                    {sortedColumn === "invoiceDate" ? (
                                                        <>
                                                            {sortOrder === "desc" ? <FaArrowDown /> : <FaArrowUp />}
                                                        </>
                                                    ) :
                                                        ''
                                                    }
                                                </div>
                                            </th>
                                            <th onClick={() => handleSort("description")}>
                                                <div className='table-arrow'>
                                                    {labelKey.description}
                                                    {sortedColumn === "description" ? (
                                                        <>
                                                            {sortOrder === "desc" ? <FaArrowDown /> : <FaArrowUp />}
                                                        </>
                                                    ) :
                                                        ''
                                                    }
                                                </div>
                                            </th>
                                            <th onClick={() => handleSort("isActive")}>
                                                <div className='table-arrow'>
                                                    {labelKey.status}
                                                    {sortedColumn === "isActive" ? (
                                                        <>
                                                            {sortOrder === "desc" ? <FaArrowDown /> : <FaArrowUp />}
                                                        </>
                                                    ) :
                                                        ''
                                                    }
                                                </div>
                                            </th>
                                            <th className='text-end rounded-end pe-4'>{labelKey.action}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {!isLoading &&
                                            <>
                                                {data?.result?.data?.length > 0 ? (
                                                    <>
                                                        {data?.result?.data?.map((data: any, index: any) => (
                                                            <tr key={index}>
                                                                <td className='ps-4'>{(pageNumber - 1) * pageSize + index + 1}</td>
                                                                <td>{data?.userEntryAmount}</td>
                                                                <td>{data?.ocrAmount}</td>
                                                                <td>{data?.expenseReport?.name}</td>
                                                                <td><DateComp formattedDate={data?.ocrDate} /> </td>
                                                                <td><DateComp formattedDate={data?.invoiceDate} /></td>
                                                                <td className='w-300px text-wrap'>
                                                                    {data && data.description && <ReactReadMoreReadLess
                                                                        charLimit={30}
                                                                        readMoreText={"Read more"}
                                                                        readLessText={"Read less"}
                                                                        readMoreClassName="readMore"
                                                                        readLessClassName="readLess"
                                                                    >
                                                                        {data.description}
                                                                    </ReactReadMoreReadLess>}
                                                                </td>
                                                                <td>
                                                                    <div className='d-flex align-items-center gap-2'>
                                                                        {data?.isActive === true ? <span className="badge badge-light-success fs-7 fw-semibold">{labelKey.active}</span> :
                                                                            <span className="badge badge-light-danger fs-7 fw-semibold">{labelKey.inActive}</span>}
                                                                        <div className="form-check form-switch">
                                                                            <input
                                                                                className="form-check-input cursor-pointer"
                                                                                type="checkbox"
                                                                                role="switch"
                                                                                id={`flexSwitchCheckChecked-${data?.activeExpenseViolationId}`}
                                                                                checked={data?.isActive}
                                                                                onChange={() => {
                                                                                    setShowDepartmentEdit(data);
                                                                                    expenseViolationActiveConfirmationHandler();
                                                                                }}
                                                                            />
                                                                            <label className="form-check-label" htmlFor={`flexSwitchCheckChecked-${data?.activeExpenseViolationId}`}></label>
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <div className='d-flex align-items-center justify-content-end gap-2' >
                                                                        <Tooltip id="update-department" place="bottom" />
                                                                        <div
                                                                            data-tooltip-id="update-department" data-tooltip-content={labelKey.updateActiveExpenseViolation}
                                                                            className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1'
                                                                            onClick={() => {
                                                                                setShowDepartmentEdit(data);
                                                                                expenseViolationModalHandler();
                                                                            }}
                                                                        >
                                                                            <KTSVG path='/media/icons/duotune/art/art005.svg' className='svg-icon-3' />
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </>) : (
                                                    <tr>
                                                        <td colSpan={7}>
                                                            <NoRecordFound />
                                                        </td>
                                                    </tr>
                                                )}
                                            </>}
                                        {isLoading && (
                                            <tr>
                                                <td colSpan={7} className="text-center">
                                                    <LoadingComponent />
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                    {/* end::Table body */}
                                </table>
                            </div>
                            <Pagination
                                totalResult={data?.result?.totalRecords === 0 ? 0 : ((data?.result?.pageNumber - 1) * data?.result?.pageSize) + 1}
                                toResult={data?.result?.totalRecords === 0 ? 0 : Math.min(data?.result?.pageNumber * data?.result?.pageSize, data?.result?.totalRecords)}
                                ofResult={data?.result?.totalRecords}
                                onChange={handlePageSizeChange}
                                pageSize={pageSize}
                                onPageChange={handlePageClick}
                                pageCount={data?.result?.totalPages || 0}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ActiveExpenseViolationPage