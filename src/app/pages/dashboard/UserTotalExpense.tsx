/* eslint-disable jsx-a11y/anchor-is-valid */
import ApexCharts, { ApexOptions } from 'apexcharts'
import React, { useEffect, useRef } from 'react'
import { getCSS, getCSSVariableValue } from '../../../_metronic/assets/ts/_utils'
import { useThemeMode } from '../../../_metronic/partials/layout/theme-mode/ThemeModeProvider'
import { selectAuth } from '../../../features/authSlice'
import { useAppSelector } from '../../../hooks'
import { useGetTotalExpenseProfileQuery } from '../../../services/DashboardApi'

type Props = {
    className?: string
}

const UserTotalExpense: React.FC<Props> = ({ className }) => {
    const { userAccountID } = useAppSelector(selectAuth);
    const { data: getTotalExpenseProfile , refetch} = useGetTotalExpenseProfileQuery({ userAccountId: userAccountID });
    const chartRef = useRef<HTMLDivElement | null>(null)
    const { mode } = useThemeMode()

    useEffect(() => {
        const chart = refreshChart()

        return () => {
            if (chart) {
                chart.destroy()
            }
        }
        refetch();
    }, [chartRef, mode, getTotalExpenseProfile?.result])

    const refreshChart = () => {
        if (!chartRef.current || !getTotalExpenseProfile?.result) {
            return
        }

        const height = parseInt(getCSS(chartRef.current, 'height'))

        // const chart = new ApexCharts(chartRef.current, getChartOptions(height))
        const chartOptions = getChartOptions(height, getTotalExpenseProfile?.result || {});
        const chart = new ApexCharts(chartRef.current, chartOptions);

        if (chart) {
            chart.render()
        }

        return chart
    }

    return (
        <div className={`card ${className}`}>
            {/* begin::Header */}
            <div className='card-header border-0 pt-5'>
                {/* begin::Title */}
                <h3 className='card-title align-items-start flex-column'>
                    <span className='card-label fw-bold fs-3 mb-1'>User Total Expense</span>
                </h3>
                {/* end::Title */}
            </div>

            {/* begin::Body */}
            <div className='card-body'>
                <div ref={chartRef} id='kt_charts_widget_1_chart' style={{ height: '350px' }} />
            </div>
            {/* end::Body */}
        </div>
    )
}

export { UserTotalExpense }

function getChartOptions(height: number, apiData: any): ApexOptions {
    const labelColor = getCSSVariableValue('--bs-gray-500')
    const seriesData = [
        apiData.totalExpense,
        apiData.totalDraftedExpense,
        apiData.totalApprovedExpense,
        apiData.totalPendingExpense,
        apiData.totalRejectedExpense,
        apiData.totalClarificationExpense,
        apiData.totalApproveAmount,
        apiData.totalPendingAmount,
    ];

    const categories = [
        'Total Expense',
        'Total Drafted Expense',
        'Total Approved Expense',
        'Total Pending Expense',
        'Total Rejected Expense',
        'Total Clarification Expense',
        'Approved Amount',
        'Pending Amount',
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
            type: 'line',
            height: height,
            toolbar: {
                show: false,
            },
        },
        xaxis: {
            categories: categories,
            labels: {
                style: {
                    colors: labelColor,
                    fontSize: '12px',
                },
            },
        },
        legend: {
            show: true,
        },
        dataLabels: {
            enabled: false,
        },
        stroke: {
            show: true,
            width: 2,
            dashArray: [0, 8, 5]
        },
        tooltip: {
            y: [
                {
                    title: {
                        formatter: function (val) {
                            return val + " (mins)"
                        }
                    }
                },
                {
                    title: {
                        formatter: function (val) {
                            return val + " per session"
                        }
                    }
                },
                {
                    title: {
                        formatter: function (val) {
                            return val;
                        }
                    }
                }
            ]
        },
        grid: {
            borderColor: '#f1f1f1',
        }
    }
}
