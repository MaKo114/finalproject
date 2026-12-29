import { Pressable, Text } from "react-native";

type ButtonCustomType = {
  name: string;
  bg: string;
  color: string;
  onPress?: () => void;
};

const ButtonCustom = ({ name, bg, color, onPress }: ButtonCustomType) => {
  return (
    <Pressable
      className={`${bg} p-4 justify-center items-center rounded-lg mt-4`}
      onPress={onPress}
    >
      <Text className={`${color} font-bold`}>{name}</Text>
    </Pressable>
  );
};

export default ButtonCustom;
