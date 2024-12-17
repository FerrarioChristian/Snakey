import React from "react";
import styled from "styled-components";

function Title() {
  return (
    <Text>Snakey.io</Text>
  );
}

const Text = styled.h1`
  font-size: 64px;
  font-family: "Fredoka One", cursive;
  color: #2C1867;
  margin: 8px auto;
  font-weight: 400;
`;

export default Title;
