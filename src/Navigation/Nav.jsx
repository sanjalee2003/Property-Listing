import {FiHeart} from 'react-icons/fi';
import "./Nav.css";

function Nav({query, handleInputChange, toggleFavorites, favoritesCount = 0}) {
  return (
    <nav>
      <div className="nav-container">
        <input 
          type="text" 
          className="search-input"
          placeholder="Enter your Search location"
          onChange={handleInputChange}
          value={query}
        />
      </div>

      <div className="profile-container">
        <button 
          className="nav-icon-button"
          onClick={toggleFavorites}
        >
          <FiHeart className='nav-icons' />
          {favoritesCount > 0 && (
            <span className="favorites-count">{favoritesCount}</span>
          )}
        </button>
      </div>
    </nav>
  );
}

export default Nav;