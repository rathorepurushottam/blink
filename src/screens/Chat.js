import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  FlatList,
  SectionList,
  InteractionManager,
} from "react-native";
import { colors } from "../theme/color";
import NavigationService from "../navigation/NavigationService";
import { backAppIcons, sendIcon } from "../helper/images";
import FastImage from "react-native-fast-image";
import { useDispatch, useSelector } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { USER_TOKEN_KEY } from "../helper/Constants";
import { getMessages, getPublicProfile } from "../actions/profieActions";
import moment from "moment";
import { addMessage, setMessages } from "../slices/profileSlice";
import AppSafeAreaView from "../common/AppSafeAreaView";
import AppText, { FORTEEN } from "../common/AppText";
import ProfilePictureModal from "../common/ProfilePictureModal";
import { useSocket } from "../socketContext";

export default function Chat({ route }) {
  const dispatch = useDispatch();
  const messages = useSelector((state) => state.profile.messages || []);
  const userProfile = useSelector((state) => state.profile.userProfile);
  const [input, setInput] = useState("");
  const item = route?.params?.data;
  const [showImageModal, setShowImageModal] = useState(false);
  const { socket, isConnected, connect } = useSocket();
  const sectionListRef = useRef(null);

  const scrollToBottom = () => {
    try {
      // Try underlying scroll responder first (doesn't need indices)
      const responder = sectionListRef.current?.getScrollResponder?.();
      if (responder?.scrollToEnd) {
        responder.scrollToEnd({ animated: true });
        return;
      }

      const sections = groupMessagesByDate(messages);
      const lastSectionIndex = sections.length - 1;
      if (lastSectionIndex < 0) return;
      const lastItemIndex = (sections[lastSectionIndex]?.data?.length || 0) - 1;
      if (lastItemIndex < 0) return;
      const doScroll = () =>
        sectionListRef.current?.scrollToLocation({
          sectionIndex: lastSectionIndex,
          itemIndex: lastItemIndex,
          animated: true,
          viewPosition: 1,
        });
      InteractionManager.runAfterInteractions(() => {
        doScroll();
        setTimeout(doScroll, 80);
        setTimeout(doScroll, 180);
        // Last-resort: large offset to force bottom
        setTimeout(() => {
          sectionListRef.current?.scrollToOffset?.({ offset: 2000000, animated: true });
        }, 260);
      });
    } catch (e) {}
  };

  useEffect(() => {
    dispatch(getMessages(item?._id)); // Load initial messages
    // Ensure socket is connected on mount
    connect?.();
  }, []);

  // Debug messages state changes
  useEffect(() => {
    // Wait slightly longer to ensure SectionList has re-grouped and laid out
    const t = setTimeout(() => InteractionManager.runAfterInteractions(scrollToBottom), 150);
    return () => clearTimeout(t);
  }, [messages]);

  useEffect(() => {
    if (!socket) {
      connect?.();
      return;
    }

    const handleMessage = (msg) => {
      dispatch(addMessage(msg));
    };

    socket.on("receive_message", handleMessage);

    return () => {
      socket.off("receive_message", handleMessage);
    };
  }, [socket, isConnected]);

  const sendMessage = () => {
    if (!input.trim()) return;

    if (!socket) {
      connect?.();
      return;
    }

    const newMsg = {
      _id: `temp_${Date.now()}`, // Add temporary ID for local display
      message: input,
      recipient: item?.recipient?._id,
      type: "text",
      sender: userProfile?._id,
      timestamp: new Date().toISOString(),
      isLocal: true, // Mark as local message
    };

    dispatch(addMessage(newMsg));
    socket.emit("send_message", newMsg);

    setInput("");
  };

  const handlePublicProfile = (id) => {
    dispatch(getPublicProfile(id));
  };

  const groupMessagesByDate = (messages) => {
    const groups = new Map();

    messages.forEach((msg) => {
      const messageDate = msg.timestamp || msg.createdAt;
      const ts = messageDate ? new Date(messageDate).getTime() : 0;
      const dayKey = moment(messageDate).format("YYYY-MM-DD");
      if (!groups.has(dayKey)) {
        groups.set(dayKey, { items: [], minTs: Number.POSITIVE_INFINITY });
      }
      const bucket = groups.get(dayKey);
      bucket.items.push({ ts, msg });
      bucket.minTs = Math.min(bucket.minTs, ts);
    });

    // Sort days ascending by date
    const days = Array.from(groups.entries())
      .sort((a, b) => a[1].minTs - b[1].minTs)
      .map(([dayKey, bucket]) => {
        // Sort messages within the day ascending
        const sorted = bucket.items.sort((a, b) => a.ts - b.ts).map((x) => x.msg);
        // Human title
        let title;
        if (moment(dayKey).isSame(moment(), "day")) {
          title = "Today";
        } else if (moment(dayKey).isSame(moment().subtract(1, "day"), "day")) {
          title = "Yesterday";
        } else {
          title = moment(dayKey).format("DD MMM YYYY");
        }
        return { title, data: sorted };
      });

    return days;
  };

  const renderMessage = ({ item }) => {
    const isSelf = item.sender === userProfile?._id;
    return (
      <View
        style={[
          styles.messageContainer,
          isSelf ? styles.sentContainer : styles.receivedContainer,
        ]}
      >
        <Text
          style={[
            styles.messageText,
            isSelf ? styles.messageTextSent : styles.messageTextReceived,
          ]}
        >
          {item.message || item.content}
        </Text>
        <Text
          style={[
            styles.timeText,
            isSelf ? styles.timeTextSent : styles.timeTextReceived,
          ]}
        >
          {moment(item?.createdAt || item?.timestamp).format("hh:mm A")}
        </Text>
      </View>
    );
  };

  return (
    <AppSafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => NavigationService.goBack()}>
          <FastImage source={backAppIcons} resizeMode="contain" style={styles.backIcon} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerCenter} onPress={() => handlePublicProfile(item?.recipient?._id)}>
          <FastImage source={{ uri: item?.recipient?.profile_photo }} style={styles.avatar} resizeMode="cover" />
          <View style={styles.headerTextBlock}>
            <Text style={styles.name}>
              {item?.recipient?.first_name} {item?.recipient?.last_name}
            </Text>
            <View style={styles.statusRow}>
              <View style={styles.dotOnline} />
              <Text style={styles.status}>Online</Text>
            </View>
          </View>
        </TouchableOpacity>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.chatCard}>
        {/* Messages */}
        {messages?.length > 0 ? (
          <SectionList
            ref={sectionListRef}
            sections={groupMessagesByDate(messages)}
            keyExtractor={(msg) => msg._id?.toString()}
            renderItem={renderMessage}
            renderSectionHeader={({ section: { title } }) => (
              <View style={styles.dateHeaderWrapper}>
                <View style={styles.dateLine} />
                <Text style={styles.dateHeaderText}>{title}</Text>
                <View style={styles.dateLine} />
              </View>
            )}
            contentContainerStyle={styles.messagesList}
            windowSize={10}
            initialNumToRender={20}
            onContentSizeChange={() => InteractionManager.runAfterInteractions(scrollToBottom)}
            onScrollToIndexFailed={() => {
              setTimeout(() => {
                scrollToBottom();
              }, 120);
            }}
            removeClippedSubviews={false}
            extraData={messages}
          />
        ) : (
          <View style={styles.emptyState}>
            <AppText type={FORTEEN}>No messages</AppText>
          </View>
        )}
      </View>

      {/* Input */}
      <View style={styles.inputWrapper}>
        <View style={styles.inputRow}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Enter your message"
            placeholderTextColor="#8A8A8A"
            style={styles.input}
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <FastImage source={sendIcon} resizeMode="contain" style={styles.sendIcon} />
          </TouchableOpacity>
        </View>
      </View>
      <ProfilePictureModal
        visible={showImageModal}
        onClose={() => setShowImageModal(false)}
        imageUrl={item?.recipient?.profile_photo}
      />
    </AppSafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f8" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    justifyContent: "space-between",
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  backIcon: {
    width: 18,
    height: 18,
    tintColor: colors.black,
  },
  headerCenter: { flexDirection: "row", alignItems: "center", flex: 1, marginLeft: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22, marginRight: 12, backgroundColor: "#ddd" },
  headerTextBlock: { flex: 1 },
  name: { fontSize: 16, fontWeight: "700", color: "#0f172a" },
  statusRow: { flexDirection: "row", alignItems: "center", marginTop: 2, gap: 6 },
  dotOnline: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#34d399" },
  status: { fontSize: 12, color: "#6b7280" },
  chatCard: {
    flex: 1,
    backgroundColor: "#ffffff",
    marginHorizontal: 12,
    marginTop: 6,
    borderRadius: 16,
    paddingVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  messagesList: { paddingHorizontal: 12, paddingBottom: 12 },
  dateHeaderWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 8,
    marginVertical: 12,
  },
  dateLine: { flex: 1, height: 1, backgroundColor: "#E8E6EA" },
  dateHeaderText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#8c8c8c",
    marginHorizontal: 10,
  },
  messageContainer: {
    maxWidth: "82%",
    padding: 12,
    borderRadius: 16,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 3,
    elevation: 1,
  },
  sentContainer: {
    backgroundColor: "#471749",
    alignSelf: "flex-end",
  },
  receivedContainer: {
    backgroundColor: "#f3f3f5",
    alignSelf: "flex-start",
  },
  messageText: { fontSize: 14 },
  messageTextSent: { color: "#ffffff" },
  messageTextReceived: { color: "#0f172a" },
  timeText: { fontSize: 11, marginTop: 6, textAlign: "right" },
  timeTextSent: { color: "rgba(255,255,255,0.8)" },
  timeTextReceived: { color: "#6b7280" },
  inputWrapper: {
    paddingHorizontal: 10,
    paddingBottom: 16,
    paddingTop: 6,
    backgroundColor: "transparent",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },
  input: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#0f172a",
  },
  sendButton: {
    marginLeft: 10,
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  sendIcon: { width: 44, height: 44 },
  emptyState: { justifyContent: "center", alignItems: "center", flex: 1 },
});
