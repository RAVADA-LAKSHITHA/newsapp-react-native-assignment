import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useSelector } from 'react-redux';
import { fetchPosts } from '../store/slices/postsSlice';
import { RootState } from '../store';
import { useAppDispatch } from '../hooks/useAppDispatch';

export default function HomeScreen({ navigation }: any) {
  const dispatch = useAppDispatch();
  const { data, loading, page } = useSelector(
    (state: RootState) => state.posts
  );
  const [search, setSearch] = useState('');

  useEffect(() => {
    dispatch(fetchPosts(page));
  }, []);

  const filtered = data.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View>
      <TextInput
        placeholder="Search..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filtered}
        keyExtractor={item => item.id.toString()}
        onEndReached={() => dispatch(fetchPosts(page))}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate('Detail', { item })}
          >
            <Text>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}