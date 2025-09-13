import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { usercontext } from "../context/Context";

function User() {
  const {users, setuser} = useContext(usercontext);

  return (
    <>
      <div className="p-4">
        <h1 className="text-2xl font-semibold mb-2">User List</h1>
      </div>

      <div className="p-4 bg-blue-200 rounded shadow-md space-y-2">
        {users.map((p, index) => (
             <Link key={p.id} to={`/User/${p.id }` } className="block text-blue-800 hover:text-blue-600 font-medium transition duration-200">
         {p.username}
        </Link>
        ))}
       
      </div>
    </>
  );
}

export default User;
