import React from 'react'

const ShowNameYear = () => {
    const year = new Date().getFullYear();

    return (
        <h2>My name is Chandan, Year:{year}</h2>
    )
}

export default ShowNameYear