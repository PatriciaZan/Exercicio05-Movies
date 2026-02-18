import React, { useEffect, useState } from "react";

import Banner from "../../components/Banner/Banner";
import Card from "../../components/Card/Card";
import Sidebar from "../../components/SideBar/Sidebar";
import Search from "../../components/Search/Search";

import { getCharactersAnimeAPI, getTopAnimesAPI } from "../../services/Animes";
import { useFavorites } from "../../context/FavoritesContext";
import { useType } from "../../context/TypeContext";

export default function AnimesPage() {
  const [animes, setAnimes] = useState([]);
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  const { favorites } = useFavorites();
  const { setType } = useType();

  async function getAnimes() {
    setLoading(true);
    setType("/animes");
    try {
      const resTopAnimes = await getTopAnimesAPI();
      const resCharacters = await getCharactersAnimeAPI();
      setAnimes(resTopAnimes.data);
      setCharacters(resCharacters.data);
      setLoading(false);
    } catch (err) {
      console.log("ERROR", err);
    }
  }

  useEffect(() => {
    getAnimes();
  }, []);

  // LOGS
  //console.log("Animes: ", animes);
  //console.log("CHARACTERS: ", characters);
  //console.log("ANIME FAVORITES: ", favorites);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div className="page-container">
      <div className="page_banner-container">
        {animes && animes.length > 0 ? (
          <Banner contentBanner={animes.slice(0, 3)} type="anime" />
        ) : (
          <p>Loading</p>
        )}
      </div>

      <div className="page_sidebar-container">
        <Sidebar />
      </div>

      <div className="page_content-container">
        {animes && animes.length > 0 ? (
          <Card content={animes} type={"anime"} />
        ) : (
          <p>Loading Animes</p>
        )}

        <div>
          {characters && characters.length > 0 ? (
            <Card content={characters} type={"person"} />
          ) : (
            <p>Loading</p>
          )}
        </div>
      </div>
    </div>
  );
}
