import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <>
            <div className="navbar fixed-top">
                <div className="container py-3">
                    <Link to='/' className='btn btn-outline-dark fs-4 shadow'>Home 🏡 </Link>
                </div>
            </div>
        </>
    )
}

export default Header;