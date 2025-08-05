import { Link } from 'react-router-dom';

const SingleCard = ({ id, image, price, name, onDelete }) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      <p>{name}</p>
      <p style={{ margin: "10px 0" }}>{price}</p>
      {image ? <img src={image} alt={name} style={{ width: "200px" }} /> : <p>No Image</p>}
      <Link to={`/Edit/${id}`}>Edit</Link>
      <button onClick={() => onDelete(id)}>Delete</button>
    </div>
  );
};

export default SingleCard;
