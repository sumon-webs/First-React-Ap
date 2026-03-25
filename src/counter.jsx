import { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState(0)
    const [six, setSix] = useState(0)
    const [four, setFour] = useState(0)

    const singleAdd = () => {
        const newCount = count + 1
        setCount(newCount)
    }

    const fourAdd = () => {
        const newCount = count + 4
        setCount(newCount)

        const newFourCount = four + 1
        setFour(newFourCount)
    }

    const sixAdd = () => {
        const newCount = count + 6
        setCount(newCount)
        const newSixCount = six + 1
        setSix (newSixCount)
    }


    const scoreStyle = {
        backgroundColor: "pink",
        padding: 15,
        borderRadius: 7
    }

    return (
        <div style={scoreStyle}>
            <p><small>Total six: {six}</small> <small>Total Four: {four}</small></p>
            {
                count > 30 && <p>You'r very lucky</p>
            }
            <h3>Score: {count}</h3>
            <button onClick={singleAdd} style={{ marginRight: 4 }}>Single</button>
            <button onClick={fourAdd} style={{ marginRight: 4 }}>Four</button>
            <button onClick={sixAdd}>Six</button>
        </div>
    )
}