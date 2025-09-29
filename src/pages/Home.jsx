import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <>
            <div className="container-fluid d-flex align-items-center" style={{minHeight:"100vh"}}>
                <div className="container">
                    <h1 className="mb-5 text-center">React Mini Projects</h1>
                    <div className="row justify-content-center">
                        <div className="col-md-6 col-lg-5 col-xl-4 col-xxl-3 mb-4">
                            <Link to='/absolute-basics' className="card p-3 rounded-bottom-4 rounded-top-0 shadow-lg border-start-0 border-end-0 border-bottom-0 border-5 border-top border-dark h-100">
                                <h4 className="mb-3">Absolute Basics</h4>
                                <ul className='text-start'>
                                    <li>
                                        <h6 className="">JSX rules</h6>
                                    </li>
                                    <li>
                                        <h6 className="">Components</h6>
                                    </li>
                                    <li>
                                        <h6 className="">Props</h6>
                                    </li>
                                    <li>
                                        <h6 className="">useState(intro only)</h6>
                                    </li>
                                </ul>
                            </Link>
                        </div>
                        <div className="col-md-6 col-lg-5 col-xl-4 col-xxl-3 mb-4">
                            <Link to='/basics' className="card p-3 rounded-bottom-4 rounded-top-0 shadow-lg border-start-0 border-end-0 border-bottom-0 border-5 border-top border-dark h-100">
                                <h4 className="mb-3">Basics</h4>
                                <ul className='text-start'>
                                    <li>
                                        <h6 className="">useState hook</h6>
                                    </li>
                                    <li>
                                        <h6 className="">Updating state</h6>
                                    </li>
                                    <li>
                                        <h6 className="">Event handling</h6>
                                    </li>
                                </ul>
                            </Link>
                        </div>
                    </div>
                    {/* <div className="d-flex flex-wrap gap-4 justify-content-center">
                    <Link to="/counter-app" className='btn btn-lg btn-light border'>Counter App</Link>
                    <Link to="/color-changer-app" className='btn btn-lg btn-light border'>Color Changer App</Link>
                    <Link to="/todo-app" className='btn btn-lg btn-light border'>Todo App</Link>
                    <Link to="/hide-show-text-app" className='btn btn-lg btn-light border'>Hide/Show Text App</Link>
                    <Link to="/like-button-app" className='btn btn-lg btn-light border'>Like Button App</Link>
                    <Link to="/digital-clock-app" className='btn btn-lg btn-light border'>Digital Clock App</Link>
                    <Link to="/quote-generator-app" className='btn btn-lg btn-light border'>Quote Generator App</Link>
                </div> */}
                </div>
            </div>
        </>
    )
};

export default Home;