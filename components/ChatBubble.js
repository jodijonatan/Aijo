import { StyleSheet, Text, View } from "react-native";

export default function ChatBubble({ text, isUser }) {
  return (
    <View style={[styles.bubble, isUser ? styles.user : styles.ai]}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    padding: 12,
    marginVertical: 6,
    borderRadius: 12,
    maxWidth: "80%",
  },
  user: {
    alignSelf: "flex-end",
    backgroundColor: "#DCF8C6",
  },
  ai: {
    alignSelf: "flex-start",
    backgroundColor: "#EEE",
  },
  text: {
    fontSize: 16,
  },
});
