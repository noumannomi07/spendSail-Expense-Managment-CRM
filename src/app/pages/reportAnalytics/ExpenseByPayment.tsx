import { useCallback, useEffect, useState } from 'react';
import Lightbox from 'react-image-lightbox';
import 'react-image-lightbox/style.css';
import { KTSVG } from '../../../_metronic/helpers';
import CurrencyComp from '../../../components/currencyComponent/CurrencyComp';
import DateComp from '../../../components/dateComponent/DateComp';
import Pagination from '../../../components/pagination/Pagination';
import { selectAuth } from '../../../features/authSlice';
import { useAppSelector } from '../../../hooks';
import { useGetPaymentMethodLookupQuery } from '../../../services/GeneralApi';
import { useExpenseByPaymentQuery } from '../../../services/ReportAndAnalyticsApi';
import labelKey from "../../localization/label.json";
import SearchBarComponent from '../../../components/searchBar/SearchBarComponent';
import TextField from '../../../components/textFields/TextField';
import SelectField from '../../../components/textFields/SelectField';
import { debounce } from 'lodash';
import CategoriesWithIcons from '../expenseItems/CategoriesWithIcons';
import { FaEye } from 'react-icons/fa6';
import NoRecordFound from '../../../components/noRecord/NoRecordFound';
import { LoadingComponent } from '../../../components/loadingComponent/LoadingComponent';

interface LightboxData {
    imageURL: string;
}
const ExpenseByPayment = () => {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxData, setLightboxData] = useState<LightboxData>({ imageURL: '' });
    const [filterByPaymentMethod, setFilterByPaymentMethod] = useState("0");
    const { userAccountID } = useAppSelector(selectAuth)
    const { data: paymentMethodLookup } = useGetPaymentMethodLookupQuery('')
    const [filterByStartDate, setFilterByStartDate] = useState("01/01/0001");
    const [filterByEndDate, setFilterByEndDate] = useState("01/01/0001");
    const [searchStr, setSearchStr] = useState(''); // debounce search
    const [immediateSearchStr, setImmediateSearchStr] = useState('');
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(10);
    const { data, isLoading, refetch } = useExpenseByPaymentQuery(
        {
            userAccountId: userAccountID,
            paymentMethod: filterByPaymentMethod,
            startDate: filterByStartDate,
            endDate: filterByEndDate,
            pageNumber: page,
            pageSize: pageSize,
            searchstr: searchStr,
        })
    const handlePaymentMethod = (e: any) => {
        setFilterByPaymentMethod(e.target.value);
    };

    const handleStartDate = (e: any) => {
        // setFilterByStartDate(e.target.value);
        const newValue = e.target.value;
        if (newValue === '') {
            setFilterByStartDate('0001-01-01');
        } else {
            setFilterByStartDate(newValue);
        }
    };
    const handleEndDate = (e: any) => {
        // setFilterByEndDate(e.target.value);
        const newValue = e.target.value;
        if (newValue === '') {
            setFilterByEndDate('0001-01-01');
        } else {
            setFilterByEndDate(newValue);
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
        refetch();
        if (filterByPaymentMethod === "" || filterByStartDate === "" || filterByEndDate === "" || searchStr === "") {
            refetch();
        }

    }, [filterByPaymentMethod, filterByStartDate, filterByEndDate, searchStr]);
    const isPdfFile = (filePath: string | undefined) => {
        if (!filePath) return false;
        const fileExtension = filePath.toLowerCase().split('.').pop();
        return fileExtension === 'pdf';
    };
    const openPdfInBrowserOrLightbox = (attachmentFile: string | undefined) => {
        if (attachmentFile) {
            if (isPdfFile(attachmentFile)) {
                // For PDF files, open in the browser
                window.open(attachmentFile, '_blank');
            } else {
                // For image files, open in the Lightbox
                setLightboxData({ imageURL: attachmentFile });
                setLightboxOpen(true);
            }
        }
    };
    return (
        <>
            <div className='card'>
                <div className='card-header border-0  align-items-center'>
                    <SearchBarComponent
                        className='me-4'
                        placeholder='Expense by payment'
                        value={immediateSearchStr}
                        onChange={handleSearchChange}
                    />
                    <div>
                        <button
                            type='button'
                            className='btn btn-sm btn-light-primary me-3'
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
                                <div>
                                    <SelectField
                                        label={`${labelKey.paymentMethod}:`}
                                        value={filterByPaymentMethod}
                                        onChange={handlePaymentMethod}>
                                        <option value={0}>{labelKey.selectPayment}</option>
                                        {paymentMethodLookup?.result?.map((data: any, index: any) => (
                                            <option key={data?.id} value={data?.id}>{data?.value}</option>
                                        ))}
                                    </SelectField>
                                    <TextField
                                        label={`${labelKey.startDate}:`}
                                        labelClass='mt-5'
                                        type="date"
                                        max="9999-12-31"
                                        value={filterByStartDate}
                                        onChange={handleStartDate}
                                    />
                                    <TextField
                                        label={`${labelKey.endDate}:`}
                                        labelClass='mt-5'
                                        type="date"
                                        max="9999-12-31"
                                        value={filterByEndDate}
                                        onChange={handleEndDate}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='card-body py-3'>
                    <div className="row">
                        <div className="col-md-12">
                            <div className='table-responsive table-height'>
                                <table className='table table-row-dashed table-row-gray-300 align-middle gs-0 gy-4'>
                                    <thead>
                                        <tr className='fw-bold text-muted'>
                                            <th className='ps-4 rounded-start text-center w-60px'>{labelKey.sr}</th>
                                            <th>{labelKey.category}</th>
                                            <th>{labelKey.currency}</th>
                                            <th>{labelKey.amount}</th>
                                            <th>{labelKey.vendor}</th>
                                            <th>{labelKey.paymentMethod}</th>
                                            <th>{labelKey.itemDate}</th>
                                            <th>{labelKey.attachment}</th>
                                            <th className='rounded-end'>{labelKey.description}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {!isLoading &&
                                            <>
                                                {data?.result?.data?.length > 0 ? (
                                                    <>
                                                        {data?.result?.data?.map((itemData: any, index: any) => (
                                                            <tr key={index}>
                                                                <td className='text-center'>
                                                                    {(page - 1) * pageSize + index + 1}
                                                                </td>
                                                                <td className='ps-5'>
                                                                    {/* {itemData?.expenseCategory?.title} */}
                                                                    <CategoriesWithIcons itemData={itemData} />
                                                                </td>
                                                                {/* <td>{itemData?.expenseSubCategory?.title}</td> */}
                                                                <td>{itemData?.currency?.title}</td>
                                                                <td><CurrencyComp amount={itemData?.amount} /></td>
                                                                <td>{itemData?.vendor?.name !== " " ? itemData?.vendor?.name : "N/A"}</td>
                                                                <td>{itemData?.paymentMethod?.title}</td>
                                                                <td><DateComp formattedDate={itemData.itemDate} /></td>
                                                                <td>
                                                                    {itemData?.attachmentFile === "undefined" || itemData?.attachmentFile === "" || itemData?.attachmentFile === "null" || itemData?.attachmentFile === null ?
                                                                        <span className='ps-9'>N/A</span> :
                                                                        <FaEye className='ms-10' onClick={() => openPdfInBrowserOrLightbox(itemData?.attachmentFile)} />
                                                                    }
                                                                    {lightboxOpen && (
                                                                        <Lightbox
                                                                            mainSrc={lightboxData.imageURL}
                                                                            onCloseRequest={() => setLightboxOpen(false)}
                                                                            imageCaption="Attachment"
                                                                            enableZoom={true}
                                                                            imagePadding={50}
                                                                        />
                                                                    )}
                                                                </td>
                                                                <td>{itemData?.itemDetail?.length > 60 ? `${itemData?.itemDetail.substring(0, 40)}...` : itemData?.itemDetail}</td>

                                                            </tr>
                                                        ))}
                                                    </>
                                                ) :
                                                    (
                                                        <tr>
                                                            <td colSpan={10}>
                                                                <NoRecordFound />
                                                            </td>
                                                        </tr>
                                                    )
                                                }
                                            </>
                                        }
                                        {isLoading && (
                                            <tr>
                                                <td colSpan={10} className="text-center">
                                                    <LoadingComponent />
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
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
        </>
    )
}

export default ExpenseByPayment