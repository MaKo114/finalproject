import { View, Text } from 'react-native'
import React from 'react'

type PersonProps = {
  name: string;
  age: number;
}

const Person = ({ name, age }: PersonProps) => {
  return (
    <View style={{margin: 20, padding: 20, borderColor: "red", borderWidth: 2, backgroundColor: "#e9bcbc"}}>
      <Text>name: {name} age: {age}</Text>
    </View>
  )
}

export default Person