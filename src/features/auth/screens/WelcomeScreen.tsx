import React from 'react';
import { View, Text, ImageBackground, TouchableOpacity, Dimensions } from 'react-native';
import { router } from 'expo-router';

export default function WelcomeScreen() {
  const backgroundImage = require('@/assets/images/Pantalla de Inicio.png');
  const { width } = Dimensions.get('window');

  return (
    <ImageBackground
      source={backgroundImage}
      resizeMode="cover"
      style={{ flex: 1, width: '100%', height: '100%' }}
      imageStyle={{ resizeMode: 'cover' }}
    >
      <View className="absolute inset-0 bg-black/40" />

      <View className="flex-1 items-center justify-center px-8">
        <Text className="mb-4 text-center text-4xl font-extrabold text-white drop-shadow-lg">
          ¡Bienvenido a {'\n'} Matemáticas en Verso!
        </Text>

        <Text className="mb-12 text-center text-lg leading-relaxed text-gray-200">
          Aprende con ejercicios poéticos, guarda tu progreso {'\n'} y disfruta resolviendo con arte.
        </Text>

        <TouchableOpacity
          onPress={() => router.push('/sign-up')}
          style={{ width: width * 0.85 }}
          className="mb-5 rounded-2xl bg-indigo-600 py-4 shadow-lg active:bg-indigo-700"
        >
          <Text className="text-center text-lg font-semibold text-white">Crear Cuenta</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push('/sign-in')}
          style={{ width: width * 0.85 }}
          className="rounded-2xl bg-white py-4 shadow-lg active:bg-gray-200"
        >
          <Text className="text-center text-lg font-semibold text-indigo-700">Iniciar Sesión</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}
