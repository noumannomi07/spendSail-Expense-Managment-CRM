import ExpenseDepartmentChart from './ExpenseDepartmentChart'
import ExpenseReportByUser from './ExpenseReportByUser'
import ExpenseReportStatusChart from './ExpenseReportStatusChart'
import ExpenseStatusChart from './ExpenseStatusChart'
import ExpenseSummary from './ExpenseSummary'

const ExpenseApproverSummary = () => {
    return (
        <>
            <ExpenseSummary />
            <div className="row">
                <div className="col-md-8">
                    <div className='card mb-5 mb-xl-10'>
                        <div className='card-body p-9'>
                            <ExpenseReportByUser />
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className='card mb-5 mb-xl-10'>
                        <div className='card-body p-9'>
                            {/* <ExpenseStatusChart /> */}
                            <ExpenseReportStatusChart />
                        </div>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-md-8">
                    <div className='card mb-5 mb-xl-10'>
                        <div className='card-body p-9'>
                            <ExpenseDepartmentChart />
                        </div>
                    </div>
                </div>
            </div>

        </>

    )
}

export default ExpenseApproverSummary