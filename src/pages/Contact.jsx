import React, { useState } from "react";
import styled from "styled-components";

const Contact = () => {
const handleFormSubmit = (formData)=>{
  const inputData = Object.fromEntries(formData.entries())
  console.log(inputData)
}
  return (
    <>
      <ContactContainer>
        <form action={handleFormSubmit}>
          <h1>Contact Us</h1>
          <input
            type="text"
            required
            autoComplete="off"
            name="username"
            placeholder="Enter Your Name"
          />
          <input
            type="email"
            required
            autoComplete="off"
            name="email"
            placeholder="Enter Your Email"
          />
          <textarea
            name="message"
            id="message"
            placeholder="Enter your message..."
          ></textarea>
          <button type="submit" value="send">SEND</button>
        </form>
      </ContactContainer>
    </>
  );
};

export default Contact;

const ContactContainer = styled.div`
  width: 100%;
  min-height: 60vh;
  background-color: #171f29;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  padding: 2rem;
  form {
    width: 90%;
    max-width: 500px;
    display: flex;
    flex-direction: column;
    gap: 15px;
    justify-content: center;
    align-items: center;
    background: #21303c;
    padding: 2rem;
    border-radius: 10px;
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.2);
    h1 {
      font-size: 1.8rem;
      font-weight: 600;
      margin-bottom: 10px;
    }

    input,
    textarea {
      width: 100%;
      padding: 10px;
      border-radius: 8px;
      border: 1px solid #444;
      background: #2b3d4f;
      color: white;
      font-size: 1rem;
      outline: none;
    }

    input::placeholder,
    textarea::placeholder {
      color: #aaa;
    }
  }

  button {
    width: 100%;
    padding: 12px;
    background-color: #9d0a11;
    color: white;
    font-size: 1rem;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    transition: 0.3s ease-in-out;
  }

  button:hover {
    background-color: #7b070d;
  }

  textarea {
    min-height: 120px;
    resize: none;
  }
`;
