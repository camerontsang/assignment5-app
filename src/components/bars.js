import React from 'react';

function Bars(props) {
    // Task 5: selectedStation and setSelectedStation are lifted from Chart
    const { data, xScale, yScale, height,
            selectedStation, setSelectedStation } = props;

    // Task 4: helper function for color
    const getColor = (selectedStation, station) => {
        return station === selectedStation ? 'red' : 'steelblue';
    };

    // Task 4: mouse event handlers
    const handleMouseEnter = (event, d) => {
        setSelectedStation(d.station);
    };

    const handleMouseOut = () => {
        setSelectedStation(null);
    };

    if (data) {
        return (
            <g>
                {data.map((d, i) => (
                    <rect
                        key={i}
                        x={xScale(d.station)}
                        y={yScale(d.start)}
                        width={xScale.bandwidth()}
                        height={height - yScale(d.start)}
                        fill={getColor(selectedStation, d.station)}
                        onMouseEnter={(event) => handleMouseEnter(event, d)}
                        onMouseOut={handleMouseOut}
                    />
                ))}
            </g>
        );
    } else {
        return <g></g>;
    }
}

export default Bars;
