import { useEffect, useState } from 'react'
import ReactApexChart from 'react-apexcharts'
import { KTSVG } from '../../../_metronic/helpers'
import TextField from '../../../components/textFields/TextField'
import { useGetExpenseReportByStatusQuery } from '../../../services/ReportAndAnalyticsApi'
import labelKey from "../../localization/label.json"
const ExpenseReportStatusChart = () => {
    const [filterByStartDate, setFilterByStartDate] = useState("01/01/0001");
    const [filterByEndDate, setFilterByEndDate] = useState("01/01/0001");
    const { data, refetch } = useGetExpenseReportByStatusQuery({
        startDate: filterByStartDate,
        endDate: filterByEndDate,
    })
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
    useEffect(() => {
        refetch();
        if (filterByStartDate === "" || filterByEndDate === "") {
            refetch();
        }

    }, [filterByStartDate, filterByEndDate]);

    const pieChartOptions: ApexCharts.ApexOptions = {
        chart: {
            type: 'donut',
        },
        labels: data?.result?.map((status: any) => status?.statusName) || [],
        legend: {
            show: true,
            // position: 'bottom',
        },
        colors: ['#3498db', '#07bc0c', '#e74c3c', '#f1c40f'],
        responsive: [
            {
                breakpoint: 480,
                options: {
                    chart: {
                        width: 250,
                    },
                    legend: {
                        position: 'bottom',
                    },
                },
            },
        ],
        tooltip: {
            y: {
                formatter: function (value: any) {
                    return `$${value.toLocaleString('en-US')}`;
                },
            },
        },
    };

    const pieChartSeries = data?.result?.map((status: any) => status?.amount) || [];
    // console.log("Pie Chart Series:", pieChartSeries);

    return (
        <>
            <div className='d-flex justify-content-between align-items-center mb-10'>
                <h2>{labelKey.expenseByStatus}</h2>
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
                                <TextField
                                    label={`${labelKey.startDate}:`}
                                    type="date"
                                    max="9999-12-31"
                                    fieldClass='mb-5'
                                    value={filterByStartDate}
                                    onChange={handleStartDate}
                                />
                                <TextField
                                    label={`${labelKey.endDate}:`}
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
            <div className='approver-report mt-12 mb-10 d-flex d-md-inline justify-content-center'>
                <ReactApexChart options={pieChartOptions} series={pieChartSeries} type="donut" height={300} />
            </div>
        </>
    )
}

export default ExpenseReportStatusChart