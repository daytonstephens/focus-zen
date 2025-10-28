import React from "react";
import { View, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { colors } from "../theme/colors";
import PrimaryButton from "../components/PrimaryButton";
import { usePausesToday } from "../hooks/usePausesToday";
import Animated, { FadeIn } from "react-native-reanimated";
import { RootStackParamList } from "../navigation";
import { useReflectionsToday } from "../hooks/useReflectionsToday";

export default function HomeScreen() {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { count } = usePausesToday();
  const { stats } = useReflectionsToday();

  return (
    <View
      style={{ flex: 1, backgroundColor: colors.bg, padding: 24, justifyContent: "center" }}
    >
      <Animated.View entering={FadeIn.duration(400)}>
        <Text style={{ fontSize: 32, fontWeight: "800", color: colors.text, marginBottom: 8 }}>
          FocusZen
        </Text>

        <Text style={{ color: colors.subtext, marginBottom: 24 }}>
          A tiny pause before you dive in.
        </Text>

        <View
          style={{
            padding: 20,
            borderRadius: 16,
            backgroundColor: "white",
            marginBottom: 16,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <Text style={{ color: colors.subtext, marginBottom: 6 }}>
            Today's mindful pauses
          </Text>
          <Text style={{ fontSize: 40, fontWeight: "800", color: colors.text }}>
            {count}
          </Text>
        </View>
        <View
          style={{
            padding: 20,
            borderRadius: 16,
            backgroundColor: "white",
            marginBottom: 16,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 8,
            elevation: 3,
          }}
        >
          <Text style={{ color: colors.subtext, marginBottom: 6 }}>
            Today's reflections
          </Text>
          <Text style={{ fontSize: 18, color: colors.text }}>
            Continued: {stats.continue}
          </Text>
          <Text style={{ fontSize: 18, color: colors.text }}>
            Not now: {stats.notNow}
          </Text>
        </View>


        <PrimaryButton title="Take a 5-second pause" onPress={() => nav.navigate("Pause")} />
      </Animated.View>
    </View>
  );
}
