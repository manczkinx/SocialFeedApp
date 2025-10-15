import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';

const UserItem = ({ user, onPress }) => (
  <TouchableOpacity onPress={onPress} style={{ marginVertical: 8, borderBottomWidth: 1, paddingBottom: 8 }}>
    <Text style={{ fontWeight: 'bold' }}>{user.name}</Text>
    <Text>{user.email}</Text>
  </TouchableOpacity>
);

export default UserItem;
