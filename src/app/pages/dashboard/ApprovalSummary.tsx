import React from 'react';
import { useGetTotalExpenseProfileQuery } from '../../../services/DashboardApi';
import { useAppSelector } from '../../../hooks';
import { selectAuth } from '../../../features/authSlice';
import { KTSVG } from '../../../_metronic/helpers';

const calculateProgress = (currentValue: any, totalValue: any) => {
    return (currentValue / totalValue) * 100;
};
type props = {
    label: string,
    value: any,
    total: any,
    icon: any

}
const ProgressBar = ({ label, value, total, icon }: props) => {
    const progress = calculateProgress(value, total);

    return (
        <div className='d-flex align-items-center mb-6'>
            <div className='symbol symbol-45px w-40px me-5'>
                <span className='symbol-label bg-lighten'>
                    {/* <KTSVG
                        path={icon}
                        className='svg-icon-1 text-primary'
                    /> */}
                <img src={icon} alt="" />
                </span>
            </div>
            <div className='d-flex align-items-center w-100'>
                <div className='mb-1 pe-3 flex-grow-1 w-75'>
                    <span className='fs-5 text-gray-800 text-hover-primary fw-bold'>
                        {label}
                    </span>
                </div>
                <div className='w-100'>
                    <span className='mb-2 fw-bold text-dark'>
                        {`${progress.toFixed(2)}%`}
                    </span>
                    <div className='progress h-6px mt-2'>
                        <div
                            className='progress-bar bg-primary'
                            role='progressbar'
                            style={{ width: `${progress}%` }}
                            aria-valuenow={progress}
                            aria-valuemin={0}
                            aria-valuemax={100}
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ApprovalSummary = () => {
    const { userAccountID } = useAppSelector(selectAuth);
    const { data: getTotalExpenseProfile, refetch } = useGetTotalExpenseProfileQuery(
        { userAccountId: userAccountID }
    );

    return (
        <div
            className={`card h-100`}
            style={{
                borderRadius: '20px',
                boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.25)',
            }}
        >
            {/* begin::Header */}
            <div className='card-header border-0 pt-5'>
                {/* begin::Title */}
                <h3 className='card-title align-items-start flex-column'>
                    <span className='card-label fw-bold fs-3 mb-1'>Approval Summary</span>
                </h3>
            </div>

            <div className='card-body'>
                {getTotalExpenseProfile?.result && (
                    <>
                        <ProgressBar
                            icon='/media/figma-download/user.svg'
                            label='Pending Expense'
                            value={getTotalExpenseProfile?.result?.totalPendingExpense}
                            total={getTotalExpenseProfile?.result?.totalExpense}
                        />
                        <ProgressBar
                            icon='/media/figma-download/userCross.svg'
                            label='Approved Expense'
                            value={getTotalExpenseProfile?.result?.totalApprovedExpense}
                            total={getTotalExpenseProfile?.result?.totalExpense}
                        />
                        <ProgressBar
                            icon='/media/figma-download/crossCircle.svg'
                            label='Rejected Expense'
                            value={getTotalExpenseProfile?.result?.totalRejectedExpense}
                            total={getTotalExpenseProfile?.result?.totalExpense}
                        />
                        <ProgressBar
                            icon='/media/figma-download/calarification.svg'
                            label='Clarification Expense'
                            value={getTotalExpenseProfile?.result?.totalClarificationExpense}
                            total={getTotalExpenseProfile?.result?.totalExpense}
                        />
                    </>
                )}
            </div>
            {/* end::Body */}
        </div>
    );
};

export default ApprovalSummary;
