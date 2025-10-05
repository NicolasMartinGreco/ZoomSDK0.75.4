import React, {useState} from 'react';
import {Button, Text, View} from 'react-native';

const YourApp = () => {
  const [count, setCount] = useState(0);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <Text>Count: {count}</Text>
      <Button title="Sumar 1" onPress={() => setCount(count + 1)} />
      <Button title="Restar 1" onPress={() => setCount(count - 1)} />
      <Button title="Resetear" onPress={() => setCount(0)} />
    </View>
  );
};

export default YourApp;