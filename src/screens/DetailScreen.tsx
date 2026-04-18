import React from 'react';
import { View, Text, Button } from 'react-native';
import { useDispatch } from 'react-redux';
import { addSaved } from '../store/slices/savedSlice';

export default function DetailScreen({ route }: any) {
  const { item } = route.params;
  const dispatch = useDispatch();

  return (
    <View>
      <Text>{item.title}</Text>
      <Text>{item.body}</Text>

      <Button title="Save" onPress={() => dispatch(addSaved(item))} />
    </View>
  );
}