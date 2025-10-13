// app/sign-up.tsx
import { View, Text, TextInput, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
import { router } from 'expo-router';

export default function SignUpScreen() {
  const { width } = Dimensions.get('window');

  return (
    <View style={{ flex: 1, backgroundColor: '#0E0E2C' }}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          alignItems: 'center',
          paddingVertical: 40,
        }}>
        <Text className="mb-8 text-center text-4xl font-extrabold text-white">Crear Cuenta</Text>

        {/* Inputs */}
        <View style={{ width: width * 0.85 }}>
          <Text className="mb-2 text-base text-gray-300">Nombre completo</Text>
          <TextInput
            placeholder="Tu nombre"
            placeholderTextColor="#bbb"
            className="mb-5 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white"
          />

          <Text className="mb-2 text-base text-gray-300">Correo electrónico</Text>
          <TextInput
            placeholder="ejemplo@email.com"
            placeholderTextColor="#bbb"
            className="mb-5 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white"
          />

          <Text className="mb-2 text-base text-gray-300">Contraseña</Text>
          <TextInput
            placeholder="••••••••"
            placeholderTextColor="#bbb"
            secureTextEntry
            className="mb-8 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white"
          />

          {/* Botón Crear Cuenta */}
          <TouchableOpacity
            onPress={() => router.push('/home')}
            className="mb-4 rounded-2xl bg-indigo-600 py-4 shadow-lg active:bg-indigo-700">
            <Text className="text-center text-lg font-semibold text-white">Registrarse</Text>
          </TouchableOpacity>

          {/* Volver */}
          <TouchableOpacity
            onPress={() => router.push('/')}
            className="rounded-2xl border border-gray-400/30 py-4">
            <Text className="text-center text-lg font-semibold text-gray-300">
              Volver al inicio
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
