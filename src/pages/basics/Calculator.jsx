import React, { useState } from 'react'
import Header from '../../components/header';

const Calculator = () => {
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [result, setResult] = useState(null);

    const toNumber = (v) => {
        const n = parseFloat(v);
        return Number.isFinite(n) ? n : 0;
    };

    return (
        <>
            <Header />
            <div className="container pt-5">
                <h1 className="mb-5 pt-5 text-center">Simple Calculator App</h1>
                <div className="row">
                    <div className="col-md-6 col-lg-5 mb-4 mx-auto">
                        <div className="card p-3 rounded-4 shadow-lg border-0">
                            <div className="d-flex gap-3 mb-2">
                                <input
                                    type="number"
                                    placeholder='1st Number'
                                    value={num1}
                                    onChange={(e) => setNum1(e.target.value)}
                                    className='form-control form-control-lg w-50'
                                />
                                <input
                                    type="number"
                                    placeholder='2nd Number'
                                    value={num2}
                                    onChange={(e) => setNum2(e.target.value)}
                                    className='form-control form-control-lg w-50'
                                />
                            </div>
                            <div className="d-flex flex-wrap">
                                <button className='m-3' onClick={() => setResult(toNumber(num1) + toNumber(num2))}>Add</button>
                                <button className='m-3' onClick={() => setResult(toNumber(num1) - toNumber(num2))}>Subtract</button>
                                <button className='m-3' onClick={() => setResult(toNumber(num1) * toNumber(num2))}>Multiply</button>
                                <button className='m-3' onClick={() => setResult(num2 == 0 ? "infinite" : toNumber(num1) / toNumber(num2))}>Divide</button>
                            </div>
                            <hr />
                            <h3 className="">Result : {result !== null ? result : "-"}</h3>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Calculator