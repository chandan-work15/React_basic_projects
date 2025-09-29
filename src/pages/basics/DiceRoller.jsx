import React, { useState } from 'react'
import Header from "../../components/header";

const DiceRoller = () => {
    const [value, setValue] = useState(1);

    const roll = () => setValue(Math.floor(Math.random() * 6) + 1);

    return (
        <div>
            <Header />
            <div className="container pt-5">
                <h1 className="mb-5 pt-5 text-center">Shopping List</h1>
                <div className="row">
                    <div className="col-md-6 col-lg-5 col-xl-4 col-xxl-3 mb-4 mx-auto">
                        <div className="card p-3 rounded-4 shadow-lg border-0">
                            <h2 className='mb-3 text-center'>{value}</h2>
                            <button onClick={roll}>Roll Dice</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DiceRoller