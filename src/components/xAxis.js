import React from 'react';

function XAxis(props) {
    const { xScale, height, width, axisLable } = props;

    if (xScale) {
        // Check if linear (number domain) or band (string domain)
        if (typeof xScale.domain()[0] === 'number') {
            // Linear scale for scatter plot
            return (
                <g transform={`translate(0, ${height})`}>
                    {/* Axis line */}
                    <line x1={0} y1={0} x2={width} y2={0} stroke="black" />

                    {/* Tick marks and labels */}
                    {xScale.ticks(5).map((tickValue) => (
                        <g key={tickValue} transform={`translate(${xScale(tickValue)}, 0)`}>
                            <line y2={5} stroke="black" />
                            <text
                                style={{ textAnchor: 'middle', fontSize: '10px' }}
                                dy="1.5em"
                            >
                                {tickValue}
                            </text>
                        </g>
                    ))}

                    {/* Axis label */}
                    <text
                        style={{ textAnchor: 'end', fontSize: '15px' }}
                        transform={`translate(${width}, -10)`}
                    >
                        {axisLable}
                    </text>
                </g>
            );
        } else {
            // Band scale for bar chart
            return (
                <g transform={`translate(0, ${height})`}>
                    {/* Axis line */}
                    <line x1={0} y1={0} x2={width} y2={0} stroke="black" />

                    {/* Tick marks and labels */}
                    {xScale.domain().map((tickValue) => (
                        <g
                            key={tickValue}
                            transform={`translate(${xScale(tickValue) + xScale.bandwidth() / 2}, 0)`}
                        >
                            <line y2={5} stroke="black" />
                            <text
                                style={{ textAnchor: 'start', fontSize: '10px' }}
                                transform="rotate(35)"
                                dy="0.5em"
                            >
                                {tickValue}
                            </text>
                        </g>
                    ))}
                </g>
            );
        }
    } else {
        return <g></g>;
    }
}

export default XAxis;
