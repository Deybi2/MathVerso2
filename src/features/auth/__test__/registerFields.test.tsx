import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import  SignUpScreen  from "../screens/SignUpScreen";

describe("Validación de campos - Registro", () => {
  it("muestra error si falta el correo electrónico", async () => {
    const { getByPlaceholderText, getByText } = render(<SignUpScreen />);
    fireEvent.changeText(getByPlaceholderText("Contraseña"), "123456");
    fireEvent.changeText(getByPlaceholderText("Confirmar contraseña"), "123456");
    fireEvent.press(getByText("Registrarse"));
    await waitFor(() => {
      expect(getByText(/correo electrónico/i)).toBeTruthy();
    });
  });

  it("muestra error si el formato del correo es inválido", async () => {
    const { getByPlaceholderText, getByText } = render(<SignUpScreen />);
    fireEvent.changeText(getByPlaceholderText("Correo electrónico"), "correo_invalido");
    fireEvent.press(getByText("Registrarse"));
    await waitFor(() => {
      expect(getByText(/correo inválido/i)).toBeTruthy();
    });
  });
});
