import 'bootstrap-daterangepicker/daterangepicker.css'
import React, { Fragment, useCallback, useEffect, useState } from 'react'
import 'react-image-lightbox/style.css'
import 'react-tooltip/dist/react-tooltip.css'
import labelKey from "../../localization/label.json"
import { useSearchParams } from 'react-router-dom';
import UserEmailExpenseLineitems from './UserEmailExpenseLineItems'
import UserEmailExpenseReport from './UserEmailExpenseReport'


const UserEmailReport: React.FC = () => {
    const [searchParams] = useSearchParams();
    const userGUID = searchParams.get('token');
    const [activeTab, setActiveTab] = useState(() => {
        const storageKey = userGUID ? `activeTab_${userGUID}` : 'activeTab';
        return sessionStorage.getItem(storageKey) || '';
    });
    const handleTabChange = (status: string) => {
        setActiveTab(status);
        const storageKey = userGUID ? `activeTab_${userGUID}` : 'activeTab';
        sessionStorage.setItem(storageKey, status);
    };

    return (
        <>

            <div className={`card`}>
                <div className='card-header align-items-center border-0 pt-5'>
                    <div className='d-flex align-items-center gap-2 overflow-auto'>
                        <div className='btn-group overflow-auto' style={{ minWidth: "max-content" }}>

                            <button
                                type='button'
                                className={`btn btn-sm ${activeTab === '' ? 'btn-primary' : 'btn-light-primary'}`}
                                onClick={() => handleTabChange('')}
                            >
                                {labelKey.expenseReport}
                            </button>
                            <button
                                type='button'
                                className={`btn btn-sm ${activeTab === 'expenseLineItems' ? 'btn-primary' : 'btn-light-primary'}`}
                                onClick={() => handleTabChange('expenseLineItems')}
                            >
                                {labelKey.expenseLineItems}
                            </button>

                        </div>
                    </div>

                </div>
                {activeTab === 'expenseLineItems' ? (
                    <>
                        <UserEmailExpenseLineitems />
                    </>
                ) : (
                    <>
                        <UserEmailExpenseReport />
                    </>

                )}

            </div>
        </>


    )
}

export default UserEmailReport