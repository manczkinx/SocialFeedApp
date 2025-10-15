import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';

const UserDetailsScreen = ({ route }) => {
  const { userId } = route.params;
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, []);

  if (!user) return <Text>Ładowanie...</Text>;

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20 }}>{user.name}</Text>
      <Text>Email: {user.email}</Text>
      <Text>Telefon: {user.phone}</Text>
      <Text>Firma: {user.company.name}</Text>
    </View>
  );
};

export default UserDetailsScreen;
