import "./PropertyList.css";

import Property from "./Property/Property";

const PropertyList = ({ properties, savedIds, onToggleSave }) => {
    return (
        <div className="property-list">
            {properties.map((property, index) => (
                <Property
                    key={index}
                    id={property.id}
                    image={property.image}
                    bedrooms={property.bedrooms}
                    bathrooms={property.bathrooms}
                    address={property.address}
                    rent={property.rent}
                    surface={property.surface}
                    available={property.available}
                    date={property.date}
                    type={property.type}
                    isSaved={savedIds.includes(property.id)}
                    onToggleSave={onToggleSave}
                />
            ))}
        </div>
    );
}

export default PropertyList;
