import React from "react";
import styled from "styled-components";

const HeaderWrapper = styled.header`
  padding: 20px;
  background: #222;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;

  nav a {
    color: white;
    margin-left: 15px;
    text-decoration: none;
    font-weight: 500;

    &:hover {
      color: #00d4ff;
    }
  }
`;

const Header = () => {
  return (
    <HeaderWrapper>
      <h2>My Website</h2>
      <nav>
        <a href="/">Home</a>
         <a href="/about">About</a>
        <a href="/register">Register</a>
        <a href="/login">Login</a>
       
      </nav>
    </HeaderWrapper>
  );
};

export default Header;
