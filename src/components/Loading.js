import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { styles } from '../styles';
import { COLORS } from '../constants/theme';

export default function Loading({ message = 'Loading...' }) {
  return (
    <View
      style={[
        styles.container,
        { justifyContent: 'center', alignItems: 'center' },
      ]}
    >
      <ActivityIndicator size="large" color={COLORS.primary} />
      <Text style={{ marginTop: 10, color: COLORS.muted }}>{message}</Text>
    </View>
  );
}

