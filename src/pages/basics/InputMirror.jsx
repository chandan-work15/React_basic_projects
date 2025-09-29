import React, { useState } from 'react'
import Header from '../../components/header';

const InputMirror = () => {
    const [text, setText] = useState("");
    return (
        <>
            <Header />
            <div className="container pt-5">
                <h1 className="mb-5 pt-5 text-center">Input Mirror App</h1>
                <div className="row">
                    <div className="col-md-6 col-lg-5 col-xl-4 mb-4 mx-auto">
                        <div className="card p-4 rounded-4 shadow-lg border-0">
                            <input
                                type="text"
                                placeholder='Type here...'
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                className='form-control form-control-lg'
                            />
                            <h3 className="mt-3">You typed : {text || <em>nothing</em>}</h3>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default InputMirror