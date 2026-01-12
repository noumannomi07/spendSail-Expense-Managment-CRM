import React, { useEffect } from 'react'
import { useGetLatestBudgetQuery } from '../../../services/BudgetApi'
import { useAppSelector } from '../../../hooks'
import { selectAuth } from '../../../features/authSlice'
import labelKey from "../../localization/label.json"

type props={
    col:any
}

const LatestBudget = ({col}:props) => {

    const { userAccountID } = useAppSelector(selectAuth);
    const { data, refetch } = useGetLatestBudgetQuery({
        userAccountId: userAccountID
    })
    useEffect(() => {
        refetch()
    }, [])

    return (
        <>
            <div className="container">
                <div className="row justify-content-center">
                    <div className={`${col} bg-primary text-white py-3 remaining-budget`}>
                        <div className='d-flex gap-3 align-items-center justify-content-center'>
                            <label className='fs-4 fw-bold mb-0'>{labelKey.remaningBudget}:</label>
                            <p className='fs-4 fw-bold mb-0'>${data?.result?.remainingBudget}</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default LatestBudget