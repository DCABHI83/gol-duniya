import React from 'react'
import footerApi from '../Api/footerApi.json'
import styled from 'styled-components'
import { MdPlace } from "react-icons/md";
import { IoCallSharp } from "react-icons/io5";
import { TbMailPlus } from "react-icons/tb";

const Footer = () => {
  const footerIcon= {
    MdPlace : <MdPlace/>,
    IoCallSharp : <IoCallSharp />,
    TbMailPlus : <TbMailPlus/>


  }
  return (
    <>
<FooterContainer>
  {
    footerApi.map((curElem,index)=>{
      const {icon,title,details} = curElem
      return (
     <Container key={index}>

        <div className="icon-container">
      {footerIcon[icon]}
        </div>
        <div className="text-container">
        <p>{title}</p>
        <p>{details}</p>
        </div>
     </Container>
      
      )
    })
  }
</FooterContainer>
    </>
  )
}

export default Footer

const FooterContainer = styled.div`
  width: 100%;
  background-color: #171F29;
  min-height: 32vh;  
  color: white;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 2rem 0;
  flex-wrap: wrap;  
  box-sizing: border-box;
`;


const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  max-width: 300px;
  text-align: left;
  
  .icon-container {
    font-size: 2rem;
    color: #f39c12;
  }

  .text-container {
    display: flex;
    flex-direction: column;
  }

  .text-container p:first-child {
    font-size: 1.2rem;
    font-weight: bold;
  }

  .text-container p:last-child {
    font-size: 1rem;
    color: #ccc;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

