import React from 'react'

const DynamicList = () => {
    const fruits = ["Mango", "Banana", "Apple"];
    return (
        <div>
            <ul>
                {fruits.map((fruit, index) => (
                    <li key={index}>{fruit}</li>
                ))}
            </ul>
        </div>
    )
}

export default DynamicList