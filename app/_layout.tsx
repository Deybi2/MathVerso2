// app/_layout.tsx
import { Stack, router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import "@/global.css"

// Simulación de un hook de autenticación
const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simular la carga inicial (ej. verificar token en async storage)
    setTimeout(() => {
      setIsAuthenticated(false); // Por defecto, es usuario nuevo
      setIsLoading(false);
      SplashScreen.hideAsync();
    }, 1500);
  }, []);

  // Función para simular el login/registro
  const signIn = () => setIsAuthenticated(true);
  
  return { isAuthenticated, isLoading, signIn };
};

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { isAuthenticated, isLoading, signIn } = useAuth(); // Usar el hook simulado

  // Puedes pasar la función signIn a las rutas si necesitas
  // usarla en los formularios de login/registro.

  if (isLoading) {
    return null;
  }

  return (
    <Stack>
      {/* Si el usuario NO está autenticado, su punto de entrada debe ser la 
        pantalla de Bienvenida (index.tsx) o Iniciar Sesión/Registrarse.
      */}
      {!isAuthenticated ? (
        <Stack.Screen name="index" options={{ headerShown: false }} /> // Bienvenida
      ) : (
        // Si está autenticado, el usuario accede a la app principal (ej. el Mapa)
        <Stack.Screen name="(main)" options={{ headerShown: false }} />
      )}
      
      {/* La pantalla de Registro/Creación de Cuenta (sign-up) debe ser accesible para todos */}
      <Stack.Screen 
        name="sign-up" 
        options={{ 
          title: 'Crear Cuenta', 
          presentation: 'modal', // Estilo modal para una mejor experiencia de formulario
          headerShown: false // Ocultamos el header para usar el diseño del mock
        }} 
      />
      <Stack.Screen 
        name="sign-in" 
        options={{ 
          title: 'Iniciar Sesión', 
          presentation: 'modal',
          headerShown: false
        }} 
      />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}
