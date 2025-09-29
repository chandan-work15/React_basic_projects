import React from 'react'

const GreetingProps = (props) => {
    return (
        <h2>Hello, {props.name}!</h2>
    )
}

const Greeting = () => {
    return (
        <div>
            <GreetingProps name="Rahul" />
            <GreetingProps name="Aditi" />
        </div>
    )
}

export default Greeting