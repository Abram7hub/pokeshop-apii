import styled, { css } from "styled-components";

const Button = styled.button`
  cursor: pointer;
  padding: 10px 12px;
  border-radius: 10px;
  font-weight: 600;
  border: 1px solid ${(p) => p.theme?.colors?.primary || "#111"};
  background: ${(p) => p.theme?.colors?.primary || "#111"};
  color: ${(p) => p.theme?.colors?.primaryText || "#fff"};

  &:hover {
    opacity: 0.9;
  }

  ${(p) =>
    p.$ghost &&
    css`
      background: transparent;
      color: ${p.theme?.colors?.text || "#111"};
      border: 1px solid ${p.theme?.colors?.border || "#e5e7eb"};
    `}

  ${(p) =>
    p.$danger &&
    css`
      border-color: #dc2626;
      background: #dc2626;
      color: #fff;
    `}

  ${(p) =>
    p.$sm &&
    css`
      padding: 6px 10px;
      border-radius: 8px;
      font-weight: 600;
    `}
`;

export default Button;
