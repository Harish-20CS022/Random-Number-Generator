import { useState } from "react"

function Randomnumber(){

    const [randomnumber, setrandomnumber] = useState(null)

    const generateNumber = () =>{
        const number = Math.floor(Math.random() * 100) +1;
        setrandomnumber(number)
    }

    return (
        <div className="container">
            <h1>Random Number Generator</h1>

            {
                randomnumber === null ? (
                    <p>No number Generator</p>
                ) : (
                    <h2>{randomnumber}</h2>
                )
            }

            <button onClick={generateNumber}>Generate Random Number</button>
        </div>
    )
}

export default Randomnumber