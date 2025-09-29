import React, { useState } from 'react';
import Header from '../../components/header';

const Counter = () => {
    const [counter, setCounter] = useState(0);

    return (
        <>
            <Header />
            <div className="container pt-5">
                <h1 className="mb-5 pt-5 text-center">Counter App</h1>
                <div className="row">
                    <div className="col-md-6 col-lg-5 col-xl-4 col-xxl-3 mb-4 mx-auto">
                        <div className="card p-3 rounded-4 shadow-lg border-0">
                            <h1 className="mb-4 text-center">{counter}</h1>
                            <button className='m-2' onClick={() => setCounter(counter + 1)}>Increment</button>
                            <button className='m-2' onClick={() => setCounter(counter - 1)}>Decrement</button>
                            <button className='m-2' onClick={() => setCounter(0)}>Reset</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )

}

export default Counter;