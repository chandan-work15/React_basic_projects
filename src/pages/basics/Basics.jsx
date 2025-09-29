import React from 'react'
import Header from '../../components/header';
import { Link } from 'react-router-dom';


const Basics = () => {
    return (
        <>
            <Header />
            <div className="container pt-5">
                <h1 className="mb-5 pt-5 text-center">Basics</h1>
                <div className="d-flex flex-wrap gap-4 justify-content-center">
                    <Link to="/counter-app" className='btn btn-lg btn-light border'>Counter App</Link>
                    <Link to="/color-changer-app" className='btn btn-lg btn-light border'>Color Changer App</Link>
                    <Link to="/todo-app" className='btn btn-lg btn-light border'>Todo App</Link>
                    <Link to="/hide-show-text-app" className='btn btn-lg btn-light border'>Hide/Show Text App</Link>
                    <Link to="/like-button-app" className='btn btn-lg btn-light border'>Like Button App</Link>
                    <Link to="/digital-clock-app" className='btn btn-lg btn-light border'>Digital Clock App</Link>
                    <Link to="/quote-generator-app" className='btn btn-lg btn-light border'>Quote Generator App</Link>
                    <Link to="/input-mirror-app" className='btn btn-lg btn-light border'>Input Mirror App</Link>
                    <Link to="/calculator-app" className='btn btn-lg btn-light border'>Calculator App</Link>
                    <Link to="/shopping-list-app" className='btn btn-lg btn-light border'>Shopping List App</Link>
                    <Link to="/student-list-app" className='btn btn-lg btn-light border'>Student List App</Link>
                    <Link to="/dice-roller-app" className='btn btn-lg btn-light border'>Dice Roller App</Link>
                    <Link to="/emoji-picker-app" className='btn btn-lg btn-light border'>Emoji Picker App</Link>

                </div>
            </div>
        </>
    )
}

export default Basics