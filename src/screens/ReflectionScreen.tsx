import React from "react";
import { View, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme/colors";
import Animated, { FadeIn } from "react-native-reanimated";
import { RootStackParamList } from "../navigation";
import { useReflectionsToday } from "../hooks/useReflectionsToday";

export default function ReflectionScreen() {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleContinue = async () => {
    await add("continue");
    nav.navigate("Home");
  };

  const handleNotNow = async () => {
    await add("notNow");
    nav.navigate("Home");
  };

  const { add } = useReflectionsToday();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.bg,
        padding: 24,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Animated.View entering={FadeIn.duration(300)} style={{ alignItems: "center" }}>
        <Text style={{ fontSize: 28, fontWeight: "800", color: colors.text, marginBottom: 12 }}>
          Take a second look
        </Text>

        <Text
          style={{
            color: colors.subtext,
            marginBottom: 32,
            textAlign: "center",
            maxWidth: 260,
            lineHeight: 22,
          }}
        >
          Are you still making this choice mindfully?
        </Text>

        <View style={{ width: "100%", gap: 12 }}>
          <PrimaryButton title="Yes, continue" onPress={handleContinue} />
          <PrimaryButton
            title="Not right now"
            onPress={handleNotNow}
            disabled={false}
          />
        </View>
      </Animated.View>
    </View>
  );
}
