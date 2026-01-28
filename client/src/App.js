import './App.css';
import React, { useState, useEffect } from "react";
import axios from 'axios';
import Button from 'react-bootstrap/Button';

const API = process.env.REACT_APP_API_URL;


function App() {
  //state to store the value from database
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({name:"", age:""});
  const [editId, seteditId] = useState(null);

  //read from database
  useEffect(() => {
    loadPeople();
  }, []);
  
  const loadPeople = async () => {
    const res = await axios.get(API);
    setPeople(res.data);
  };

  //create person
  const addPerson = async () => {
    if(!form.name || !form.age)
      return alert("Enter name and age!!");
    const res = await axios.post(API, {name: form.name ,age: Number(form.age)})
    setPeople([...people,res.data]);
    setForm({name: "",age: ""})
  }

  //start edit function
  const startEdit = (p) => {
    seteditId(p._id);
    setForm({name: p.name, age: p.age})
  };

  //update function
  const updatePerson = async() => {
      const res = await axios.put(`${API}/${editId}`, form);
      setPeople(people.map(p => p._id === editId ? res.data : p));
      seteditId(null);
      setForm({name:"", age: ""});
    };

  //delete function
  const deletePerson = async(id) => {
    await axios.delete(`${API}/${id}`);
    setPeople(people.filter(p => p._id !== id));

  };

  return (
  <div>
    <h3>MERN Stack CRUD - Application</h3>
    <input type='text' placeholder='Enter Name' value={form.name} onChange={e => setForm({...form,name:e.target.value})} />
    <input type='number' placeholder='Enter Age' value={form.age} onChange={e => setForm({...form, age:e.target.value})}/>

    {editId ? (<button onClick={updatePerson}>Update</button>
    ) : (<button onClick={addPerson}>Add</button>)}
    <hr/>
    {people.map(p => (
      <div key={p._id}> 
      <b>{p.name}</b> - {p.age}
      <button onClick={() => startEdit(p)}>Edit</button>
      <Button variant="outline-danger" onClick={() => deletePerson(p._id)}>Delete</Button>
      </div>
    ))}
  </div>
  );
}

export default App;
