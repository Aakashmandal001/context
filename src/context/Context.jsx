import React, { createContext, useState } from 'react'
export const usercontext =createContext();
function Context(props) {

    const [users, setuser] =useState([
        {id: 0, username: "aakash", city: "uk" },
        {id: 1, username: "Rahul", city: "pak" },
        {id: 2, username: "Amit", city: "usa" }
    ]);
  return (
    <usercontext.Provider value={{users, setuser}}> {props.children}
    
</usercontext.Provider>  )
}

export default Context
