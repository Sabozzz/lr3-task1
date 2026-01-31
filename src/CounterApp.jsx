import React from "react";
import StepCounter from "./StepCounter";

function CounterApp() {
    return (
        <div>
            <h1>Step Counter Application</h1>
            {/*props это значние которе передоется от родительского компоненета
            state это локальные данные */} 
            <StepCounter initialValue={0} step={1} />
            <StepCounter initialValue={10} step={5} />
        </div>
    );
};

export  default CounterApp;