import React from "react";
import { View, StyleSheet, StyleProp, ViewStyle } from "react-native";
import { BlurView } from "expo-blur";
import Bubble from "./Bubble";
import BigBubble from "./BigBubble";
import {useTheme} from "react-native-paper";
import {CustomTheme} from "../../constants/Colors";

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

export default function MeshBackground({ children, style }: Props) {
    const theme = useTheme<CustomTheme>();
  return (
    <View style={[styles.root, style]}>
      {/* Base */}
      <View style={[styles.base, {backgroundColor: theme.colors.background }]} />

      {/* Mesh blobs (teal + near-white) */}
        <BigBubble style={[styles.blob, styles.blobA, { backgroundColor: theme.colors.foreground }]} />
        <BigBubble style={[styles.blob, styles.blobB, { backgroundColor: theme.colors.backgroundSecondary }]} />
        <BigBubble style={[styles.blob, styles.blobC, { backgroundColor: theme.colors.backgroundMuted }]} />

      {/* Soft haze to blend mesh */}
      <BlurView intensity={18} tint="light" style={StyleSheet.absoluteFillObject} />

      {/* Floating bubbles */}
      <Bubble size={160} color= {theme.colors.foreground} opacity={0.10} style={{ top: 90, left: -40 }} />
      <Bubble size={120} color={theme.colors.foreground} opacity={0.10} style={{ bottom: 140, right: -30 }} />
      <Bubble size={90}  color={theme.colors.foreground} opacity={0.10} style={{ top: 200, right: 30 }} />
      <Bubble size={70}  color={theme.colors.foreground} opacity={0.10} style={{ bottom: 300, left: 35 }} />

      {/* Content */}
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { flex: 1 },

  base: {
    ...StyleSheet.absoluteFillObject,
  },

  blob: {
    position: "absolute",
    borderRadius: 999,
    opacity: 0.28,
  },

  // Near-white glow blob (top-left)
  blobA: {
    width: 520,
    height: 520,
    top: -260,
    left: -240,
    opacity: 0.22,
  },

  // Teal deeper blob (bottom-right)
  blobB: {
    width: 640,
    height: 640,
    bottom: -340,
    right: -320,
    opacity: 0.28,
  },

  // Soft muted teal blob (mid)
  blobC: {
    width: 520,
    height: 520,
    top: 220,
    left: 120,
    opacity: 0.22,
  },
});
