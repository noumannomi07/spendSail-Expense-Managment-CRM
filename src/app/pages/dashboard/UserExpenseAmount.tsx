/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useRef, useState } from 'react'
import ApexCharts, { ApexOptions } from 'apexcharts'
import { useThemeMode } from '../../../_metronic/partials/layout/theme-mode/ThemeModeProvider'
import { getCSS, getCSSVariableValue } from '../../../_metronic/assets/ts/_utils'
import { useGetUserExpenseDataGraphQuery } from '../../../services/DashboardApi'


type Props = {
    className?: string
}

const UserExpenseAmount: React.FC<Props> = ({ className }) => {
    const [filterBy, setFilterBy] = useState("week")
    const { data: getUserExpenseDataGraph, refetch: refetchUserExpenseGraphData } = useGetUserExpenseDataGraphQuery({ FilterBy: filterBy });

    const chartRef = useRef<HTMLDivElement | null>(null)
    const { mode } = useThemeMode()
    const refreshMode = () => {
        if (!chartRef.current || !getUserExpenseDataGraph?.result) {
            return
        }

        const height = parseInt(getCSS(chartRef.current, 'height'))

        const chart = new ApexCharts(chartRef.current, getChartOptions(height, getUserExpenseDataGraph.result))
        if (chart) {
            chart.render()
        }

        return chart
    }

    useEffect(() => {
        const chart = refreshMode()

        return () => {
            if (chart) {
                chart.destroy()
            }
        }
        refetchUserExpenseGraphData();
    }, [chartRef, mode, filterBy, getUserExpenseDataGraph?.result])

    const handleFilterClick = (filter: string) => {
        setFilterBy(filter);
        // refetchUserExpenseGraphData({ FilterBy: filter  });
    };
    return (
        <div className={`card`} style={{borderRadius:'20px',boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.25)'}}>
            {/* begin::Header */}
            <div className='card-header border-0 pt-5'>
                <h3 className='card-title align-items-start flex-column'>
                    <span className='card-label fw-bold fs-3 mb-1'>Expense Amount</span>

                    {/* <span className='text-muted fw-semibold fs-7'>More than 1000 new records</span> */}
                </h3>

                {/* begin::Toolbar */}
                <div className='card-toolbar' data-kt-buttons='true'>
                    <a
                        className={`btn btn-sm btn-color-muted btn-active btn-active-primary px-4 me-1 ${filterBy === 'year' ? 'active' : ''}`}
                        id='kt_charts_widget_3_year_btn'
                        onClick={() => handleFilterClick('year')}
                    >
                        Year
                    </a>

                    <a
                        className={`btn btn-sm btn-color-muted btn-active btn-active-primary px-4 me-1 ${filterBy === 'month' ? 'active' : ''}`}
                        id='kt_charts_widget_3_month_btn'
                        onClick={() => handleFilterClick('month')}
                    >
                        Month
                    </a>

                    <a
                        className={`btn btn-sm btn-color-muted btn-active btn-active-primary px-4 ${filterBy === 'week' ? 'active' : ''}`}
                        id='kt_charts_widget_3_week_btn'
                        onClick={() => handleFilterClick('week')}
                    >
                        Week
                    </a>
                </div>

                {/* end::Toolbar */}
            </div>
            {/* end::Header */}

            {/* begin::Body */}
            <div className='card-body'>
                {/* begin::Chart */}
                <div ref={chartRef} id='kt_charts_widget_3_chart' style={{ height: '250px' }}></div>
                {/* end::Chart */}
            </div>
            {/* end::Body */}
        </div>
    )
}

export { UserExpenseAmount }

function getChartOptions(height: number, data: any): ApexOptions {
    const labelColor = getCSSVariableValue('--bs-gray-500')
    const borderColor = getCSSVariableValue('--bs-gray-200')
    const baseColor = getCSSVariableValue('--bs-info')
    const lightColor = getCSSVariableValue('--bs-info-light')
    const seriesData = [
        data.totalClaimAmount,
        data.totalApprovedAmount,
        data.totalPendingForApproveAmount,
    ];

    const categories = [
        'Total Claim Amount',
        'Total Approved Amount',
        'Total Pending for Approve Amount',
    ];
    return {
        series: [
            {
                name: 'Data',
                data: seriesData,
            },
        ],
       
        chart: {
            fontFamily: 'inherit',
            type: 'bar',
            height: height,
            toolbar: {
                show: false,
            },
        },
        plotOptions: {
            bar: {
                horizontal: false,
                columnWidth: '25%',
                borderRadius: 5,
                dataLabels: {
                    position: 'top', // Display labels on top of each bar
                },
            },
            
        },
        legend: {
            show: true,
        },
        colors: [ '#009EF7'],
        dataLabels: {
            enabled: false,
        },
        stroke: {
            show: true,
            width: 2,
            colors: ['transparent'],
        },
        xaxis: {
            categories: categories,
            // axisBorder: {
            //     show: false,
            // },
            // axisTicks: {
            //     show: false,
            // },
            labels: {
                style: {
                    colors: labelColor,
                    fontSize: '12px',
                },
            },
        },
        yaxis: {
            labels: {
                style: {
                    colors: labelColor,
                    fontSize: '12px',
                },
            },
        },
        fill: {
            opacity: 1,
        },
        grid: {
            borderColor: borderColor,
            strokeDashArray: 4,
            yaxis: {
                lines: {
                    show: true,
                },
            },
        },
        tooltip: {
            y: {
                formatter: function (value: any) {
                    return `$${value.toLocaleString('en-US')}`;
                }
            }
        }
    }
}
