import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { pb } from '@/src/lib/pocketbase';

export default function SignUpScreen() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const { width } = Dimensions.get('window');

  const handleRegister = async () => {
    if (!nombre || !email || !password || !confirmar) {
      Alert.alert('Error', 'Todos los campos son obligatorios.');
      return;
    }

    if (password !== confirmar) {
      Alert.alert('Error', 'Las contraseñas no coinciden.');
      return;
    }

    try {
      const data = {
        email,
        password,
        passwordConfirm: confirmar,
        nombre,
      };

      await pb.collection('users').create(data);

      Alert.alert('Éxito', 'Cuenta creada correctamente.');
      router.push('/sign-in');
    } catch (err: any) {
      console.error(err);
      Alert.alert('Error', err.message || 'Error al crear la cuenta.');
    }
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="bg-white">
      <View className="flex-1 items-center justify-center px-8 py-10">
        <Text className="mb-6 text-3xl font-extrabold text-indigo-700">Crear Cuenta</Text>

        <TextInput
          placeholder="Nombre de usuario"
          value={nombre}
          onChangeText={setNombre}
          className="mb-4 w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3"
        />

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
          className="mb-4 w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3"
        />

        <TextInput
          placeholder="Confirmar contraseña"
          value={confirmar}
          onChangeText={setConfirmar}
          secureTextEntry
          className="mb-6 w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3"
        />

        <TouchableOpacity
          onPress={handleRegister}
          style={{ width: width * 0.85 }}
          className="rounded-2xl bg-indigo-600 py-4 shadow-lg active:bg-indigo-700"
        >
          <Text className="text-center text-lg font-semibold text-white">Registrarse</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/sign-in')} className="mt-4">
          <Text className="text-center text-indigo-700 underline">¿Ya tienes una cuenta?</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
