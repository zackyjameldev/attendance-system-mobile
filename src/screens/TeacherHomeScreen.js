import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../styles';
import { teacherAPI } from '../utils/api';
import { storage } from '../utils/storage';
import Loading from '../components/Loading';

export default function TeacherHomeScreen({ navigation }) {
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const userData = await storage.getUserData();
      if (!userData) {
        navigation.replace('Login');
        return;
      }
      setUser(userData);

      const data = await teacherAPI.getAttendances();
      setFields(data.fields || []);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await storage.clearAll();
    navigation.replace('Login');
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>
            Welcome back{user?.name ? `, ${user.name}` : ''}
          </Text>
          <Text style={styles.headerSubtitle}>Review your assigned fields</Text>
        </View>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Active fields</Text>
          <Text style={styles.sectionDescription}>
            Tap a field to drill down into subjects and sessions.
          </Text>
        </View>

        {fields.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No fields assigned yet.</Text>
          </View>
        ) : (
          fields.map((field) => (
            <TouchableOpacity
              key={field.id}
              style={styles.fieldCard}
              onPress={() => navigation.navigate('FieldSubjects', { field })}
            >
              <Text style={styles.fieldName}>{field.name}</Text>
              <View style={styles.cardMetaRow}>
                <Text style={styles.cardMeta}>
                  {field.subjects.length} subject
                  {field.subjects.length === 1 ? '' : 's'}
                </Text>
                <Text style={[styles.cardMeta, styles.cardMetaAccent]}>
                  {field.isActive ? 'In season' : 'Upcoming'}
                </Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

