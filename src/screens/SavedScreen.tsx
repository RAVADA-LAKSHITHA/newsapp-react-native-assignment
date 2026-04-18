import React from 'react';
import { View, Text } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

export default function SavedScreen() {
  const saved = useSelector((state: RootState) => state.saved);

  return (
    <View>
      {saved.map(item => (
        <Text key={item.id}>{item.title}</Text>
      ))}
    </View>
  );
}