import React from 'react'

function MyButton({label}) {
    return <button style={{margin:"10px"}}>{label}</button>
}

const ButtonProps = () => {
    return (
        <div>
            <MyButton label="Login" />
            <MyButton label="Sign-Up" />
        </div>
    )
}

export default ButtonProps