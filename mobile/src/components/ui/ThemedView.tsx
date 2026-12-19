import { View, ViewProps, StyleProp, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ViewProp = ViewProps & {
  safe?: boolean;
  safeBottom?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

const ThemedView = ({
  safe = false,
  safeBottom = false,
  className = "",
  style,
  ...props
}: ViewProp) => {
  const insets = useSafeAreaInsets();

  if (!safe) {
    return (
      <View
        {...props}
        className={`flex-1 ${className}`}
        style={[{ flex: 1 }, style]}
      />
    );
  }

  return (
    <View
      {...props}
      className={`flex-1 ${className}`}
      style={[
        {
          flex: 1,
          paddingTop: insets.top,
          paddingBottom: safeBottom ? insets.bottom : 0,
          paddingHorizontal: 16,
        },
        style,
      ]}
    />
  );
};

export default ThemedView;
