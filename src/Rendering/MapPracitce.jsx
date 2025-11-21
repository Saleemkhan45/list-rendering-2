import React from 'react'

function MapPracitce  ()  {
    // word length
    const result = ["ali", "janan", "kamran"].map(word => word.length)
    console.log(result);
    
    //Say hi to everyone
    const sayHi = ["ali", "Saleem"].map(name => "Hi " + name)
    console.log(sayHi);

    //Extract Name    
    const ExtractName = [
        {name: "ali", Age: 34},
        {name: "kamran", Age: 22},

    ].map(P => P.Age);
    console.log(ExtractName)

    //Create li list
    const fruits = ["Apple", "Banana", "Guava"
    ].map((items, index) => (
        <li key={index}>{items}</li>
    ))
    
    console.log(fruits)
  return ( 
    <div>
     <ul>
        {fruits}
     </ul>
    </div>
  )
}

export default MapPracitce