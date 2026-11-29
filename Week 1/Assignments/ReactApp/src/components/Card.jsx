
function Card({ title, description, image, price }) {
    return (
        <div className="card">
            <img src={image} alt={title} />

            <h3>{title}</h3>
            <p>{description}</p>
            <h4>Price: ₹{price}</h4>
        </div>
    );
}

export default Card;
