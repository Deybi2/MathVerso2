import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { pb } from '@/src/lib/pocketbase';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { width } = Dimensions.get('window');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor completa todos los campos.');
      return;
    }

    try {
      await pb.collection('users').authWithPassword(email, password);
      Alert.alert('Éxito', 'Inicio de sesión correcto.');
      router.push('/home');
    } catch (err: any) {
      console.error(err);
      Alert.alert('Error', 'Correo o contraseña incorrectos.');
    }
  };

  return (
    <View className="flex-1 items-center justify-center bg-white px-8 py-10">
      <Text className="mb-6 text-3xl font-extrabold text-indigo-700">Iniciar Sesión</Text>

      <TextInput
        placeholder="Correo electrónico"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        className="mb-4 w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3"
      />

      <TextInput
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        className="mb-6 w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3"
      />

      <TouchableOpacity
        onPress={handleLogin}
        style={{ width: width * 0.85 }}
        className="rounded-2xl bg-indigo-600 py-4 shadow-lg active:bg-indigo-700"
      >
        <Text className="text-center text-lg font-semibold text-white">Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/sign-up')} className="mt-4">
        <Text className="text-center text-indigo-700 underline">¿No tienes una cuenta?</Text>
      </TouchableOpacity>
    </View>
  );
}
