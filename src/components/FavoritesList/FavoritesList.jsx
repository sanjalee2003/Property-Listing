import React from 'react';
import './FavoritesList.css';

function FavoritesList({ favorites, onRemove, onDrop, onClear, isVisible, onDragRemove }) {
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const propertyData = JSON.parse(e.dataTransfer.getData('property'));
    onDrop(propertyData);
  };

  const handleDragStart = (e, property) => {
    e.dataTransfer.setData('removeProperty', JSON.stringify(property));
  };

  const handleDragEnd = (e, property) => {
    // Check if the item was dropped outside the favorites list
    const dropX = e.clientX;
    const favListRect = e.currentTarget.closest('.favorites-list').getBoundingClientRect();
    
    if (dropX < favListRect.left || dropX > favListRect.right) {
      onDragRemove(property.id);
    }
  };

  if (!isVisible) return null;

  return (
    <div 
      className="favorites-list"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="favorites-header">
        <h2>Favorites ({favorites.length})</h2>
        <button 
          onClick={onClear}
          className="clear-button"
        >
          Clear All
        </button>
      </div>
      
      <div className="favorites-items">
        {favorites.map((property) => (
          <div
            key={property.id}
            className="favorite-item"
            draggable
            onDragStart={(e) => handleDragStart(e, property)}
            onDragEnd={(e) => handleDragEnd(e, property)}
          >
            <div className="favorite-item-content">
              <div>
                <p className="favorite-type">{property.Type}</p>
                <p className="favorite-location">{property.location}</p>
                <p className="favorite-price">Rs {property.Price} /=</p>
              </div>
              <button
                onClick={() => onRemove(property.id)}
                className="remove-button"
              >
                ×
              </button>
            </div>
          </div>
        ))}
        {favorites.length === 0 && (
          <div className="no-favorites">
            Drag properties here to add to favorites or click the heart icon
          </div>
        )}
      </div>
    </div>
  );
}

export default FavoritesList;