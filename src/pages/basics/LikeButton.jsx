import React, { useState } from 'react'
import Header from '../../components/header';

const LikeButton = () => {
    const [likes, setLikes] = useState(0);
    return (
        <>
            <Header />
            <div className="container pt-5">
                <h1 className="mb-5 pt-5 text-center">Like Button app</h1>
                <div className="row">
                    <div className="col-md-6 col-lg-5 col-xl-4 col-xxl-3 mb-4 mx-auto">
                        <div className="card p-3 rounded-4 shadow-lg border-0">
                            <button onClick={() => setLikes(likes + 1)}>👍 Like {likes}</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default LikeButton