import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import  SignUpScreen  from "../screens/SignUpScreen";

describe("Contraseñas - Registro", () => {
  it("muestra error si las contraseñas no coinciden", async () => {
    const { getByPlaceholderText, getByText } = render(<SignUpScreen />);
    fireEvent.changeText(getByPlaceholderText("Correo electrónico"), "test@mail.com");
    fireEvent.changeText(getByPlaceholderText("Contraseña"), "123");
    fireEvent.changeText(getByPlaceholderText("Confirmar contraseña"), "321");
    fireEvent.press(getByText("Registrarse"));
    await waitFor(() => {
      expect(getByText(/no coinciden/i)).toBeTruthy();
    });
  });

  it("muestra error si la contraseña es muy corta", async () => {
    const { getByPlaceholderText, getByText } = render(<SignUpScreen />);
    fireEvent.changeText(getByPlaceholderText("Correo electrónico"), "user@mail.com");
    fireEvent.changeText(getByPlaceholderText("Contraseña"), "12");
    fireEvent.changeText(getByPlaceholderText("Confirmar contraseña"), "12");
    fireEvent.press(getByText("Registrarse"));
    await waitFor(() => {
      expect(getByText(/demasiado corta/i)).toBeTruthy();
    });
  });
});
