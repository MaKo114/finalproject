import { View, Text, ViewProps, ViewStyle, StyleProp } from "react-native";

type PrimaryTextProps = ViewProps & {
  text: string;
  style?: StyleProp<ViewStyle>;
};

const ThemedCard = ({ text, style, ...props }: PrimaryTextProps) => {
  return (
    <View {...props} style={style} className="justify-center items-center m-5">
      <Text className="text-[#ea580c] font-extrabold text-[26px]">{text}</Text>
    </View>
  );
};

export default ThemedCard;
