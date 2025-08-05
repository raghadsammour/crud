
import { useEffect, useState } from 'react';
import Hero from '../../components/Hero/Hero'
import SingleCard from '../../components/SingleCard/SingleCard';

const Main = () => {
  const [items, setItem] = useState(() => {
    const savedItems = localStorage.getItem('items');
    return savedItems ? JSON.parse(savedItems) : [];
  });

  useEffect(() => {
    localStorage.setItem('items', JSON.stringify(items));
  }, [items]);

    const handleDelete = (id) => {
    const updatedItems = items.filter(item => item.id !== id);
    setItem(updatedItems);
  }

  return (
    <>
  <Hero title={"Welcome to main page"}/>
  <div style={{display:"flex",justifyContent:"space-evenly"}}>
    {
      items.length === 0 ? 
<p>there is no date</p>:
items.map(item => (
<SingleCard key={item.id} id={item.id} 
name={item.name} price={item.price} 
image={item.image}
    onDelete={handleDelete} 
/>
      ))
    }
  </div>
    </>
  )
}

export default Main