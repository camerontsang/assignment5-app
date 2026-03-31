import React from 'react';

function YAxis(props) {
    const { yScale, height, axisLable } = props;

    if (yScale) {
        return (
            <g>
                {/* Axis line */}
                <line x1={0} y1={0} x2={0} y2={height} stroke="black" />

                {/* Tick marks and labels */}
                {yScale.ticks(5).map((tickValue) => (
                    <g key={tickValue} transform={`translate(0, ${yScale(tickValue)})`}>
                        <line x2={-5} stroke="black" />
                        <text
                            style={{ textAnchor: 'end', fontSize: '10px' }}
                            dx="-0.5em"
                            dy="0.3em"
                        >
                            {tickValue}
                        </text>
                    </g>
                ))}

                {/* Axis label */}
                <text
                    style={{ textAnchor: 'end', fontSize: '15px' }}
                    transform={`translate(20, 0)rotate(-90)`}
                >
                    {axisLable}
                </text>
            </g>
        );
    } else {
        return <g></g>;
    }
}

export default YAxis;
