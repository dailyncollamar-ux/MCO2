import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";

// Shows a loading message, or an error with a retry button
export default function Feedback({ isLoading, error, onRetry }) {
  if (isLoading) {
    return (
      <View style={styles.box}>
        <Text style={styles.text}>Loading films...</Text>
      </View>
    );
  }
  if (error) {
    return (
      <View style={styles.box}>
        <Text style={styles.text}>{error}</Text>
        <Pressable onPress={onRetry}>
          <Text style={styles.retry}>TRY AGAIN</Text>
        </Pressable>
      </View>
    );
  }
  return null;
}

const styles = StyleSheet.create({
  box: { paddingVertical: 24 },
  text: { color: colors.textSoft, fontSize: 13 },
  retry: { color: colors.accent, fontSize: 10, fontWeight: "800", marginTop: 12 },
});