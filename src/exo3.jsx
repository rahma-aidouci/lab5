import { useState } from "react";

function Exo3() {
  const [username, setUsername] = useState(""); 
  const [password, setPassword] = useState(""); 
  const [users, setUsers] = useState([]);      
  const handleSubmit = (e) => {
    e.preventDefault();
    if (username && password) { 
      setUsers([...users, { username}]);
      setUsername(""); 
      setPassword("");
    }
  };
  const handleDelete = (index) => {
    setUsers(users.filter((_, i) => i !== index));
  };

  return (
    <div >
      <h2>Login Form</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <input 
            type="text" 
            placeholder="Username" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
          />
        </div>
        <div>
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
          />
        </div>
        <button type="submit">Submit</button>
      </form>

      <h3>Users List:</h3>
      <ul>
        {users.map((user, index) => (
          <li key={index}>
            {user.username} - {user.password}{" "}
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Exo3;
