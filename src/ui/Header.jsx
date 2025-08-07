import React, { useState } from "react";
import styled from "styled-components";
import { NavLink } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";

const Header = () => {
  const [show, setShow] = useState(false);

  const handleClick = () => {
    setShow((prev) => !prev);
  };

  return (
    <>
      <HeaderContainer>
        <Content>
          <div className="logo">
            <h2>WorldAtlas</h2>
          </div>
          <nav className={`menu ${show ? "menu-mobile" : "menu-web"}`}>
            <NavLink to="/" className="nav-link" onClick={() => setShow(false)}>
              Home
            </NavLink>
            <NavLink to="/about" className="nav-link" onClick={() => setShow(false)}>
              About
            </NavLink>
            <NavLink to="/country" className="nav-link" onClick={() => setShow(false)}>
              Country
            </NavLink>
            <NavLink to="/contact" className="nav-link" onClick={() => setShow(false)}>
              Contact
            </NavLink>
          </nav>
          <GiHamburgerMenu className="bar-icon" onClick={handleClick} />
        </Content>
      </HeaderContainer>
    </>
  );
};

export default Header;

const HeaderContainer = styled.header`
  width: 100%;
  background: #171f29;
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 1000;
`;

const Content = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  position: relative;

  .logo h2 {
    color: #f39c12;
    font-size: 1.8rem;
    font-weight: bold;
    cursor: pointer;
  }

  .menu {
    display: flex;
    gap: 20px;
    align-items: center;
  }

  .bar-icon {
    color: white;
    display: none;
    font-size: 2.5rem;
    cursor: pointer;
  }

  .nav-link {
    text-decoration: none;
    color: white;
    font-size: 1.2rem;
    transition: color 0.3s ease-in-out;
    padding: 5px 10px;
  }

  .nav-link:hover {
    color: #f39c12;
  }

  .nav-link.active {
    color: #9d0a11;
    font-weight: bold;
    border-bottom: 2px solid #9d0a11;
  }

  @media (max-width: 768px) {
    .menu-web {
      display: none;
    }

    .bar-icon {
      display: block;
    }

    .menu-mobile {
      display: flex;
      flex-direction: column;
      position: absolute;
      top: 4rem;
      right: 0;
      background: rgba(23, 31, 41, 0.95);
      padding: 1rem 2rem;
      border-radius: 8px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
      transition: all 0.3s ease-in-out;
      animation: slideIn 0.3s ease-in-out;
    }

    @keyframes slideIn {
      from {
        transform: translateX(50px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  }
`;
