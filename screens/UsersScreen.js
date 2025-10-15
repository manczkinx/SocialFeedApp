import React, { useEffect, useState } from 'react';
import { View, FlatList } from 'react-native';
import UserItem from '../components/UserItem';

const UsersScreen = ({ navigation }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <UserItem user={item} onPress={() => navigation.navigate('UserDetails', { userId: item.id })} />
        )}
      />
    </View>
  );
};

export default UsersScreen;
