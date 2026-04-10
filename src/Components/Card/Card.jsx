import { useState } from 'react';
import './Card.css'; 

// import { AnimateSharedLayout } from 'framer-motion'
import { motion, LayoutGroup } from 'framer-motion'

import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import Chart from 'react-apexcharts';
import { UilTimes } from '@iconscout/react-unicons';

const Card = (props) => {

    const [cardExpanded, setCardExpanded] = useState(false);

    return (
        <LayoutGroup>
            {
                cardExpanded
                    ?
                    // 'Expanded'
                    <ExpandedCard
                        param={props}
                        setCardExpanded={() => setCardExpanded(false)}
                    />
                    :
                    <CompactCard
                        param={props}
                        setCardExpanded={() => setCardExpanded(true)}
                    />
            }
        </LayoutGroup>
    )
}

// CompactCard Definition
function CompactCard({ param, setCardExpanded }) {

    const Png = param.png;

    return (
        <motion.div
            className="compact-card"
            style={{
                background: param.color.backGround,
                boxShadow: param.color.boxShadow
            }}
            onClick={setCardExpanded}
        >
            <div className="compact-card__radial-bar">
                <CircularProgressbar
                    value={param.barValue}
                    text={`${param.barValue}%`}
                />
                <span>{param.title}</span>
            </div>

            <div className="compact-card__detail">
                <Png />
                <span>$ {param.value}</span>
                <span>Last 24 hours</span>
            </div>
        </motion.div>
    )
}

function ExpandedCard({ param, setCardExpanded }) {

    const data = {
        options: {
            chart: {
                type: 'area',
                height: 'auto',
            },

            dropShadow: {
                enabled: false,
                enabledOnSeries: undefined,
                top: 0,
                left: 0,
                blur: 3,
                color: '#000',
                opacity: 0.35,
            },

            fill: {
                colors: ['#fff'],
                type: 'gradient',
            },

            dataLabels: {
                enabled: false,
            },

            stroke: {
                curve: 'smooth',
                colors: ['white'],
            },

            tooltip: {
                x: {
                    format: 'dd/MM/yy HH:mm',
                },
            },

            grid: {
                show: true,
            },

            xaxis: {
                type: 'datetime',
                categories: [
                    "2018-09-19T00:00:00.000Z",
                    "2018-09-19T01:30:00.000Z",
                    "2018-09-19T02:30:00.000Z",
                    "2018-09-19T03:30:00.000Z",
                    "2018-09-19T04:30:00.000Z",
                    "2018-09-19T05:30:00.000Z",
                    "2018-09-19T06:30:00.000Z",
                ],
            },
        },
    };

    return (
        <motion.div
            className="expanded-card"
            style={{
                background: param.color.backGround,
                boxShadow: param.color.boxShadow,
            }}
            layoutId='expanded-card'
        >
            <div
                style={{ alignSelf: 'flex-end', cursor: 'pointer', color: 'white' }}
            >
                <UilTimes
                    onClick={setCardExpanded}
                />
            </div>
            <span>{param.title}</span>
            <div className="expanded-card__chart">
                <Chart
                    series={param.series}
                    type='area'
                    options={data.options}
                />
            </div>
            <span>Last 24 hours</span>
        </motion.div>
    )
}

export default Card
