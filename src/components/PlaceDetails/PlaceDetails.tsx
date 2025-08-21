import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../redux/hooks";
import { toggleVisited } from "../../redux/placesSlice";
import colors from "../../styles/colors";
import "./PlaceDetails.css";

const PlaceDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const place = useAppSelector((state) =>
    state.places.items.find((p) => p.id === id)
  );

  if (!place) return <p>Place not found</p>;

  return (
    <div
      className="details-container"
      style={{ backgroundColor: colors.background }}
    >
      <h1>{place.name}</h1>
      <img src={place.image} alt={place.name} className="details-image" />
      {place.location && <p style={{ color: colors.text }}>{place.location}</p>}
      <p style={{ color: colors.text }}>{place.description}</p>
      <p style={{ color: place.visited ? colors.visited : colors.notVisited }}>
        Status: {place.visited ? "Visited ✅" : "Not Visited 📍"}
      </p>

      <button
        style={{ backgroundColor: colors.primary, color: "#fff" }}
        onClick={() => dispatch(toggleVisited(place.id))}
        onMouseOver={(e) =>
          (e.currentTarget.style.backgroundColor = colors.primaryDark)
        }
        onMouseOut={(e) =>
          (e.currentTarget.style.backgroundColor = colors.primary)
        }
      >
        {place.visited ? "Mark as Unvisited" : "Mark as Visited"}
      </button>

      <button
        style={{ backgroundColor: colors.secondary, color: "#fff" }}
        className="back-btn"
        onClick={() => navigate(-1)}
        onMouseOver={(e) =>
          (e.currentTarget.style.backgroundColor = colors.secondaryDark)
        }
        onMouseOut={(e) =>
          (e.currentTarget.style.backgroundColor = colors.secondary)
        }
      >
        Go Back
      </button>
    </div>
  );
};

export default PlaceDetails;
