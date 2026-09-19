import "./PropertyBanner.css";

const PropertyBanner = ({ image, title, location }) => {
    return (
        <div className="property-banner">
            <img
                src={image}
                alt={title}
                className="property-banner-image"
            />

            <div className="property-banner-overlay">
                <h2>{title}</h2>
                <p>{location}</p>
            </div>

            <div className="let-agreed">
                <p>Let Agreed</p>
            </div>
        </div>
    );
};

export default PropertyBanner;
