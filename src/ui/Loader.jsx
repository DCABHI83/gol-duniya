import React from "react";
import styled from "styled-components";
const Loader = () => {
  return (
    <>
      <LoaderContainer>
       <img src="./images/animation.gif" alt="animate" />
      </LoaderContainer>
    </>
  );
};

export default Loader;
const LoaderContainer = styled.div`
width: 100%;
min-height: 60vh;
display: flex;
justify-content: center;
align-items: center;

`
