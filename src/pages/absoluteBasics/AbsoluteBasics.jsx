import React from 'react'
import Header from '../../components/header';
import { Link } from 'react-router-dom';


const AbsoluteBasics = () => {
    return (
        <>
            <Header />
            <div className="container pt-5">
                <h1 className="mb-5 pt-5 text-center">Absolute Basics</h1>
                <div className="d-flex flex-wrap gap-4 justify-content-center">
                    <Link to="/hello-app" className='btn btn-lg btn-light border'>Hello World App</Link>
                    <Link to="/show-name-year-app" className='btn btn-lg btn-light border'>Show Name & Year App</Link>
                    <Link to="/greeting-app" className='btn btn-lg btn-light border'>Greeting App</Link>
                    <Link to="/multiple-greeting-app" className='btn btn-lg btn-light border'>Multiple Greeting App</Link>
                    <Link to="/inline-styling-app" className='btn btn-lg btn-light border'>Inline Styling App</Link>
                    <Link to="/button-props-app" className='btn btn-lg btn-light border'>Button Props App</Link>
                    <Link to="/card-props-app" className='btn btn-lg btn-light border'>Card Props App</Link>
                    <Link to="/static-counter-app" className='btn btn-lg btn-light border'>Static Counter App</Link>
                    <Link to="/dynamic-list-app" className='btn btn-lg btn-light border'>Dynamic List App</Link>
                    <Link to="/dynamic-msg-app" className='btn btn-lg btn-light border'>Dynamic Message App</Link>
                </div>
            </div>
        </>
    )
}

export default AbsoluteBasics