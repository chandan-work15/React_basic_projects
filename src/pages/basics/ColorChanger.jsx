import React, { useState } from 'react';
import Header from '../../components/header';

const ColorChanger = () => {
    const [color, setColor] = useState("white");

    return (
        <>
            <Header />
            <div className="container pt-5">
                <h1 className="mb-5 pt-5 text-center">Color Changer app</h1>
                <div className="row">
                    <div className="col-md-6 mb-4 mx-auto">
                        <div className="card p-4 rounded-4 shadow-lg border-0"
                            style={{ backgroundColor: color }}>
                            <h1 className='mb-4 text-center'>Background Color : {color}</h1>
                            <div className="d-flex flex-wrap justify-content-center">
                                <button className='m-2' onClick={() => setColor("red")}>Red</button>
                                <button className='m-2' onClick={() => setColor("green")}>Green</button>
                                <button className='m-2' onClick={() => setColor("skyblue")}>Skyblue</button>
                                <button className='m-2' onClick={() => setColor("cyan")}>Cyan</button>
                                <button className='m-2' onClick={() => setColor("orange")}>Orange</button>
                                <button className='m-2' onClick={() => setColor("yellow")}>Yellow</button>
                            </div>
                            <button className='m-2' onClick={() => setColor("white")}>Reset</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
};

export default ColorChanger;