import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import  SignUpScreen  from "../screens/SignUpScreen";
import { pb } from "../../../lib/pocketbase";

jest.mock("../../../services/pocketbaseClient", () => ({
  pb: {
    collection: jest.fn().mockReturnValue({
      create: jest.fn(),
    }),
  },
}));

describe("PocketBase - Registro", () => {
  beforeEach(() => jest.clearAllMocks());

  it("llama al método create correctamente", async () => {
    const mockCreate = jest.fn().mockResolvedValue({ id: "user123" });
    (pb.collection as jest.Mock).mockReturnValue({ create: mockCreate });

    const { getByPlaceholderText, getByText } = render(<SignUpScreen />);
    fireEvent.changeText(getByPlaceholderText("Correo electrónico"), "test@mail.com");
    fireEvent.changeText(getByPlaceholderText("Contraseña"), "123456");
    fireEvent.changeText(getByPlaceholderText("Confirmar contraseña"), "123456");
    fireEvent.press(getByText("Registrarse"));

    await waitFor(() => {
      expect(mockCreate).toHaveBeenCalledWith({
        email: "test@mail.com",
        password: "123456",
        passwordConfirm: "123456",
      });
    });
  });
});
