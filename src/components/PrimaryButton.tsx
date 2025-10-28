import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { colors } from "../theme/colors";

export default function PrimaryButton({
  title,
  onPress,
  disabled,
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={{
        paddingVertical: 14,
        borderRadius: 14,
        backgroundColor: disabled ? "#A5B4FC" : colors.primary,
      }}
    >
      <Text style={{ textAlign: "center", color: "white", fontWeight: "700" }}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}
