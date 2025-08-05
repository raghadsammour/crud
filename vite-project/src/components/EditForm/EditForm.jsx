import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const EditForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(""); 
  const [items, setItems] = useState(() => {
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

  useEffect(() => {
    const item = items.find((el) => el.id === parseInt(id));
    if (item) {
      setName(item.name);
      setPrice(item.price);
      setImage(item.image);
    }
  }, [id, items]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const updatedItem = items.map(item =>
      item.id === parseInt(id) ? { ...item, name, price, image } : item
    );
    setItems(updatedItem);
    localStorage.setItem('items', JSON.stringify(updatedItem));
    navigate('/'); // ✅ رجّع المستخدم لصفحة Main بعد الحفظ
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name:</label>
      <input
        type="text"
        value={name}
        id="name"
        required
        onChange={(event) => setName(event.target.value)}
      />

      <label htmlFor="price">Price:</label>
      <input
        type="text"
        value={price}
        id="price"
        required
        onChange={(event) => setPrice(event.target.value)}
      />

      <label htmlFor="image">Image:</label>
      <input
        type="file"
        id="image"
        onChange={handleImage}
      />

      <input type="submit" value="Save Changes" />

      {image && <img src={image} alt={name} style={{ width: "100px", marginTop: "10px" }} />}
    </form>
  );
};

export default EditForm;
