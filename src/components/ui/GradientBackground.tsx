import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View } from "react-native";
import Constants from "expo-constants";
import { useHeaderHeight } from "@react-navigation/elements";

export default function GradientBackground({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerHeight = {
    paddingTop: Math.max(useHeaderHeight(), Constants.statusBarHeight + 16),
  };

  return (
    <View className="flex-1 p-4 gap-8" style={headerHeight}>
      <LinearGradient
        colors={["#0B1352", "#5F549C", "#0B1352"]}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </View>
  );
}
