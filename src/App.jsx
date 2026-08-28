import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom';
import Nav from "./Navigation/Nav";
import Property from "./Property/Property";
import Recommended from "./Recommended/Recommended";
import Sidebar from "./Sidebar/Sidebar";
import FavoritesList from "./components/FavoritesList/FavoritesList";
import PropertyPage from "./PropertyPage/PropertyPage";
import properties from './db/data';
import Card from './components/Card';


function PropertyPageWrapper() {
  const { id } = useParams();
  const property = properties.find(p => p.id === id);
  return property ? <PropertyPage property={property} /> : <div>Property not found</div>;
}

function App() {
  const [filters, setFilters] = useState({
    type: '',
    price: '',
    bedrooms: '',
    listing: ''
  });
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [isFavoritesVisible, setIsFavoritesVisible] = useState(false);

  const handleInputChange = (event) => {
    setQuery(event.target.value);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleClick = (event) => {
    setFilters(prev => ({
      ...prev,
      listing: event.target.value
    }));
  };

  const handleFavorite = (property) => {
    setFavorites(prev => {
      const exists = prev.some(fav => fav.id === property.id);
      if (exists) {
        return prev.filter(fav => fav.id !== property.id);
      }
      return [...prev, property];
    });
  };

  const handleRemoveFavorite = (propertyId) => {
    setFavorites(prev => prev.filter(fav => fav.id !== propertyId));
  };

  const handleDropToFavorites = (property) => {
    setFavorites(prev => {
      if (prev.some(fav => fav.id === property.id)) return prev;
      setIsFavoritesVisible(true);
      return [...prev, property];
    });
  };

  const handleClearFavorites = () => {
    setFavorites([]);
  };

  function filteredData(properties, filters, query) {
    let filteredProperties = properties;

    if (query) {
      const searchQuery = query.toLowerCase();
      filteredProperties = filteredProperties.filter(property =>
        property.location.toLowerCase().includes(searchQuery) ||
        property.postcode.toLowerCase().includes(searchQuery)
      );
    }

    if (filters.type) {
      filteredProperties = filteredProperties.filter(property => 
        property.Type === filters.type
      );
    }

    if (filters.price) {
      const maxPrice = Number(filters.price);
      filteredProperties = filteredProperties.filter(property => 
        property.Price <= maxPrice
      );
    }

    if (filters.bedrooms) {
      const maxBedrooms = Number(filters.bedrooms);
      filteredProperties = filteredProperties.filter(property => 
        property.Bedroom <= maxBedrooms
      );
    }

    if (filters.listing) {
      filteredProperties = filteredProperties.filter(property => 
        property.listing === filters.listing
      );
    }

    return filteredProperties.map((property) => (
      <Card 
        key={property.id}
        id={property.id}
        img={property.img}
        Type={property.Type}
        location={property.location}
        Price={property.Price}
        onFavorite={handleFavorite}
        isFavorite={favorites.some(fav => fav.id === property.id)}
      />
    ));
  }

  const result = filteredData(properties, filters, query);

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={
            <>
              <Sidebar handleChange={handleChange} />
              <Nav 
                query={query} 
                handleInputChange={handleInputChange}
                toggleFavorites={() => setIsFavoritesVisible(!isFavoritesVisible)}
                favoritesCount={favorites.length}
              />
              <Recommended handleClick={handleClick} />
              <Property result={result} />
              <FavoritesList 
                favorites={favorites}
                onRemove={handleRemoveFavorite}
                onDrop={handleDropToFavorites}
                onClear={handleClearFavorites}
                isVisible={isFavoritesVisible}
                onDragRemove={handleRemoveFavorite}
              />
            </>
          } />
          <Route 
            path="/property/:id" 
            element={
              <>
                <Nav 
                  query={query} 
                  handleInputChange={handleInputChange}
                  toggleFavorites={() => setIsFavoritesVisible(!isFavoritesVisible)}
                  favoritesCount={favorites.length}
                />
                <PropertyPageWrapper />
                <FavoritesList 
                  favorites={favorites}
                  onRemove={handleRemoveFavorite}
                  onDrop={handleDropToFavorites}
                  onClear={handleClearFavorites}
                  isVisible={isFavoritesVisible}
                  onDragRemove={handleRemoveFavorite}
                />
              </>
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;