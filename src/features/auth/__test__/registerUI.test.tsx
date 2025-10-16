import React from "react";
import { render } from "@testing-library/react-native";
import  SignUpScreen  from "../screens/SignUpScreen";

describe("Interfaz - Registro", () => {
  it("renderiza todos los campos del formulario", () => {
    const { getByPlaceholderText, getByText } = render(<SignUpScreen />);
    expect(getByText("Crear cuenta")).toBeTruthy();
    expect(getByPlaceholderText("Correo electrónico")).toBeTruthy();
    expect(getByPlaceholderText("Contraseña")).toBeTruthy();
    expect(getByPlaceholderText("Confirmar contraseña")).toBeTruthy();
  });

  it("tiene el botón 'Registrarse'", () => {
    const { getByText } = render(<SignUpScreen />);
    expect(getByText("Registrarse")).toBeTruthy();
  });
});

