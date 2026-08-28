import React, { useState } from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import './PropertyPage.css';

function PropertyPage({ property }) {
  const images = property?.images;
  const [mainImage, setMainImage] = useState(property?.mainImage || images[0]);
  const [selectedTab, setSelectedTab] = useState(0);

  const handleThumbnailClick = (image) => {
    setMainImage(image);
  };

  if (!property) {
    return <div className="property-not-found">Property not found</div>;
  }

  return (
    <div className="property-page">
      <div className="property-header">
        <h1>{property.Type} in {property.location}</h1>
        <p className="property-price">Rs {property.Price?.toLocaleString()} /=</p>
      </div>

      <div className="image-gallery">
        <div className="main-image">
          <img src={mainImage} alt={property.Type} />
        </div>
        <div className="thumbnails">
          {images.map((image, index) => (
            <button
              key={index}
              className={`thumbnail ${mainImage === image ? 'active' : ''}`}
              onClick={() => handleThumbnailClick(image)}
            >
              <img src={image} alt={`${property.Type} view ${index + 1}`} />
            </button>
          ))}
        </div>
      </div>

      <div className="property-quick-info">
        <div className="info-item">
          <span className="label">Bedrooms</span>
          <span className="value">{property.Bedroom || 'N/A'}</span>
        </div>
        <div className="info-item">
          <span className="label">Bathrooms</span>
          <span className="value">{property.bathrooms || 'N/A'}</span>
        </div>
        <div className="info-item">
          <span className="label">Land Size</span>
          <span className="value">{property.landSize || 'N/A'}</span>
        </div>
        <div className="info-item">
          <span className="label">Year Built</span>
          <span className="value">{property.yearBuilt || 'N/A'}</span>
        </div>
      </div>

      <Tabs
        selectedIndex={selectedTab}
        onSelect={index => setSelectedTab(index)}
        className="property-tabs"
      >
        <TabList>
          <Tab>Description</Tab>
          <Tab>Floor Plan</Tab>
          <Tab>Location</Tab>
        </TabList>

        <TabPanel>
          <div className="description-panel">
            <h3>Property Description</h3>
            <p>{property.longDescription || property.shortDescription || 'No description available.'}</p>
            {property.features && (
              <>
                <h3>Features</h3>
                <ul className="features-list">
                  {property.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </TabPanel>

        <TabPanel>
          <div className="floor-plan-panel">
            <img 
              src={property.floorPlan || "/api/placeholder/800/600"} 
              alt="Floor Plan" 
            />
          </div>
        </TabPanel>

        <TabPanel>
        <div className="map-panel">
            {(
              <img
                src="https://computerhoy.20minutos.es/sites/navi.axelspringer.es/public/media/image/2024/07/cronologia-google-maps-3790013.jpg"
                alt="Property location map"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            )}
          </div>
        </TabPanel>
      </Tabs>
    </div>
  );
}

export default PropertyPage;