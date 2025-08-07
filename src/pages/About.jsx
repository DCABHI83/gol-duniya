import React from 'react';
import styled, { keyframes } from 'styled-components';
import countryData from '../Api/countryData.json';

const About = () => {
  return (
    <>
      <Maincontainer>
        <CardContainer>
          {countryData.map(({ id, countryName, capital, population, interestingFact }) => (
            <Card key={id}>
              <h1 className="card-title">{countryName}</h1>
              <p>{`Capital: ${capital}`}</p>
              <p>{`Population: ${population}`}</p>
              <p>{`Interesting Fact: ${interestingFact}`}</p>
            </Card>
          ))}
        </CardContainer>
      </Maincontainer>
    </>
  );
};

export default About;

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Maincontainer = styled.div`
  width: 100%;
  padding: 2rem;
  background: black;
  display: flex;
  justify-content: center;
`;

const CardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  max-width: 1200px;
  width: 100%;
`;

const Card = styled.div`
  background: linear-gradient(135deg, #140425, #314260);
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0px 5px 15px rgba(0, 0, 0, 0.2);
  text-align: center;
  transition: transform 0.3s ease-in-out, background 0.3s ease-in-out;
  color: white;
  border-left: 5px solid #fff;
  animation: ${fadeInUp} 0.6s ease-in-out;

  &:hover {
    transform: translateY(-5px) scale(1.03);
    background: linear-gradient(135deg, #1b0f30, #3c5778);
  }

  .card-title {
    font-size: 1.6rem;
    font-weight: bold;
    margin-bottom: 0.5rem;
    text-transform: uppercase;
  }

  p {
    font-size: 1rem;
    margin: 0.3rem 0;
    opacity: 0.9;
  }
`;
