import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';

const PostDetailsScreen = ({ route }) => {
  const { postId } = route.params;
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      .then(res => res.json())
      .then(data => setPost(data));

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
      .then(res => res.json())
      .then(data => setComments(data));
  }, []);

  if (!post) return <Text>Ładowanie...</Text>;

  return (
    <ScrollView style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>{post.title}</Text>
      <Text>{post.body}</Text>
      <Text style={{ marginTop: 16, fontWeight: 'bold' }}>Komentarze:</Text>
      {comments.map((comment) => (
        <View key={comment.id} style={{ marginBottom: 12 }}>
          <Text style={{ fontWeight: 'bold' }}>{comment.name}</Text>
          <Text>{comment.body}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

export default PostDetailsScreen;
