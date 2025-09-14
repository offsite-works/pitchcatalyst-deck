import React, { useState, useMemo, useEffect } from 'react';
import './chart-comp.scss';
import { Pie, Doughnut } from 'react-chartjs-2';
import 'chart.js/auto';

export default function ChartComp({
    HiddenLayer,
    PieChartVisibility,
    SetPieChartVisibility,
    SetChartIdCopy
}) {

    let [fundData, setFundData] = useState({
        product_dev: 0,
        marketing: 0,
        team_exp: 0,
        operation: 0
    });
    const [chartValue, setChartValue] = useState({
        valueOne: 0,
        valueTwo: 0,
        rotateValue: 0
    })
    const [chartID, setChartID] = useState(0)


    useMemo(() => {
        HiddenLayer && setTimeout(() => {
            SetPieChartVisibility(true)
            // SetVectorAnime(true)
            setFundData({
                product_dev: 40,
                marketing: 30,
                team_exp: 15,
                operation: 15
            })
            setChartValue({
                valueOne: 100,
                valueTwo: 0,
                rotateValue: 0
            })
        }, 2600);
        // eslint-disable-next-line
    }, [HiddenLayer]);


    useEffect(() => {
        if (PieChartVisibility && chartID === 0) {
            setTimeout(() => {
                setChartID(1)
                SetChartIdCopy(1)
                setChartValue({
                    valueOne: 100 - fundData.product_dev,
                    valueTwo: fundData.product_dev,
                    rotateValue: (fundData.product_dev / 100) * 360
                })
            }, 2000);
        }
        else if (PieChartVisibility && chartID === 1) {
            setTimeout(() => {
                setChartID(2)
                SetChartIdCopy(2)
                setChartValue({
                    valueOne: 100 - fundData.marketing,
                    valueTwo: fundData.marketing,
                    rotateValue: ((fundData.marketing + fundData.product_dev) / 100) * 360
                })
            }, 2000);
        }
        else if (PieChartVisibility && chartID === 2) {
            setTimeout(() => {
                setChartID(3)
                SetChartIdCopy(3)
                setChartValue({
                    valueOne: 100 - fundData.team_exp,
                    valueTwo: fundData.team_exp,
                    rotateValue: ((fundData.marketing + fundData.product_dev + fundData.team_exp) / 100) * 360
                })
            }, 2000);
        }
        else if (PieChartVisibility && chartID === 3) {
            setTimeout(() => {
                setChartID(4)
                SetChartIdCopy(4)
                setChartValue({
                    valueOne: 100 - fundData.operation,
                    valueTwo: fundData.operation,
                    rotateValue: ((fundData.marketing + fundData.product_dev + fundData.team_exp + fundData.operation) / 100) * 360
                })
            }, 2000);
        }
        else if (PieChartVisibility && chartID === 4) {
            setTimeout(() => {
                setChartID(5)
                SetChartIdCopy(5)
                setChartValue({
                    valueOne: 85,
                    valueTwo: 15,
                    rotateValue: 420
                })
            }, 2000);
        }
        // eslint-disable-next-line
    }, [PieChartVisibility, chartID]);

    const generateRadialGradient = (ctx, chartArea) => {
        const { top, bottom, left, right } = chartArea;
        const x = (left + right) / 2; // center X
        const y = (top + bottom) / 2; // center Y
        const r = Math.min(right - left, bottom - top) / 2; // radius

        const radialGradient = ctx.createRadialGradient(x, y, r / 4, x, y, r);
        radialGradient.addColorStop(0, 'rgba(235,255,140,1)');
        radialGradient.addColorStop(0.52, 'rgba(199,236,23,1)');
        radialGradient.addColorStop(0.77, 'rgba(139,169,0,1)');
        radialGradient.addColorStop(1, 'rgba(90,109,0,1)');

        return radialGradient;
    };


    const pieChartData = {

        datasets: [
            {

                data: [
                    fundData.product_dev,
                    fundData.marketing,
                    fundData.team_exp,
                    fundData.operation
                ],
                backgroundColor: function (context) {
                    const chart = context.chart;
                    const { ctx, chartArea } = chart;

                    if (!chartArea) {
                        // This case happens on initial chart render
                        return '#F1B012';
                    }
                    return generateRadialGradient(ctx, chartArea);
                },
                borderColor: '#F5D46C',
                borderWidth: 0,
                // hoverBackgroundColor: ['#cd9c33', '#d9a014', '#ffc719', '#ffb500'],
                offset: [
                    chartID === 1 ? 25 : 15,
                    chartID === 2 ? 40 : 15,
                    chartID === 3 ? 40 : 15,
                    chartID === 4 ? 40 : 15
                ],
                // rotation: 50
                borderAlign: 'inner',
                hoverBorderWidth: 0,
                hoverOffset: [25, 40, 40, 40],
                radius: '78%'

            },
        ],
    };

    const doughnutChartData = {
        datasets: [
            {
                data: [
                    chartValue.valueOne, chartValue.valueTwo
                ],
                backgroundColor: function (context) {
                    const chart = context.chart;
                    const { ctx, chartArea } = chart;

                    if (!chartArea) {
                        // This case happens on initial chart render
                        return '#1E1E1E'; // Default color during initial render
                    }

                    // Create a radial gradient for the first segment
                    const radialGradient = generateRadialGradient(ctx, chartArea);

                    return [
                        radialGradient,  // The first color (gradient)
                        'transparent'    // The second color (transparent)
                    ];
                },
                borderColor: '#F5D46C',
                borderWidth: 0,
                // hoverBackgroundColor: '',
                offset: 15,
                rotation: chartValue.rotateValue,
                borderRadius: 10,
                cutout: '82%',


            },
        ],
    };

    const doughnutChartData2 = {
        datasets: [
            {
                data: [
                    chartValue.valueOne, chartValue.valueTwo
                ],
                backgroundColor: [
                    "#5B6E04",
                    'transparent',
                ],
                borderColor: '#F5D46C',
                borderWidth: 0,
                // hoverBackgroundColor: '',
                offset: 15,
                rotation: chartValue.rotateValue,
                borderRadius: 10,
                cutout: '82%',


            },
        ],
    };
    return (
        <div className="chart-comp-main-container" >
            <div className="pie-chart-section">
                <Pie data={pieChartData} />

            </div>
            <div className="doughnut-chart-section">
                <Doughnut data={doughnutChartData} />


            </div>
            <div className="doughnut-chart2-section">
                <Doughnut data={doughnutChartData2} />


            </div>

            <div className="product_dev-content-div content-sec">
                <p className="product_dev-progress percentage"
                    style={{
                        clip: chartID >= 1 && 'rect(0px, 10vw, 4vw, 0px)'
                    }}
                >40%</p>

                <div className="stroke"
                    style={{
                        clip: chartID >= 1 && 'rect(0px, 10vw, 4vw, 0px)'
                    }}
                />
                <span className="circle"
                    style={{
                        clip: chartID >= 1 && 'rect(0px, 10vw, 4vw, 0px)'
                    }}
                />
                <p className="name"
                    style={{
                        clip: chartID >= 1 && 'rect(0px, 17vw, 8vw, 0px)'
                    }}
                >Product Development</p>
            </div>

            <div className="marketing-content-div content-sec">
                <p className="marketing-progress percentage"
                    style={{
                        clip: chartID >= 2 && 'rect(0px, 10vw, 4vw, 0px)'
                    }}
                >30%</p>

                <div className="stroke"
                    style={{
                        clip: chartID >= 2 && 'rect(0px, 10vw, 4vw, 0px)'
                    }}
                >
                </div>
                <span className="circle"
                    style={{
                        clip: chartID >= 2 && 'rect(0px, 10vw, 4vw, 0px)'
                    }}
                />
                <p className="name"
                    style={{
                        clip: chartID >= 2 && 'rect(0px, 14vw, 4vw, 0px)'
                    }}
                >Marketing</p>
            </div>
            <div className="team_exp-content-div content-sec">
                <p className="team_exp-progress percentage"
                    style={{
                        clip: chartID >= 3 && 'rect(0px, 10vw, 4vw, 0px)'
                    }}
                >15%</p>

                <div className="stroke"
                    style={{
                        clip: chartID >= 3 && 'rect(0px, 10vw, 4vw, 0px)'
                    }}
                />
                <span className="circle"
                    style={{
                        clip: chartID >= 3 && 'rect(0px, 10vw, 4vw, 0px)'
                    }}
                />
                <p className="name"
                    style={{
                        clip: chartID >= 3 && 'rect(0px, 15vw, 8vw, 0px)'
                    }}
                >Team Expansion</p>
            </div>
            <div className="operation-content-div content-sec">
                <p className="operation-progress percentage"
                    style={{
                        clip: chartID >= 4 && 'rect(0px, 10vw, 4vw, 0px)'
                    }}
                >15%</p>

                <div className="stroke"
                    style={{
                        clip: chartID >= 4 && 'rect(0px, 10vw, 4vw, 0px)'
                    }}
                />
                <span className="circle"
                    style={{
                        clip: chartID >= 4 && 'rect(0px, 10vw, 4vw, 0px)'
                    }}
                />
                <p className="name"
                    style={{
                        clip: chartID >= 4 && 'rect(0px, 15vw, 4vw, 0px)'
                    }}
                >Operation</p>
            </div>

        </div>
    )
}
