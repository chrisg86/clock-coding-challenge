import { useCallback, useMemo } from "react";

import { map } from "../utils";
import { ClockHand } from "./ClockHand";

// Use this constant to scale the clocks
const SVG_SIZE = 200;

// Defines props interface
type Props = {
  dt: Date;
  onChange?: (newValue: string) => void;
};

export function ClockWithInput({ dt, onChange }: Props) {
  // Turns the Date object into a string the input component can understand
  const timeFormatted = useCallback(() => {
    const hrs = dt.getHours().toString().padStart(2, "0");
    const min = dt.getMinutes().toString().padStart(2, "0");
    const sec = dt.getSeconds().toString().padStart(2, "0");
    return [hrs, min, sec].join(":");
  }, [dt]);

  // Map time values to degrees, so it can be used in an inline style tag applied to css transform rotate
  // Hours in degrees
  const hourRotation = useMemo(() => {
    const hourRotationBase = map(dt.getHours() % 12, 0, 12, 0, 360);

    // Move hour forward slightly depending on minutes
    const hourRotationForMinute = map(dt.getMinutes(), 0, 60, 0, 30);

    return hourRotationBase + hourRotationForMinute;
  }, [dt]);

  // Minutes in degrees
  const minuteRotation = useMemo(
    () => map(dt.getMinutes(), 0, 60, 0, 360),
    [dt]
  );

  // Seconds in degrees
  const secondRotation = useMemo(
    () => map(dt.getSeconds(), 0, 60, 0, 360),
    [dt]
  );

  return (
    <div className="Clock">
      <svg width={SVG_SIZE} height={SVG_SIZE} viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="49"
          fill="white"
          stroke="black"
          strokeWidth="2"
        />

        {/* Clock hands for second, minute, hour */}
        <ClockHand
          rotation={secondRotation}
          stroke="red"
          strokeWidth="1"
          yPos="10"
        />
        <ClockHand
          rotation={minuteRotation}
          stroke="black"
          strokeWidth="2"
          yPos="15"
        />
        <ClockHand
          rotation={hourRotation}
          stroke="black"
          strokeWidth="3"
          yPos="25"
        />

        {/* Overlapping middle cricle to hide clock hand meeting points */}
        {/* Keep this here, otherwise clock hands will draw on top */}
        <circle
          cx="50"
          cy="50"
          r="2"
          fill="white"
          stroke="black"
          strokeWidth="2"
        />
      </svg>

      <input
        readOnly={!onChange}
        type="time"
        step="1"
        value={timeFormatted()}
        onChange={(e) =>
          onChange ? onChange(e.currentTarget.value) : () => {}
        }
      />
    </div>
  );
}
