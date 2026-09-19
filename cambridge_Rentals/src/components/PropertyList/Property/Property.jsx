import "./Property.css";
import PropertyImage from "./PropertyImage/PropertyImage";
import PropertyTypeLabel from "./PropertyImage/PropertyTypeLabel/PropertyTypeLabel";
import PropertyBanner from "./PropertyImage/PropertyBanner/PropertyBanner";
import IconWithText from "./PropertyImage/IconWithText/IconWithText";
import PropertyAttribute from "./PropertyAttribute/PropertyAttribute";
import { Bath, Bed, Heart, Maximize } from "lucide-react";



const Property = ({
    image,
    bedrooms,
    bathrooms,
    address,
    rent,
    surface,
    available,
    date,
    type,
    id,
    isSaved,
    onToggleSave,
}) => {
    return (

        <div className="property-card"
            style={{ opacity: !available ? 0.5 : 1 }}
        >
            <PropertyImage image={image} >
                <button
                    type="button"
                    className={`save-property-button${isSaved ? " saved" : ""}`}
                    onClick={() => onToggleSave(id)}
                    aria-label={isSaved ? "Remove from saved homes" : "Save home"}
                    aria-pressed={isSaved}
                >
                    <Heart size={20} fill={isSaved ? "currentColor" : "none"} />
                </button>
                <PropertyTypeLabel type={type} />
                {!available && (
                    <PropertyBanner image={image} title={address} location={type} />
                )}
                <div className="property-info">
                    <IconWithText
                        Icon={Bed}
                        text={bedrooms}
                    />
                    <span>|</span>
                    <IconWithText
                        Icon={Bath}
                        text={bathrooms}
                    />
                    <span>|</span>
                    <IconWithText
                        Icon={Maximize}
                        text={`${surface} m²`}
                    />
                </div>
            </PropertyImage>
            <PropertyAttribute text={address} />
            <PropertyAttribute
                text={`$${rent} / month`}
                color="#2CDEB6"
                bold
            />

            <PropertyAttribute text={`Available from: ${date} `} />

        </div>
    );
};




export default Property;