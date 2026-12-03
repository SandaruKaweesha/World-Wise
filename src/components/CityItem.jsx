import React from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import styles from "./CityItem.module.css";
import { useCities } from "../contexts/CityContext.jsx";

CityItem.propTypes = {
  city: PropTypes.object.isRequired,
};

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));

function CityItem({ city }) {
  const {currentCity, deleteCity} =  useCities(); // get the cities from the context
  const { cityName, emoji, date ,id,position } = city;

function handleClick(e){
  e.preventDefault();
  deleteCity(id);

}

  return (
    <li >
      <Link className={`${styles.cityItem} ${id===currentCity?.id ? styles['cityItem--active'] : ''}`} to={`${id}?lat=${position.lat}&lng=${position.lng}`}>
        <span className={styles.emoji}>{emoji}</span>
        <h3 className={styles.cityName}>{cityName}</h3>
        <time className={styles.date}>{formatDate(date)}</time>
        <button className={styles.deleteBtn} onClick={handleClick}>&times;</button>
      </Link>
    </li>
  );
}

export default CityItem;
