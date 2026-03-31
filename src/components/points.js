import React from 'react';

function Points(props) {
    // Task 5: selectedStation and setSelectedStation are lifted from Chart
    // Task 6: setTooltipX and setTooltipY are passed from Chart for tooltip positioning
    const { data, xScale, yScale, height, width,
            selectedStation, setSelectedStation,
            setTooltipX, setTooltipY } = props;

    // Task 3: helper functions for color and radius
    const getColor = (selectedStation, station) => {
        return station === selectedStation ? 'red' : 'steelblue';
    };

    const getRadius = (selectedStation, station) => {
        return station === selectedStation ? 10 : 5;
    };

    // Task 3: mouse event handlers
    const handleMouseEnter = (event, d) => {
        setSelectedStation(d.station);
        // Task 6: set tooltip position
        if (setTooltipX && setTooltipY) {
            setTooltipX(event.pageX);
            setTooltipY(event.pageY);
        }
    };

    const handleMouseOut = () => {
        setSelectedStation(null);
        if (setTooltipX && setTooltipY) {
            setTooltipX(null);
            setTooltipY(null);
        }
    };

    if (data) {
        // Find the selected data point for re-drawing on top
        const selectedPoint = data.find(d => d.station === selectedStation);

        return (
            <g>
                {/* Task 1: draw all circles */}
                {data.map((d, i) => (
                    <circle
                        key={i}
                        cx={xScale(d.tripdurationS)}
                        cy={yScale(d.tripdurationE)}
                        r={getRadius(selectedStation, d.station)}
                        fill={getColor(selectedStation, d.station)}
                        onMouseEnter={(event) => handleMouseEnter(event, d)}
                        onMouseOut={handleMouseOut}
                    />
                ))}

                {/* Task 3: overlay yellow rect + redraw selected point on top */}
                {selectedStation && (
                    <>
                        <rect
                            x={0}
                            y={0}
                            width={width}
                            height={height}
                            fill="yellow"
                            opacity={0.5}
                        />
                        {selectedPoint && (
                            <circle
                                cx={xScale(selectedPoint.tripdurationS)}
                                cy={yScale(selectedPoint.tripdurationE)}
                                r={10}
                                fill="red"
                                onMouseEnter={(event) => handleMouseEnter(event, selectedPoint)}
                                onMouseOut={handleMouseOut}
                            />
                        )}
                    </>
                )}
            </g>
        );
    } else {
        return <g></g>;
    }
}

export default Points;
