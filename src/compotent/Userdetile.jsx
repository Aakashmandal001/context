import React, { useContext } from 'react'
import { usercontext } from '../context/Context'
import { useNavigate, useParams } from 'react-router-dom'
function Userdetile() {
    const {users}= useContext(usercontext)
    const {id}=useParams();
    const navigate=useNavigate()
  return (
    <div>
      <h1> {users[id].username} </h1>
      <h1> {users[id].city} </h1>
      <button onClick={()=>navigate(-1)} className='p-1 bg-red-200 rounded-md'>Go Back</button>
    </div>
  )
}

export default Userdetile
