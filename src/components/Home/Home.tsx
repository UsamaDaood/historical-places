import React, { useEffect, useState } from "react";
import { useAppSelector, useAppDispatch } from "../../redux/hooks";
import {
  fetchPlaces,
  fetchPlacesSuccess,
  fetchPlacesError,
  toggleVisited,
} from "../../redux/placesSlice";
import { useNavigate } from "react-router-dom";
import { Place } from "../../data/mockPlaces";
import colors from "../../styles/colors";
import "./Home.css";

const Home = () => {
  const [search, setSearch] = useState("");
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const places = useAppSelector((state) => state.places.items);
  const loading = useAppSelector((state) => state.places.loading);
  const error = useAppSelector((state) => state.places.error);

  // Fetch places on mount (simulate async)
  useEffect(() => {
    if (places.length === 0) {
      dispatch(fetchPlaces());
      import("../../data/mockPlaces")
        .then((module) => {
          const mockPlaces: Place[] = module.mockPlaces;
          dispatch(fetchPlacesSuccess(mockPlaces));
        })
        .catch((err) => {
          dispatch(fetchPlacesError(err.message));
        });
    }
  }, [dispatch, places.length]);

  const filteredPlaces = places.filter((place) =>
    place.name.toLowerCase().includes(search.toLowerCase())
  );

  const getRandomPlace = () => {
    if (places.length === 0) return;
    const randomIndex = Math.floor(Math.random() * places.length);
    navigate(`/place/${places[randomIndex].id}`);
  };

  const handleToggleVisited = (id: string) => {
    dispatch(toggleVisited(id));
  };

  return (
    <div className="container" style={{ backgroundColor: colors.background }}>
      <h1>Historical Places</h1>
      <input
        type="text"
        placeholder="Search places..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {loading && <p className="status-msg">Loading places...</p>}
      {error && <p className="status-msg error">{error}</p>}

      <div className="places-list">
        {filteredPlaces.map((place) => (
          <div
            key={place.id}
            className="place-card"
            onClick={() => navigate(`/place/${place.id}`)}
          >
            <img src={place.image} alt={place.name} className="place-image" />
            <div className="place-info">
              <h2>{place.name}</h2>
              {place.location && (
                <p style={{ color: colors.text }}>{place.location}</p>
              )}
              <p style={{ color: colors.text }}>{place.description}</p>
              <button
                style={{
                  backgroundColor: place.visited
                    ? colors.visited
                    : colors.primary,
                  color: "#fff",
                  cursor: "pointer",
                }}
                onClick={(e) => {
                  e.stopPropagation(); // prevent navigation
                  handleToggleVisited(place.id);
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = place.visited
                    ? colors.visited
                    : colors.primaryDark)
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = place.visited
                    ? colors.visited
                    : colors.primary)
                }
              >
                {place.visited ? "Visited ✅" : "Not Visited 📍"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        style={{
          backgroundColor: colors.secondary,
          color: "#fff",
          width: "100%",
          padding: "12px",
          borderRadius: "8px",
          fontSize: "16px",
          border: "none",
          cursor: "pointer",
        }}
        onClick={getRandomPlace}
        onMouseOver={(e) =>
          (e.currentTarget.style.backgroundColor = colors.secondaryDark)
        }
        onMouseOut={(e) =>
          (e.currentTarget.style.backgroundColor = colors.secondary)
        }
      >
        Suggest Random Place
      </button>
    </div>
  );
};

export default Home;
