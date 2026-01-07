import { ButtonContainer } from "./styles";
import { IButtonProps } from "./types";

const Button = ({ title, onClick }: IButtonProps) => {
  return <ButtonContainer onClick={onClick}>{title}</ButtonContainer>;
};
//<Button title={loading ? "Entrando..." : "Entrar"} onClick={undefined} />

export default Button;
