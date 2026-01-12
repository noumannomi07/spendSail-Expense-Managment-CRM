/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useRef } from 'react'
import ApexCharts, { ApexOptions } from 'apexcharts'
import { useThemeMode } from '../../../_metronic/partials/layout/theme-mode/ThemeModeProvider'
import { getCSS, getCSSVariableValue } from '../../../_metronic/assets/ts/_utils'
import { KTSVG } from '../../../_metronic/helpers'
import { Dropdown1 } from '../../../_metronic/partials'
import { useGetUserGraphQuery } from '../../../services/DashboardApi'

type Props = {
    className?: string
}

const UserDataChart: React.FC<Props> = ({ className }) => {
    const { data: getUserGraphData,refetch } = useGetUserGraphQuery('');
    const chartRef = useRef<HTMLDivElement | null>(null)
    const { mode } = useThemeMode()

    useEffect(() => {
        const chart = refreshChart()

        return () => {
            if (chart) {
                chart.destroy()
            }
        }
        refetch()
    }, [chartRef, mode,getUserGraphData?.result])

    const refreshChart = () => {
        if (!chartRef.current || !getUserGraphData?.result) {
            return
        }

        const height = parseInt(getCSS(chartRef.current, 'height'))

        // const chart = new ApexCharts(chartRef.current, getChartOptions(height))
        const chartOptions = getChartOptions(height, getUserGraphData?.result || {});
        const chart = new ApexCharts(chartRef.current, chartOptions);

        if (chart) {
            chart.render()
        }

        return chart
    }

    return (
        <div className={`card`} style={{borderRadius:'20px',boxShadow: '0px 0px 10px 0px rgba(0, 0, 0, 0.25)'}}>
            {/* begin::Header */}
            <div className='card-header border-0 pt-5'>
                {/* begin::Title */}
                <h3 className='card-title align-items-start flex-column'>
                    <span className='card-label fw-bold fs-3 mb-1'>User Statistics</span>
                </h3>
            </div>

            {/* begin::Body */}
            <div className='card-body'>
                <div ref={chartRef} id='kt_charts_widget_1_chart' style={{ height: '250px' }} />
            </div>
            {/* end::Body */}
        </div>
    )
}

export { UserDataChart }

function getChartOptions(height: number, apiData: any): ApexOptions {
    const labelColor = getCSSVariableValue('--bs-gray-500')
    const borderColor = getCSSVariableValue('--bs-gray-200')
    const baseColor = getCSSVariableValue('--bs-primary')
    const secondaryColor = getCSSVariableValue('--bs-gray-300')
    const seriesData = [
        apiData.totalUser,
        apiData.activeUser,
        apiData.admins,
        apiData.managers,
        apiData.reportees,
    ];
    const categories = [
        'Total User',
        'Active User',
        'Admins',
        'Managers',
        'Reportees',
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
            categories: ['Total User', 'Active User', 'Admins', 'Managers', 'Reportees'],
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
    }
}
