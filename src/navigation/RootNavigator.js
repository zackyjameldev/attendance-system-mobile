import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Loading from '../components/Loading';
import LoginScreen from '../screens/LoginScreen';
import TeacherHomeScreen from '../screens/TeacherHomeScreen';
import FieldSubjectsScreen from '../screens/FieldSubjectsScreen';
import SubjectAttendancesScreen from '../screens/SubjectAttendancesScreen';
import MarkAttendanceScreen from '../screens/MarkAttendanceScreen';
import StudentHomeScreen from '../screens/StudentHomeScreen';
import { useAuthBootstrap } from '../hooks/useAuthBootstrap';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { isReady, initialRoute } = useAuthBootstrap();

  if (!isReady) {
    return <Loading />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={initialRoute}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="TeacherHome" component={TeacherHomeScreen} />
        <Stack.Screen name="FieldSubjects" component={FieldSubjectsScreen} />
        <Stack.Screen
          name="SubjectAttendances"
          component={SubjectAttendancesScreen}
        />
        <Stack.Screen name="MarkAttendance" component={MarkAttendanceScreen} />
        <Stack.Screen name="StudentHome" component={StudentHomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

