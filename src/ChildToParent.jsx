import React from 'react'

const ChildToParent = (prop) => {
  // let user = "Raman"
  // let user = ["Alex", "alex12@gmail.com", 12345]
  let user = {name: "Alex", email: "alex12@gmail.com", contact: 12345}
  return (
    <>
       {/* <h2>Name: {prop.item}</h2> */}
       {/* <h2>Name: </h2> */}
       <button onClick={() => prop.item(user)}>Click</button>
    </>
  )
}

export default ChildToParent