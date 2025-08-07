import React from "react";
import styled from "styled-components";
const Search = ({ search, setSearch, filter, setFilter }) => {
  return (
    <>
      <input
        type="text"
        value={search}
        placeholder="Search Here"
        onChange={(event) => setSearch(event.target.value)}
      />
      <div>
        <select
          className="select-section"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="All">All</option>
          <option value="Africa">Africa</option>
          <option value="America">America</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>
    </>
  );
};

export default Search;
