import { Pressable, Text } from "react-native";

type ButtonCustomType = {
  name: string;
};

const ButtonCustom = ({ name }: ButtonCustomType) => {
  return (
    <Pressable className="bg-orange-600 p-4 justify-center items-center rounded-lg mt-4 mb-20">
      <Text className="text-white font-bold">{name}</Text>
    </Pressable>
  );
};

export default ButtonCustom;
