import React, { useState } from 'react'

function Additems  ()  {
    const [item, setItem] = useState([]);
    const [text, setText] = useState("");

    function adItems () {
        if (text.trim() === "") return ;

        setItem([...item, text]);
        setText("");
    }
  return (
    <div>
        <h1>Dynamic list</h1>
        <input 
        type="text" 
        placeholder='Enter Anything'
        value={text}
        onChange={(e) => setText(e.target.value)}
        />

        <button onClick={adItems}>AddItems</button>

        <ul>
           { item.map((item, i) => (

            <li key={i}>{item}</li>
           )
            )}
        </ul>
    </div>
  )
}

export default Additems