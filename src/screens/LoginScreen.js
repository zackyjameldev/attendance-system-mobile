import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../styles';
import { authAPI } from '../utils/api';
import { storage } from '../utils/storage';
import { USER_ROLES } from '../constants/config';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    setLoading(true);
    try {
      const data = await authAPI.login(email, password);

      await storage.setToken(data.token);
      await storage.setUserData(data.user);
      await storage.setUserRole(data.user.role);

      if (data.user.role === USER_ROLES.TEACHER) {
        navigation.replace('TeacherHome');
      } else if (data.user.role === USER_ROLES.STUDENT) {
        navigation.replace('StudentHome');
      } else {
        Alert.alert('Error', 'This app is only for teachers and students');
      }
    } catch (error) {
      Alert.alert('Error', error.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.heroSurface}>
        <Text style={styles.heroTitle}>Attendance Hub</Text>
        <Text style={styles.heroSubtitle}>
          Seamlessly connect teachers and students
        </Text>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.authWrapper}>
            <View style={styles.authCard}>
              <Text style={styles.title}>Sign in</Text>
              <Text style={styles.subtitle}>
                Access attendance insights anywhere
              </Text>

              <Text style={styles.inputLabel}>Email address</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. teacher@mail.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <Text style={styles.inputLabel}>Password</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />

              <TouchableOpacity
                style={[styles.button, loading && styles.buttonDisabled]}
                onPress={handleLogin}
                disabled={loading}
              >
                <Text style={styles.buttonText}>
                  {loading ? 'Signing in...' : 'Continue'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

