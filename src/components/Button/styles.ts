import styled from "styled-components";

export const ButtonContainer = styled.button<{ disabled?: boolean }>`
  width: 100%;
  height: 42px;
  background-color: #81259d;
  color: #fff;
  border: 1px solid #81259d;
  border-radius: 21px;
  opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};

  &:hover {
    opacity: 0.6;
  }
`;
