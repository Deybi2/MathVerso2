// app/sign-in.tsx
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { useState } from 'react';

export default function SignInScreen() {
  const backgroundImage = require('@/assets/images/Pantalla de Inicio.png');
  const { width } = Dimensions.get('window');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <ImageBackground
      source={backgroundImage}
      resizeMode="cover"
      style={{ flex: 1, width: '100%', height: '100%' }}>
      <View className="absolute inset-0 bg-black/50" />

      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 20,
          paddingVertical: 40,
        }}>
        <Text className="mb-6 text-center text-3xl font-bold text-white drop-shadow-md">
          Iniciar Sesión
        </Text>

        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Correo electrónico"
          placeholderTextColor="#ccc"
          keyboardType="email-address"
          autoCapitalize="none"
          style={{
            width: width * 0.85,
          }}
          className="mb-4 rounded-2xl bg-white/90 px-5 py-4 text-base text-black shadow"
        />

        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Contraseña"
          placeholderTextColor="#ccc"
          secureTextEntry
          style={{
            width: width * 0.85,
          }}
          className="mb-6 rounded-2xl bg-white/90 px-5 py-4 text-base text-black shadow"
        />

        <TouchableOpacity
          onPress={() => alert('Inicio de sesión exitoso (simulado)')}
          style={{
            width: width * 0.85,
          }}
          className="mb-4 rounded-2xl bg-indigo-600 py-4 shadow-lg active:bg-indigo-700">
          <Text className="text-center text-lg font-semibold text-white">Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/sign-up')}>
          <Text className="mt-2 text-center text-base text-white">
            ¿No tienes cuenta?{' '}
            <Text className="font-semibold text-indigo-300">Crear una nueva</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </ImageBackground>
  );
}
