import { AntDesign, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { GoogleAuthProvider, signInWithCredential, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { authFirebase } from '../firebase/config';

import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { googleOAuthConfig } from '../firebase/config';

// ...Maneja la redirección en web o simulador
WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [request, response, promptAsync] = Google.useAuthRequest({
    clientId: googleOAuthConfig.expoClientId,
    iosClientId: googleOAuthConfig.iosClientId,
    webClientId: googleOAuthConfig.webClientId,
    scopes: ['openid', 'email', 'profile'],
    responseType: 'id_token', // Fuerza devolución del ID token
  });

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(authFirebase, email, password);
      Alert.alert('Éxito', 'Has iniciado sesión');
      router.replace('/home');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };
  useEffect(() => {
    if (response?.type === 'success') {
      const { id_token } = response.params;

      if (!id_token) {
        console.warn('No se recibió idToken válido:', response);
        return;
      }

      const credential = GoogleAuthProvider.credential(id_token);

      signInWithCredential(authFirebase, credential)
        .then(() => {
          console.log('Inicio de sesión con Google exitoso');
          router.replace('/home');
        })
        .catch((error) => {
          console.error('Error en login de Firebase con Google:', error);
          Alert.alert('Error', 'No se pudo iniciar sesión con Google');
        });
    }
  }, [response]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión</Text>

      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <View style={styles.passwordContainer}>
        <TextInput
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
          placeholder="Contraseña"
          style={styles.passwordInput}
        />
        <MaterialCommunityIcons
          name={showPassword ? 'eye-off' : 'eye'}
          size={24}
          color="#aaa"
          onPress={() => setShowPassword(!showPassword)}
          style={styles.icon}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Ingresar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        disabled={!request}
        onPress={() => promptAsync()}
        style={styles.googleButton}
      >
        <AntDesign name="google" size={22} color="#fff" style={{ marginRight: 8 }} />
        <Text style={styles.googleText}>Continuar con Google</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f3f4ff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    marginBottom: 40,
    fontWeight: 'bold',
    color: '#0833f0b7',
  },
  passwordContainer: {
    flexDirection: 'row',
    width: '100%',
    height: 50,
    borderColor: '#3405e0f7',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  passwordInput: {
    flex: 1,
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#3405e0f7',
    borderWidth: 1,
    marginBottom: 20,
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#3405e0f7',
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 8,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  googleButton: {
    flexDirection: 'row',
    backgroundColor: '#DB4437',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 8,
    alignItems: 'center',
  },
  googleText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  icon: {
    marginLeft: 10,
  },
});
