import React from 'react'

function MyCard({ title, description }) {
    return (
        <div style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    )
}

const CardProps = () => {
    return (
        <div style={{padding:"20px" }}>
            <MyCard title="React" description="A JS library for building UIs" />
            <MyCard title="Vite" description="A fast React build tool" />
        </div>
    )
}

export default CardProps;