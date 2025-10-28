import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme/colors";
import { usePausesToday } from "../hooks/usePausesToday";
import Animated, { FadeIn } from "react-native-reanimated";
import { RootStackParamList } from "../navigation";

const DURATION = 30;

export default function PauseScreen() {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { addPause } = usePausesToday();
  const [remaining, setRemaining] = useState(DURATION);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setRemaining(DURATION);
    setDone(false);

    const id = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(id);
          setDone(true);
          return 0;
        }
        return r - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, []);

  const finish = async () => {
    await addPause();
    // nav.replace("Home");
    nav.replace("Reflection");
  };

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
          Take a breath
        </Text>

        <Text style={{ fontSize: 64, fontWeight: "800", color: colors.text, marginBottom: 24 }}>
          {remaining}
        </Text>

        <Text style={{ color: colors.subtext, marginBottom: 24 }}>
          When the timer ends, you can continue.
        </Text>

        <PrimaryButton title={done ? "Done" : "Please wait…"} onPress={finish} disabled={!done} />
      </Animated.View>
    </View>
  );
}
