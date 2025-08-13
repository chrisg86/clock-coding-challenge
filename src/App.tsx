import { useMemo, useState } from "react";

import { ClockWithInput } from "./components/ClockWithInput";
import { isValidTimeString } from "./utils";

import "./App.css";

function App() {
  const [firstDate, setFirstDate] = useState<Date>(new Date());

  // Calculates the second date with +1 hour, +15 minutes and +30 seconds
  const secondDate = useMemo(() => {
    const secondDt = new Date(firstDate.getTime());
    secondDt.setHours(firstDate.getHours() + 1);
    secondDt.setMinutes(firstDate.getMinutes() + 15);
    secondDt.setSeconds(firstDate.getSeconds() + 30);
    return secondDt;
  }, [firstDate]);

  return (
    <div className="App">
      <ClockWithInput
        dt={firstDate}
        onChange={(newDateString) => {
          // Onchange handler when user changes time via the input component

          // Validates time string to be valid before storing
          // '' and 'hh:mm' can be returned from native onChange handler
          if (isValidTimeString(newDateString)) {
            const [hrs, min, sec] = newDateString.split(":");
            const tmpDate = new Date(firstDate.getTime());
            tmpDate.setHours(+hrs);
            tmpDate.setMinutes(+min);
            tmpDate.setSeconds(+sec);
            setFirstDate(tmpDate);
          }
        }}
      />
      <ClockWithInput dt={secondDate} />
    </div>
  );
}

export default App;
