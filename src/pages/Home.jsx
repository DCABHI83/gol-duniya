import React from "react";
import styled, { keyframes } from "styled-components";
import { FaLongArrowAltRight } from "react-icons/fa";
import About from "./About";
import { NavLink } from "react-router-dom";

const Home = () => {
  return (
    <>
      <HeroContainer>
        <div className="left-container">
          <div className="title">
            <h1>
              Explore the world, One <br />
              Country at a Time.
            </h1>
          </div>
          <div className="info">
            <p>
              Discover the history, culture, and beauty of every nation. Sort,
              search, and <br /> filter through countries to find the details
              you need.
            </p>
            <NavLink to="/country">
            <button className="btn">
              Start Exploring <FaLongArrowAltRight />
            </button>
            </NavLink>
          
          </div>
        </div>
        <div className="right-container">
          <div className="image-container">
            <img src="/images/world.png" alt="world image" />
          </div>
        </div>
      </HeroContainer>
      <About />
    </>
  );
};

export default Home;

// Animations
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const zoomIn = keyframes`
  from {
    transform: scale(0.9);
    opacity: 0.8;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
`;

const HeroContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2rem;
  background: #171f29;
  color: white;
  overflow: hidden;

  .left-container {
    width: 50%;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    animation: ${fadeInUp} 1s ease-in-out;

    .title h1 {
      font-size: clamp(2rem, 4vw, 4rem);
      font-weight: bold;
      line-height: 1.2;
    }

    .info p {
      font-size: clamp(1rem, 1.5vw, 1.2rem);
      line-height: 1.5;
      color: #ddd;
    }

    a{
      text-decoration: none;
    }

    .btn {
      margin-top: 1rem;
      padding: 0.8rem 1.5rem;
      font-size: clamp(1rem, 1.5vw, 1.2rem);
      background: linear-gradient(135deg, #6a11cb, #2575fc);
      border: none;
      color: white;
      border-radius: 8px;
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      transition: all 0.3s ease-in-out;
      box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.3);
      animation: ${fadeInUp} 1.2s ease-in-out;
      

      &:hover {
        transform: scale(1.05);
        background: linear-gradient(135deg, #2575fc, #6a11cb);
        box-shadow: 0px 6px 15px rgba(0, 0, 0, 0.4);
      }
    }
  }

  .right-container {
    width: 50%;
    display: flex;
    justify-content: center;

    .image-container img {
      max-width: 100%;
      height: auto;
      object-fit: contain;
      animation: ${zoomIn} 1s ease-in-out;
    }
  }

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    padding: 1rem;

    .left-container,
    .right-container {
      width: 100%;
    }

    .btn {
      justify-content: center;
    }
  }
`;
