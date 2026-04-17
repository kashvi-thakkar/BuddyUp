import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { userServices } from '../utils/api';
import EmailInput from './EmailInput';
import PasswordInput from './PasswordInput';

export default function LoginComponent({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      // Fetch all users from database
      const users = await userServices.getAllUsers();
      
      // Find user with matching email and password
      const user = users.find(u => u.email === email);
      
      if (!user) {
        Alert.alert('Error', 'Email not found');
        setLoading(false);
        return;
      }

      // In production, use proper password hashing (bcryptjs)
      // For now, simple comparison
      if (user.password !== password) {
        Alert.alert('Error', 'Invalid password');
        setLoading(false);
        return;
      }

      // Login successful
      Alert.alert('Success', `Welcome ${user.username}!`);
      // Store user in context/redux and navigate to home
      // Example: dispatch(setUser(user));
      navigation?.navigate('Home', { userId: user.id });

    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', 'Unable to connect to server. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login to BuddyUp</Text>
      
      <EmailInput value={email} onChangeText={setEmail} />
      <PasswordInput value={password} onChangeText={setPassword} />

      <TouchableOpacity 
        style={[styles.loginBtn, loading && styles.disabled]}
        onPress={handleLogin}
        disabled={loading}
      >
        <Text style={styles.loginBtnText}>
          {loading ? 'Logging in...' : 'Login'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation?.navigate('Signup')}>
        <Text style={styles.signupLink}>Don't have an account? Sign up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  loginBtn: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  loginBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.6,
  },
  signupLink: {
    color: '#007AFF',
    textAlign: 'center',
    marginTop: 15,
    fontSize: 14,
  },
});
