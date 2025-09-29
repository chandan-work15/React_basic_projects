import React, { useState } from 'react'
import Header from '../../components/header';

const HideShowText = () => {
    const [visible, setVisible] = useState(true);

    return (
        <>
            <Header />
            <div className="container pt-5">
                <h1 className="mb-5 pt-5 text-center">Hide/Show Text app</h1>
                <div className="row">
                    <div className="col-md-6 col-lg-5 col-xl-4 col-xxl-3 mb-4 mx-auto">
                        <div className="card p-3 rounded-4 shadow-lg border-0">
                            {visible && <h3>Hello, I am visible</h3>}
                            <button className='my-2' onClick={() => setVisible(!visible)}>
                                {visible ? "Hide" : "Show"} Text
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HideShowText