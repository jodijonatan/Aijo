import { Ionicons } from "@expo/vector-icons";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import ChatBubble from "../../components/ChatBubble";
import { sendMessageToAI } from "../../services/ai";

export default function Home() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  // Fungsi scroll ke bawah
  const scrollToBottom = () => {
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleSend = async () => {
    const cleanMsg = message.trim();
    if (!cleanMsg || loading) return;

    const userMsg = { id: Date.now().toString(), text: cleanMsg, isUser: true };
    setChat((prev) => [...prev, userMsg]);
    setMessage("");
    setLoading(true);
    scrollToBottom();

    try {
      const aiReply = await sendMessageToAI(cleanMsg);
      const aiMsg = {
        id: Date.now().toString() + "-ai",
        text: aiReply,
        isUser: false,
      };
      setChat((prev) => [...prev, aiMsg]);
    } catch (e) {
      setChat((prev) => [
        ...prev,
        { id: "err", text: "Terjadi kesalahan...", isUser: false },
      ]);
    } finally {
      setLoading(false);
      scrollToBottom();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      {/* Header dengan padding yang aman dari jam */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>AIJO</Text>
        <View style={styles.statusDot} />
      </View>

      <KeyboardAvoidingView
        style={styles.flex1}
        // Jika masih tertutup, ganti behavior ke "height" untuk iOS atau null untuk Android
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        // OFFSET adalah kunci: 80-100 biasanya pas untuk template Tab Bar Expo
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <FlatList
          ref={flatListRef}
          data={chat}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ChatBubble text={item.text} isUser={item.isUser} />
          )}
          contentContainerStyle={styles.chatList}
          onContentSizeChange={scrollToBottom}
        />

        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color="#007AFF" />
          </View>
        )}

        {/* Container Input */}
        <View style={styles.inputWrapper}>
          <View style={styles.inputInner}>
            <TextInput
              value={message}
              onChangeText={setMessage}
              placeholder="Tulis pesan..."
              style={styles.input}
              multiline
              editable={!loading}
            />
            <TouchableOpacity
              onPress={handleSend}
              disabled={!message.trim() || loading}
              style={[
                styles.sendButton,
                !message.trim() && styles.disabledButton,
              ]}
            >
              <Ionicons name="arrow-up" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
    // Menghindari jam di Android
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  flex1: {
    flex: 1,
  },
  header: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F2F2F7",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    letterSpacing: -0.5,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#4CD964",
    marginLeft: 8,
    marginTop: 4,
  },
  chatList: {
    padding: 16,
    paddingBottom: 20,
  },
  loadingContainer: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  inputWrapper: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#F2F2F7",
    // Menambahkan padding bawah khusus iOS agar tidak terlalu mepet home bar
    paddingBottom: Platform.OS === "ios" ? 20 : 10,
  },
  inputInner: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "#F2F2F7",
    borderRadius: 24,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingHorizontal: 10,
    paddingTop: 8,
    paddingBottom: 8,
    maxHeight: 100,
    color: "#000",
  },
  sendButton: {
    backgroundColor: "#007AFF",
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  disabledButton: {
    backgroundColor: "#D1D1D6",
  },
});
