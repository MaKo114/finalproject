import { useState } from 'react'
import { View, Text, Button } from 'react-native'

const Navbar = () => {
    const [name, setName] = useState("TOTO")


    const click = () => {
        setName("Manasak")
    }
  
  
    return (
    <View>
      <Text>Hello World</Text>
      <Text>Developer: {name}</Text>
      <Button title='click' onPress={click}></Button>
    </View>
  )
}

export default Navbar