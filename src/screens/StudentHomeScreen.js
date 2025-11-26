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
import { studentAPI } from '../utils/api';
import { storage } from '../utils/storage';
import Loading from '../components/Loading';

export default function StudentHomeScreen({ navigation }) {
  const [attendanceData, setAttendanceData] = useState(null);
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

      const token = await storage.getToken();
      if (!token) {
        navigation.replace('Login');
        return;
      }

      const data = await studentAPI.getAttendance();
      setAttendanceData(data);
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to fetch attendance');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleLogout = async () => {
    await storage.clearAll();
    navigation.replace('Login');
  };

  if (loading) {
    return <Loading />;
  }

  if (!attendanceData) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No data available</Text>
        </View>
      </SafeAreaView>
    );
  }

  const totalSubjects = attendanceData.subjects.length;
  const summary = attendanceData.subjects.reduce(
    (acc, subject) => {
      subject.attendances.forEach((attendance) => {
        acc.present += attendance.presentDays;
        acc.total += attendance.numberOfDays;
      });
      return acc;
    },
    { present: 0, total: 0 }
  );

  const attendanceRate =
    summary.total === 0 ? 0 : (summary.present / summary.total) * 100;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>My Attendance</Text>
          <Text style={styles.headerSubtitle}>
            {attendanceRate.toFixed(1)}% overall rate
          </Text>
        </View>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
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
        <View style={styles.fieldInfo}>
          <Text style={styles.fieldSubtext}>Enrolled field</Text>
          <Text style={styles.fieldName}>{attendanceData.field.name}</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Subjects</Text>
            <Text style={styles.statValue}>{totalSubjects}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Total Sessions</Text>
            <Text style={styles.statValue}>{summary.total}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Present Days</Text>
            <Text style={styles.statValue}>{summary.present}</Text>
          </View>
        </View>

        {attendanceData.subjects.map((subject) => (
          <View key={subject.id} style={styles.subjectCard}>
            <Text style={styles.subjectName}>{subject.name}</Text>
            <Text style={styles.subjectInfo}>
              Year {subject.year}, Term {subject.term}
            </Text>
            <View style={styles.cardMetaRow}>
              <Text style={styles.cardMeta}>
                Teacher: {subject.teacher.name}
              </Text>
              <Text style={[styles.cardMeta, styles.cardMetaAccent]}>
                {subject.attendances.length} schedule
                {subject.attendances.length === 1 ? '' : 's'}
              </Text>
            </View>

            {subject.attendances.map((attendance) => (
              <View key={attendance.id} style={styles.attendanceCard}>
                <Text style={styles.attendanceTitle}>
                  {attendance.presentDays} / {attendance.numberOfDays} days
                </Text>
                <Text style={styles.attendanceRate}>
                  {attendance.attendanceRate.toFixed(1)}% success rate
                </Text>
                <Text style={styles.attendanceDetails}>
                  Present: {attendance.presentDays} • Absent:{' '}
                  {attendance.absentDays}
                </Text>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

