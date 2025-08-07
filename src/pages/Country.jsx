import React, { useState, useTransition, useEffect } from 'react';
import styled, { keyframes } from "styled-components";
import { FaLongArrowAltRight } from "react-icons/fa";
import { NavLink } from 'react-router-dom';
import { getCountryData } from '../Api/PostApi';
import Search from '../ui/Search';
import Loader from '../ui/Loader';

const Country = () => {
  const [isPending, startTransition] = useTransition();
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const searchCountry = (curCountry) => {
    if (search.trim() === "") return true;
    return curCountry.name.common.toLowerCase().includes(search.toLowerCase());
  };

  const filterRegion = (curCountry) => {
    if (filter.toLowerCase() === "all") return true;
    return curCountry.region === filter;
  };

  const filterCountries = data.filter(
    (curCountry) => searchCountry(curCountry) && filterRegion(curCountry)
  );

  useEffect(() => {
    startTransition(() => {
      getCountryData()
        .then((res) => {
          setData(res.data);
        })
        .catch((error) => {
          console.error("Error fetching country data:", error);
        });
    });
  }, []);

  if (isPending) return <h1>Loading...</h1>

  return (
    <>
    <SearchContainer>
    <Search search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} />

    </SearchContainer>
      <CardContainer>
        {filterCountries.map((curELem, index) => (
          <Card key={index}>
            <div className="img-container">
              <img src={curELem.flags.png} alt={curELem.flags.alt} />
            </div>
            <h1 className="title">{curELem.name.common}</h1>
            <p>{`Population : ${curELem.population.toLocaleString()}`}</p>
            <p>{`Region : ${curELem.region}`}</p>
            <p>{`Capital : ${curELem.capital?.[0] || "N/A"}`}</p>
            <div className="btn-container">
              <NavLink to={`/country/${curELem.name.common}`} as="button">
                <button className='btn'>Read More <FaLongArrowAltRight /></button>
              </NavLink>
            </div>
          </Card>
        ))}
      </CardContainer>
    </>
  );
};

export default Country;

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const CardContainer = styled.div`
  width: 100%;
  background-color: #0b0f17;
  color: white;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 2rem;
  justify-content: center;
  animation: ${fadeIn} 0.8s ease-in-out;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(1, 1fr);
  }
`;

export const Card = styled.div`
  background: linear-gradient(135deg, #101826, #1f2a3a);
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.5);
  transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
  animation: ${fadeIn} 1s ease-in-out;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 8px 18px rgba(72, 153, 239, 0.6);
  }

  .img-container {
    width: 100%;
    display: flex;
    justify-content: center;
    margin-bottom: 1rem;
  }

  img {
    width: 120px;
    height: auto;
    border-radius: 10px;
    border: 3px solid white;
    transition: transform 0.3s ease-in-out;

    &:hover {
      transform: rotate(3deg);
    }
  }

  .title {
    font-size: clamp(1.4rem, 2.5vw, 2rem);
    font-weight: bold;
    margin-bottom: 0.5rem;
    color: #48a9ff;
    text-transform: uppercase;
  }

  p {
    font-size: clamp(1rem, 1.8vw, 1.2rem);
    color: #cbd5e1;
    margin-bottom: 0.5rem;
    line-height: 1.4;
  }

  .btn-container {
    margin-top: 1rem;
    display: flex;
    justify-content: center;
    a{
      text-decoration: none;
    }
   
  }

  .btn {
    background: linear-gradient(135deg, #2364d2, #45a2ff);
    color: white;
    font-size: clamp(1rem, 1.5vw, 1.2rem);
    font-weight: bold;
    border: none;
    border-radius: 8px;
    padding: 0.8rem 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    cursor: pointer;
    transition: all 0.3s ease-in-out;
    box-shadow: 0 4px 8px rgba(72, 153, 239, 0.4);
    text-decoration:none;

    &:hover {
      transform: translateY(-3px);
      box-shadow: 0 6px 12px rgba(72, 153, 239, 0.7);
    }
  

    svg {
      font-size: 1.2rem;
    }
  }
`;

const SearchContainer =styled.div`
  width:100%;
  background:linear-gradient(135deg, #101826, #1f2a3a) ;
  display: flex;
  justify-content: space-around;
  padding: 1rem;
  flex-wrap: wrap;
  input{
    background: linear-gradient(135deg, #101826, #1f2a3a);
    color: white;
    border-radius: 8px;
    padding: 1rem;
  }

  .select-section{
    background: linear-gradient(135deg, #101826, #1f2a3a);
    color: #210221;
    padding: 1rem;
    border-radius: 8px;
    font-size: 1rem;
  }

`
