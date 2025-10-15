import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';

const PostItem = ({ post, onPress }) => (
  <TouchableOpacity onPress={onPress} style={{ marginVertical: 8, borderBottomWidth: 1, paddingBottom: 8 }}>
    <Text style={{ fontWeight: 'bold' }}>{post.title}</Text>
    <Text numberOfLines={2}>{post.body}</Text>
  </TouchableOpacity>
);

export default PostItem;
