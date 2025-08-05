
import React, {useEffect, useState } from 'react'
import "./Form.css"
import { useNavigate } from 'react-router-dom';

const Form = () => {
    const navigate=useNavigate();
    const [name,setName]=useState("")
    const [price,setPrice]=useState("")
    const [image,setImage]=useState("")
    
    const [items,setItems]=useState(() => {
        const savedItems = localStorage.getItem('items');
        return savedItems ? JSON.parse(savedItems) : [];
    });

  const handleImage = (event) => {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setImage(reader.result);
        };
        reader.readAsDataURL(file); 
    }
};

    const handleSubmit = (event) => {    
        event.preventDefault();
        const id=Date.now();
        const newItem = { id, name, price, image };
        setItems([...items, newItem]);
        setName("");
setPrice("");
setImage("");

navigate("/")
        }
useEffect(() => 
    {localStorage.setItem('items',JSON.stringify(items))},
[items])
    
  return (
   <form onSubmit={handleSubmit}>
    <label htmlFor="name">Name:</label>
    <input type="text" id="name" onChange={(event)=>setName(event.target.value)}/>
    <label htmlFor="price">price:</label>
    <input type="text" id="price"  onChange={(event)=>setPrice(event.target.value)} />
    <label htmlFor="image">Image:</label>
    <input type="file" id="image"  onChange={(event)=>handleImage(event)}/>
    <input type="submit" value="Submit" />
<img src={image || null} alt="Preview" style={{width: "200px"}} />


   </form>
  )
}

export default Form