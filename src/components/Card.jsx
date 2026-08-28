import { RiHeartFill, RiHeartLine } from "react-icons/ri";
import { Link } from 'react-router-dom';

function Card({ img, Type, location, Price, id, onFavorite, isFavorite }) {
  const handleDragStart = (e) => {
    const propertyData = { img, Type, location, Price, id };
    e.dataTransfer.setData('property', JSON.stringify(propertyData));
  };

  return (
    <section 
      className="card" 
      draggable
      onDragStart={handleDragStart}
    >
      <Link to={`/property/${id}`} className="card-link">
        <img 
          src={img} 
          alt={Type}
          className="card-image" 
        />
        <div className="card-details">
          <h4 className="card-title">{Type}</h4>
          <section className="card-location">
            <div className="location">
              <h2>{location}</h2>
            </div>
          </section>

          <section className="card-price">
            <div className="price">
              <p>Rs {Price.toLocaleString()} /=</p>
            </div>

            <div className="favourites" onClick={(e) => e.preventDefault()}>
              <button 
                onClick={() => onFavorite({ img, Type, location, Price, id })}
                className="favorites-button"
              >
                {isFavorite ? (
                  <RiHeartFill className="favourites-icon filled" />
                ) : (
                  <RiHeartLine className="favourites-icon" />
                )}
              </button>
            </div>
          </section>
        </div>
      </Link>
    </section>
  );
}

export default Card;