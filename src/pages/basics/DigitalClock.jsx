import React, { useEffect, useState } from 'react'
import Header from '../../components/header';

const DigitalClock = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <>
            <Header />
            <div className="container pt-5">
                <h1 className="mb-5 pt-5 text-center">Digital Clock App</h1>
                <div className="row">
                    <div className="col-md-6 col-lg-5 col-xl-4 col-xxl-3 mb-4 mx-auto">
                        <div className="card p-3 rounded-4 shadow-lg border-0">
                            <h1 className="text-center">{time.toLocaleTimeString()}</h1>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default DigitalClock;