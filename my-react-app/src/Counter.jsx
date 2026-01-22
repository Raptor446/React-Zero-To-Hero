import { useState } from "react"

import './Counter.css'

export default function App () {
    const [count, setCount] = useState(0)

    function add () {
        return setCount(count + 1)
    }

    function minus () {
        return setCount(count - 1)
    }

    return (
        <div className="counter">
            <p>Count: {count}</p>

            <div className="btn-group">
                <button className="btn add" onClick={add}>
                Add
                </button>

                <button className="btn minus" onClick={minus}>
                Minus
                </button>
            </div>
        </div>
    )
}