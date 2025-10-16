import React, { useState } from 'react';
import { TextInput, TouchableOpacity, View } from 'react-native';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';

const SignUpScreen = () => {
  const [nombre,cambiarNombre]=useState("")
  const [mensajeDeError, ponerMensajeDeError] = useState("")

  function registrar() {
    if (nombre === ""){
      return ponerMensajeDeError;
    }
  }
  return (
    <>
      <View>
        <Text> Formulario de Contacto </Text>

        <View>
          <TextInput
            placeholder="Ingrese su nombre de usuario: "
            onChangeText={cambiarNombre}
            // onBlur={handleBlur('nombresyapellidos')}
            value={nombre}
            keyboardType="default"
          />
{mensajeDeError == "" && <Text>{mensajeDeError}</Text>}
          {/* <TextInput
            placeholder="micorreo@micorreo.com"
            // onChangeText={handleChange('email')}
            // onBlur={handleBlur('email')}
            // value={values.email}
            keyboardType="email-address"
          /> */}

          <Button onPress={registrar}>Registrarse</Button>
        </View>
      </View>
    </>
  );
};

export default SignUpScreen;
