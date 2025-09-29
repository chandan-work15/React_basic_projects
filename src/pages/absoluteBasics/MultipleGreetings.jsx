import React from 'react';

const GreetingProps = ({ name, age }) => {
    return (
        <h2>{name} is {age} years old.</h2>
    )
}

const MultipleGreeting = () => {
    return (
        <div>
            <GreetingProps name="Rahul" age={26} />
            <GreetingProps name="Yash" age={25} />
        </div>
    )
}

export default MultipleGreeting;