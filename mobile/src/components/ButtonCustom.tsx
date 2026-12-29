import { ActivityIndicator, Pressable, Text } from "react-native";

type ButtonCustomType = {
  name: string;
  bg: string;
  color: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
};

const ButtonCustom = ({
  name,
  bg,
  color,
  onPress,
  disabled = false,
  loading = false,
  className = "",
}: ButtonCustomType) => {
  const isDisabled = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      className={`${bg} p-4 justify-center items-center rounded-lg mt-4 active:opacity-80 ${
        isDisabled ? "opacity-50" : ""
      } ${className}`}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text className={`${color} font-bold`}>{name}</Text>
      )}
    </Pressable>
  );
};

export default ButtonCustom;
