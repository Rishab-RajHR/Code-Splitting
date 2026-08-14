import React from 'react'
import Employee from './Employee'

const Reuse = () => {
    const employeeInfo = [
       {name: "Alex", email: "alex12@gmail.com", contact: 12345},
       {name: "Basil", email: "basil34@gmail.com", contact: 45857},
       {name: "Tovino", email: "tovino232@gmail.com", contact: 99835},
       {name: "Mohan", email: "mohan12@gmail.com", contact: 68723}
    ]
  return (
    <>
     <h2>This is the Reuse Component</h2>
     {
        employeeInfo.map((item, i) => 
            <Employee data={item} />
        )
     }
    </>
  )
}

export default Reuse