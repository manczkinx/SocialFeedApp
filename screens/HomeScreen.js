import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button } from 'react-native';
import PostItem from '../components/PostItem';

const HomeScreen = ({ navigation }) => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Button title="Użytkownicy" onPress={() => navigation.navigate('Users')} />
      <Button title="O aplikacji" onPress={() => navigation.navigate('About')} />
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <PostItem post={item} onPress={() => navigation.navigate('PostDetails', { postId: item.id })} />
        )}
      />
    </View>
  );
};

export default HomeScreen;
