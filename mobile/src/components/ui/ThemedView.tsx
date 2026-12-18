import { View, Text, ViewProps, StyleProp, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ViewProp = ViewProps & {
  safe: boolean;
  className: string;
  style?: StyleProp<ViewStyle>;
};

const ThemedView = ({ safe = false, className = "", style, ...props }: ViewProp) => {
  const insets = useSafeAreaInsets();

  if (!safe) return <View {...props} className={`flex-1 ${className}`} style={style} />;

  return (
    <View
      {...props}
      className={`flex-1 ${className}`}
      style={{
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        marginLeft: 16,
        marginRight: 16
      }}
    />
  );
};

export default ThemedView;
