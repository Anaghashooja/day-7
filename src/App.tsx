import { useState } from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import './App.css'
import Usercard from './pages/example'
//import Userlist from './pages/egm'

import Userlist, { type User } from './pages/userlist'


function App() {


  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState<number | ''>('')
  const [users, setUsers] = useState<User[]>([])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name && email && age) {
      const newUser: User = {
        id: users.length + 1,
        name,
        email,
        age: Number(age)
      }
      setUsers([...users, newUser])
      setName('')
      setEmail('')
      setAge('')
    }
  }





  return (
    <>
      <div className="container mt-5" style={{ maxWidth: "500px" }}>
        <h1 className="mb-4">Add User</h1>
        <form onSubmit={handleSubmit} className="card p-3 shadow-sm" >
          <div className="mb-3">
            <label className="form-label">Name:</label>
            <input className="form-control" type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Email:</label>
            <input className="form-control" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Age:</label>
            <input className="form-control" type="number" value={age} onChange={(e) => setAge(e.target.value ? Number(e.target.value) : '')} required />
          </div>
          <button type="submit" className="btn-btn-dark">
            <i className="bi bi-person-add" style={{ fontSize: "22px" }}></i>
            Add User
          </button>

               <Userlist users={users} />
        </form>
         </div>






      <Router>

        <Routes>
          <Route path='/user' element={<Usercard name="John Doe" email="" />} />

        </Routes>
      </Router>

    </>
  )
}

export default App
