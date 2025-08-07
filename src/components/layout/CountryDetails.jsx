import React, { useEffect, useState } from "react";
import styled, { keyframes } from "styled-components";
import { getCountryIndData } from "../../Api/PostApi";
import { useParams } from "react-router-dom";

const CountryDetails = () => {
  const params = useParams();
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const res = await getCountryIndData(params.id);
        setData(res.data[0]);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
      setIsLoading(false);
    };
    fetchData();
  }, [params.id]);

  if (isLoading) return <LoadingMessage>Loading...</LoadingMessage>;

  return (
    <InfoContainer>
      <div className="left-container">
        <img src={data?.flags?.png} alt={data?.flags?.alt || "Flag"} />
      </div>
      <div className="right-container">
        <h1>{data?.name?.common}</h1>
        <p className="native-name">
          <span>Native Names: </span>
          {data?.name?.nativeName
            ? Object.keys(data.name.nativeName)
                .map((key) => data.name.nativeName[key].common)
                .join(", ")
            : "N/A"}
        </p>
        <p className="population">{`Population: ${data.population.toLocaleString()}`}</p>
        <p className="region">{`Region: ${data.region}`}</p>
        <p className="sub-region">{`Sub Region: ${data.subregion}`}</p>
        <p className="capital">{`Capital: ${data.capital}`}</p>
        <p className="top">{`Top Level Domain: ${data.tld[0]}`}</p>
        <p className="currency">
          <span>Currencies: </span>
          {Object.keys(data.currencies)
            .map((curElem) => data.currencies[curElem].name)
            .join(", ")}
        </p>
        <p className="languages">
          <span>Languages: </span>
          {Object.keys(data.languages)
            .map((key) => data.languages[key])
            .join(", ")}
        </p>
      </div>
    </InfoContainer>
  );
};

export default CountryDetails;

const LoadingMessage = styled.h1`
  text-align: center;
  font-size: clamp(1rem, 5vw, 2rem);
  color: white;
`;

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

const InfoContainer = styled.div`
  width: 100%;
  background: linear-gradient(135deg, #0b111e, #4c6591);
  color: white;
  display: flex;
  justify-content: space-around;
  align-items: center;
  flex-wrap: wrap;
  min-height: 65vh;
  padding: 2rem;
  animation: ${fadeIn} 0.8s ease-in-out;

  .left-container {
    width: 50%;
    display: flex;
    justify-content: center;
    animation: ${fadeIn} 1s ease-in-out;

    img {
      width: 80%;
      max-width: 400px;
      border-radius: 10px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
      transition: transform 0.3s ease-in-out;

      &:hover {
        transform: scale(1.05);
      }
    }
  }

  .right-container {
    width: 50%;
    display: flex;
    flex-direction: column;
    gap: 15px;
    justify-content: center;
    align-items: flex-start;
    padding: 1.5rem;
    animation: ${fadeIn} 1.2s ease-in-out;

    h1 {
      font-size: clamp(1.8rem, 5vw, 2.5rem);
      font-weight: bold;
      color: #ffcc00;
      text-transform: uppercase;
    }

    p {
      font-size: clamp(1rem, 3vw, 1.2rem);
      margin: 0.5rem 0;
      line-height: 1.5;
      color: #f1f1f1;
      transition: opacity 0.5s ease-in-out;
    }

    span {
      font-weight: bold;
      color: #f39c12;
    }
  }

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    justify-content: center;
    align-items: center;
    padding: 1rem;

    .left-container {
      width: 100%;
    }

    .right-container {
      width: 100%;
      align-items: center;
      text-align: center;
    }
  }
`;
