import Header from "./components/Header"
import Main from "./components/Main"

import { useState } from "react"

export default function App() {
       
    // const result = useState("Heck Yes")
    // return from useState is [initial state, function to set state]
    const [stateWeAreSaving, setStateWeAreSaving] = useState("Heck yes")
    console.log(stateWeAreSaving)

    // Calling setStateWeAreSaving will cause React to re-render
    // needs to be done by a handler

    function handleClick() {
      setStateWeAreSaving("Deffo")
    }
    
    return (
        <main>
            <h1 className="title">Is state important to know?</h1>
            {/* <button className="value">{resultp[0]}</button> */}
            <button className="value" onClick={handleClick}>{stateWeAreSaving}</button>
        </main>
    )
}


// export default function App() {
//   return (
//     <>
//       <Header />
//       <Main />
//     </>
//   )
// }
