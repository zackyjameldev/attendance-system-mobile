import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../styles';
import { teacherAPI } from '../utils/api';
import { storage } from '../utils/storage';
import Loading from '../components/Loading';

export default function MarkAttendanceScreen({ route, navigation }) {
  const { attendance, subject, field } = route.params;
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async (isRefresh = false) => {
    try {
      if (!isRefresh) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }
      
      const userData = await storage.getUserData();
      if (!userData) {
        navigation.replace('Login');
        return;
      }

      const data = await teacherAPI.getAttendanceDetails(attendance.id);
      setStudents(data.students || []);
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to load data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const toggleAttendance = async (studentId, isPresent) => {
    try {
      await teacherAPI.markAttendance(
        attendance.id,
        studentId,
        !isPresent
      );

      // Update local state
      setStudents(
        students.map((s) =>
          s.id === studentId ? { ...s, isPresent: !isPresent } : s
        )
      );
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to mark attendance');
    }
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Mark Attendance</Text>
          <Text style={styles.headerSubtitle}>
            {subject.name} • {attendance.timeStart} - {attendance.timeEnd}
          </Text>
        </View>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>Back</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadData(true)}
            colors={['#0000ff']}
            tintColor="#0000ff"
          />
        }>
        {students.map((student) => (
          <View key={student.id} style={styles.studentCard}>
            <View style={styles.studentHeader}>
              <View>
                <Text style={styles.studentName}>{student.name}</Text>
                <Text style={styles.studentEmail}>{student.email}</Text>
              </View>
              <View style={styles.pill}>
                <Text style={styles.pillText}>
                  ID {student.studentCode || student.id}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={[
                styles.checkbox,
                student.isPresent && styles.checkboxChecked,
              ]}
              onPress={() => toggleAttendance(student.id, student.isPresent)}
            >
              <Text
                style={[
                  styles.checkboxText,
                  student.isPresent && styles.checkboxTextChecked,
                ]}
              >
                {student.isPresent ? '✓ Present' : 'Mark present'}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

