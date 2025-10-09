// app/index.tsx
import { View, Text, ImageBackground, Animated, Easing } from "react-native";
import { useEffect, useRef } from "react";
import { router } from "expo-router";
import { Button } from "@/components/ui/button";

export default function WelcomeScreen() {
  const backgroundImage = require("@/assets/images/splash.png");

  // Animación de fade-in
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacityAnim, {
      toValue: 1,
      duration: 1200,
      easing: Easing.out(Easing.exp),
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <ImageBackground
      source={backgroundImage}
      resizeMode="cover"
      className="flex-1 justify-center items-center bg-black"
    >
      <Animated.View
        style={{ opacity: opacityAnim }}
        className="bg-black/70 p-8 w-[90%] rounded-2xl shadow-2xl items-center"
      >
        {/* Título */}
        <Text className="text-white text-4xl font-extrabold mb-4 text-center">
          ¡Bienvenido a{"\n"}Matemáticas en Verso!
        </Text>

        {/* Subtítulo */}
        <Text className="text-gray-300 text-lg mb-10 text-center leading-relaxed">
          Tu viaje hacia la lógica y la belleza poética comienza aquí.
        </Text>

        {/* Botón de inicio de sesión */}
        <Button
          onPress={() => router.push("/sign-in")}
          variant="primary"
          className="w-full py-4 rounded-xl bg-indigo-600 active:bg-indigo-700 shadow-lg mb-5"
        >
          <Text className="text-white text-lg font-semibold">
            Iniciar Sesión
          </Text>
        </Button>

        {/* Botón de registro */}
        <Button
          onPress={() => router.push("/sign-up")}
          variant="secondary"
          className="w-full py-4 rounded-xl bg-gray-100 active:bg-gray-200 shadow-lg"
        >
          <Text className="text-gray-900 text-lg font-semibold">
            Crear Nueva Cuenta
          </Text>
        </Button>
      </Animated.View>
    </ImageBackground>
  );
}
