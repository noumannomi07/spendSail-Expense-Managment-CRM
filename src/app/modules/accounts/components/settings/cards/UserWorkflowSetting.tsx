import { useEffect } from 'react';
import CurrencyComp from '../../../../../../components/currencyComponent/CurrencyComp';
import { selectAuth } from '../../../../../../features/authSlice';
import { useAppSelector } from '../../../../../../hooks';
import { useGetWorkflowApproversQuery, useGetWorkflowByUserAccountIdQuery } from '../../../../../../services/WorkFlowApi';
import labelKey from "../../../../../localization/label.json";

const UserWorkflowSetting = () => {
    const { data, isLoading, refetch } = useGetWorkflowApproversQuery('');
    useEffect(() => {
        refetch()
    }, [])

    return (
        <div className='card mb-5 mb-xl-10'>
            <div
                className='card-header border-0 cursor-pointer'
                role='button'
                data-bs-toggle='collapse'
                data-bs-target='#worflow_setting'
                aria-expanded='true'
                aria-controls='worflow_setting'
            >
                <div className='card-title m-0'>
                    <h3 className='fw-bold m-0'>Approvers Workflow ({data?.result?.workflowTypeName} - Workflow)</h3>
                </div>
            </div>
            {data?.result?.workflowTypeId !== 3 &&
                <div id='worflow_setting' className='collapse show'>
                    <div className='card-body border-top px-9 pt-3 pb-4'>

                        <div className='table-responsive'>
                            <table className="table align-middle gs-0 gy-4">
                                <thead>
                                    <tr className='fw-bold text-muted bg-light'>
                                        <th className='ps-4'>{labelKey.level}</th>
                                        <th>{labelKey.approvers}</th>
                                        <th className='min-w-140px'>{labelKey.maximumAmount}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {!isLoading &&
                                        <>
                                            {data?.result?.workflowApproversData?.length > 0 ? <>
                                                {data?.result?.workflowApproversData?.map((approverData: any, index: any) => (
                                                    <tr key={index}>
                                                        <td className='ps-4'>{approverData?.approverLevel}</td>
                                                        <td>
                                                            <div className='d-flex align-items-center'>
                                                                <div className='symbol symbol-50px me-5'>
                                                                    <div className="symbol-label fs-3 bg-light-info text-info text-capitalize"
                                                                    >
                                                                        {approverData?.fullName?.charAt(0)}
                                                                    </div>

                                                                </div>
                                                                <div className='d-flex justify-content-start flex-column'>
                                                                    <span className='text-dark fw-semibold  mb-1 fs-6 text-capitalize'>
                                                                        {approverData?.fullName}
                                                                    </span>
                                                                    <span className='text-muted fw-semibold text-muted d-block fs-7 text-lowercase'>
                                                                        {approverData?.managerEmail}
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td><CurrencyComp amount={approverData?.mgrApproveMaxLimit} /></td>
                                                    </tr>
                                                ))}
                                            </>
                                                :
                                                <tr>
                                                    <td colSpan={3}>
                                                        <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                                                            {labelKey.noMatchingRecordsFound}
                                                        </div>
                                                    </td>
                                                </tr>
                                            }
                                        </>}
                                    {isLoading && (
                                        <tr>
                                            <td colSpan={8} className="text-center">{labelKey.loading} ....</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            }
        </div>
    )
}

export default UserWorkflowSetting