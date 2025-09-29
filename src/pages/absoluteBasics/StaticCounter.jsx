import { useState } from "react"

const StaticCounter = () => {
    const [count] = useState(10);
    return <h2>Initial Count : {count}</h2>
}

export default StaticCounter