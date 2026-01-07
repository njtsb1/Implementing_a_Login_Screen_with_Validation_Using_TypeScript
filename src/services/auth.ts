export type SignInResponse = {
  token: string;
  user: { email: string };
};

export async function signIn(email: string, password: string): Promise<SignInResponse> {
  // Simula latência de rede
  await new Promise((res) => setTimeout(res, 800));

  // Regra mock: qualquer email válido e senha com 6+ caracteres "funciona"
  if (email && password.length >= 6) {
    return {
      token: "mock-jwt-token-123",
      user: { email },
    };
  }

  throw new Error("Credenciais inválidas");
}
