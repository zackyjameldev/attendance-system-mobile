import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../styles';

export default function FieldSubjectsScreen({ route, navigation }) {
  const { field } = route.params;
  const [subjects, setSubjects] = useState(field.subjects || []);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
      // Simulate refresh by updating the subjects from route params
      // In a real app, you would fetch fresh data from your API here
      setTimeout(() => {
        setSubjects(route.params.field.subjects || []);
        setRefreshing(false);
      }, 1000);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>{field.name}</Text>
          <Text style={styles.headerSubtitle}>
            {field.subjects.length} subject
            {field.subjects.length === 1 ? '' : 's'} • {field.year || 'Field'}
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
        {subjects.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No subjects in this field</Text>
          </View>
        ) : (
          subjects.map((subject) => (
            <TouchableOpacity
              key={subject.id}
              style={styles.fieldCard}
              onPress={() =>
                navigation.navigate('SubjectAttendances', { subject, field })
              }
            >
              <Text style={styles.fieldName}>{subject.name}</Text>
              <Text style={styles.fieldSubtext}>
                Year {subject.year}, Term {subject.term}
              </Text>
              <View style={styles.cardMetaRow}>
                <Text style={styles.cardMeta}>
                  {subject.attendances?.length || 0} attendance windows
                </Text>
                <Text style={[styles.cardMeta, styles.cardMetaAccent]}>
                  {subject.teacher?.name || field.teacher?.name || 'Teacher'}
                </Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

