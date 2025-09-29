import { useState } from 'react'

const DynamicMsg = () => {
    const [msg] = useState("Learning React is fun!");
    return <h2>{msg}</h2>
}

export default DynamicMsg