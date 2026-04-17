import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Image, TextInput, KeyboardAvoidingView, Platform, ActivityIndicator, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { userServices } from '../utils/api';
import { UserContext } from '../context/UserContext';

const LoginScreen = ({ navigation, setIsLoggedIn }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { setUser } = useContext(UserContext);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      // Fetch all users from database
      const users = await userServices.getAllUsers();
      
      // Find user with matching email
      const user = users.find(u => u.email === email);
      
      if (!user) {
        Alert.alert('Error', 'User not found');
        setLoading(false);
        return;
      }

      // Check password (in production, use bcrypt for comparison)
      if (user.password !== password) {
        Alert.alert('Error', 'Invalid password');
        setLoading(false);
        return;
      }

      // Store user data
      await AsyncStorage.setItem('user', JSON.stringify(user));
      setUser({
        email: user.email,
        id: user.id,
        username: user.username,
        skills: user.skills || [],
        interests: user.interests || [],
        connections: user.connections || [],
      });
      
      Alert.alert('Success', `Welcome ${user.username}!`);
      setIsLoggedIn(true);
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Error', 'Unable to connect to server. Make sure backend is running on http://localhost:3000');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.content}>
        {/* Logo Section */}
        <View style={styles.logoContainer}>
          <Image 
            source={require('../assets/logo.png')} 
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.logoText}>BuddyUp</Text>
          <Text style={styles.tagline}>Connect, Collaborate & Grow</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>College Email</Text>
            <TextInput
              style={styles.input}
              placeholder="student@university.edu"
              placeholderTextColor="#9CA3AF"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#9CA3AF"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
            />
          </View>

          <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>Login</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('Signup')} style={styles.linkContainer}>
            <Text style={styles.linkText}>Don't have an account? <Text style={styles.linkHighlight}>Sign up</Text></Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },
  logoContainer: { 
    alignItems: 'center', 
    marginBottom: 48 
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 16,
    borderRadius: 25,
  },
  logoText: { 
    fontSize: 32, 
    fontWeight: 'bold', 
    color: '#A30000', 
    marginBottom: 8 
  },
  tagline: { 
    fontSize: 14, 
    color: '#6B7280', 
    textAlign: 'center' 
  },
  form: { gap: 16 },
  inputContainer: { gap: 8 },
  label: { fontSize: 14, fontWeight: '600', color: '#374151' },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    backgroundColor: '#F9FAFB',
    color: '#111827',
  },
  button: {
    backgroundColor: '#A30000',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  linkContainer: { alignItems: 'center', marginTop: 16 },
  linkText: { color: '#6B7280', fontSize: 14 },
  linkHighlight: { color: '#A30000', fontWeight: '600' },
});

export default LoginScreen;