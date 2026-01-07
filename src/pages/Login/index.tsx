import { useForm } from "react-hook-form";
import Button from "../../components/Button";
import Input from "../../components/Input";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { Container, LoginContainer, Column, Spacing, Title } from "./styles";
import { defaultValues, IFormLogin } from "./types";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";

const schema = yup
  .object({
    email: yup.string().email("E-mail inválido").required("Campo obrigatório"),
    password: yup.string().min(6, "No mínimo 6 caracteres").required("Campo obrigatório"),
  })
  .required();

const Login = () => {
  const { signIn, loading } = useAuth();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<IFormLogin>({
    resolver: yupResolver(schema),
    mode: "onBlur",
    defaultValues,
    reValidateMode: "onChange",
  });

  const onSubmit = async ({ email, password }: IFormLogin) => {
    setSubmitError(null);
    try {
      await signIn(email, password);
      // Aqui você pode navegar para uma rota protegida ou mostrar sucesso
      // ex.: navigate("/dashboard");
    } catch (err: any) {
      setSubmitError(err?.message ?? "Falha no login");
    }
  };

  return (
    <Container>
      <LoginContainer>
        <Column>
          <Title>Login</Title>
          <Spacing />
          <form onSubmit={handleSubmit(onSubmit)} style={{ width: "100%" }}>
            <Input
              name="email"
              placeholder="Email"
              control={control}
              errorMessage={errors?.email?.message}
            />
            <Spacing />
            <Input
              name="password"
              type="password"
              placeholder="Senha"
              control={control}
              errorMessage={errors?.password?.message}
            />
            <Spacing />
            {submitError && (
              <p style={{ color: "red", fontSize: 12, marginLeft: 10 }}>{submitError}</p>
            )}
            <Spacing />
            <Button
              title={loading ? "Entrando..." : "Entrar"}
              onClick={undefined} // usa submit nativo do form
            />
          </form>
        </Column>
      </LoginContainer>
    </Container>
  );
};

export default Login;
