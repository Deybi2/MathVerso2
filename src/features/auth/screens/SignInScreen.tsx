import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  Dimensions,
} from "react-native";
import { router } from "expo-router";
import { pb } from "@/src/lib/pocketbase";

export default function SignInScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { width } = Dimensions.get("window");

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Por favor completa todos los campos.");
      return;
    }

    try {
      await pb.collection("users").authWithPassword(email, password);
      Alert.alert("Éxito", "Inicio de sesión correcto.");
      router.push("/home");
    } catch (err: any) {
      console.error(err);
      Alert.alert("Error", "Correo o contraseña incorrectos.");
    }
  };

  return (
    <View className="flex-1 bg-gradient-to-b from-indigo-50 to-white items-center justify-center px-8 py-12">
      <Text className="text-3xl font-extrabold text-indigo-700 mb-2">
        Iniciar Sesión
      </Text>
      <Text className="text-gray-500 text-center mb-8">
        Bienvenido de nuevo a tu universo matemático.
      </Text>

      <TextInput
        placeholder="Correo electrónico"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        className="w-full mb-4 rounded-2xl border border-gray-300 bg-white px-5 py-3 text-base shadow-sm"
      />

      <TextInput
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        className="w-full mb-8 rounded-2xl border border-gray-300 bg-white px-5 py-3 text-base shadow-sm"
      />

      <TouchableOpacity
        onPress={handleLogin}
        style={{ width: width * 0.85 }}
        className="rounded-2xl bg-indigo-600 py-4 shadow-lg active:bg-indigo-700"
      >
        <Text className="text-center text-white text-lg font-semibold">
          Entrar
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push("/sign-up")}
        className="mt-5"
      >
        <Text className="text-center text-indigo-700 underline text-base">
          ¿No tienes una cuenta?
        </Text>
      </TouchableOpacity>
    </View>
  );
}
