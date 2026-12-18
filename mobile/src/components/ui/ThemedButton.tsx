import {
  Pressable,
  PressableProps,
  StyleProp,
  StyleSheet,
  Text,
  ViewStyle,
} from "react-native";

type PrimaryButtonProps = PressableProps & {
  label: string;
  style?: StyleProp<ViewStyle>;
};

const ThemedButton = ({ label, style, ...props }: PrimaryButtonProps) => {
  return (
    <Pressable
      {...props}
      style={style}
      className="bg-red-500 p-2 rounded-md active:opacity-75"
    >
      <Text className="text-center text-white">{label}</Text>
    </Pressable>
  );
};

export default ThemedButton;

const styles = StyleSheet.create({});
