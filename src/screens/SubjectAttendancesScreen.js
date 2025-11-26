import React, { useState, useCallback } from 'react';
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

export default function SubjectAttendancesScreen({ route, navigation }) {
  const { subject, field } = route.params;
  const [attendances, setAttendances] = useState(subject.attendances || []);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
      // Simulate refresh by updating the attendances from route params
      // In a real app, you would fetch fresh data from your API here
      setTimeout(() => {
        setAttendances(route.params.subject.attendances || []);
        setRefreshing(false);
      }, 1000);
    }
  }, [route.params.subject.attendances]);

  const handleAttendancePress = (attendance) => {
    if (attendance.isActiveToday) {
      navigation.navigate('MarkAttendance', { attendance, subject, field });
    } else {
      Alert.alert(
        'Info',
        'This attendance is not active today or outside time range'
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>{subject.name}</Text>
          <Text style={styles.headerSubtitle}>
            {field.name} • Year {subject.year}, Term {subject.term}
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
        {attendances.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No attendances for this subject</Text>
          </View>
        ) : (
          attendances.map((attendance) => (
            <TouchableOpacity
              key={attendance.id}
              style={[
                styles.fieldCard,
                attendance.isActiveToday && styles.activeCard,
              ]}
              onPress={() => handleAttendancePress(attendance)}
            >
              <Text style={styles.fieldName}>
                {attendance.numberOfDays} Day
                {attendance.numberOfDays === 1 ? '' : 's'}
              </Text>
              <Text style={styles.fieldSubtext}>
                {attendance.timeStart} - {attendance.timeEnd}
              </Text>
              <View style={styles.cardMetaRow}>
                <Text style={styles.cardMeta}>
                  Window #{attendance.sessionNumber || 1}
                </Text>
                <Text style={styles.cardMeta}>
                  {attendance.date || 'Scheduled'}
                </Text>
              </View>
              {attendance.isActiveToday && (
                <Text style={styles.activeBadge}>Active Now</Text>
              )}
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

