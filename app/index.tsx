// app/index.tsx
import { View, Text, ImageBackground, TouchableOpacity, Dimensions } from 'react-native';
import { router } from 'expo-router';

export default function WelcomeScreen() {
  const backgroundImage = require('@/assets/images/Pantalla de Inicio.png');
  const { width, height } = Dimensions.get('window');

  return (
    <View style={{ flex: 1, backgroundColor: '#0E0E2C' }}>
      <ImageBackground
        source={backgroundImage}
        style={{
          flex: 1,
          width: width,
          height: height,
          justifyContent: 'center',
          alignItems: 'center',
        }}
        resizeMode="cover">
        {/* Capa semitransparente para mejor contraste de texto */}
        <View className="absolute inset-0 bg-black/35" />

        {/* Contenido centrado */}
        <View className="w-[85%] items-center">
          <Text className="mb-5 text-center text-4xl font-extrabold text-white drop-shadow-lg">
            ¡Bienvenido a{'\n'}Matemáticas en Verso!
          </Text>

          <Text className="mb-12 text-center text-lg leading-relaxed text-gray-200">
            Aprende con ejercicios poéticos, guarda tu progreso{'\n'}y disfruta de resolver con
            arte.
          </Text>

          {/* Botón Crear Cuenta */}
          <TouchableOpacity
            onPress={() => router.push('/sign-up')}
            style={{ width: '100%' }}
            className="mb-5 rounded-2xl bg-indigo-600 py-4 shadow-lg active:bg-indigo-700">
            <Text className="text-center text-lg font-semibold text-white">Crear Cuenta</Text>
          </TouchableOpacity>

          {/* Botón Iniciar Sesión */}
          <TouchableOpacity
            onPress={() => router.push('/sign-in')}
            style={{ width: '100%' }}
            className="rounded-2xl bg-white py-4 shadow-lg active:bg-gray-200">
            <Text className="text-center text-lg font-semibold text-indigo-700">
              Iniciar Sesión
            </Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
}
