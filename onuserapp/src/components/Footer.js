import React from "react";
import styled from "styled-components";

const FooterWrapper = styled.footer`
  padding: 15px;
  background: #222;
  color: white;
  text-align: center;
  margin-top: auto;
`;

const Footer = () => {
  return (
    <FooterWrapper>
      © 2025 My Website. All Rights Reserved.
    </FooterWrapper>
  );
};

export default Footer;