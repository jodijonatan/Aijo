import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Button,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  View,
} from "react-native";
import ChatBubble from "../../components/ChatBubble";
import { sendMessageToAI } from "../../services/ai";

type ChatItem = {
  id: string;
  text: string;
  isUser: boolean;
};

export default function Home() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<ChatItem[]>([]);
  const [loading, setLoading] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const handleSend = async () => {
    const cleanMsg = message.trim();
    if (!cleanMsg || loading) return;

    const userMsg: ChatItem = {
      id: Date.now().toString(),
      text: cleanMsg,
      isUser: true,
    };

    setChat((prev) => [...prev, userMsg]);
    setMessage("");
    setLoading(true);

    try {
      const aiReply = await sendMessageToAI(String(cleanMsg));

      const aiMsg: ChatItem = {
        id: Date.now().toString() + "-ai",
        text: aiReply,
        isUser: false,
      };

      setChat((prev) => [...prev, aiMsg]);
    } catch (e) {
      const errorMsg: ChatItem = {
        id: Date.now().toString() + "-err",
        text: "AI Error. Cek koneksi / API.",
        isUser: false,
      };
      setChat((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, padding: 12 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <FlatList
        ref={flatListRef}
        data={chat}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ChatBubble text={item.text} isUser={item.isUser} />
        )}
        contentContainerStyle={{ paddingBottom: 10 }}
      />

      {loading && (
        <View style={{ marginVertical: 6 }}>
          <ActivityIndicator />
        </View>
      )}

      <TextInput
        value={message}
        onChangeText={setMessage}
        placeholder="Tanya apa saja..."
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 10,
          padding: 12,
          marginVertical: 8,
        }}
        editable={!loading}
      />

      <Button title={loading ? "Mengirim..." : "Kirim"} onPress={handleSend} />
    </KeyboardAvoidingView>
  );
}
