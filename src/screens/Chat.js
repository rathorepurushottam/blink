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
import {
  backAppIcons,
  backIcons,
  callingIcon,
  sendIcon,
  videoCallIcon,
} from "../helper/images";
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
    console.log("🔌 Chat - Messages state updated:", messages.length, "messages");
    console.log("🔌 Chat - Latest message:", messages[messages.length - 1]);
    // Wait slightly longer to ensure SectionList has re-grouped and laid out
    const t = setTimeout(() => InteractionManager.runAfterInteractions(scrollToBottom), 150);
    return () => clearTimeout(t);
  }, [messages]);

  useEffect(() => {
    console.log("🔌 Chat - Socket status:", socket ? "✅ Present" : "❌ Missing", "Connected:", isConnected);
    
    if (!socket) {
      console.log("❌ Chat - No socket available, attempting reconnection");
      connect?.();
      return;
    }
  
    const handleMessage = (msg) => {
      console.log(msg, "receive_message");
      dispatch(addMessage(msg));
    };
  
    console.log("🔌 Chat - Setting up message listener");
    socket.on("receive_message", handleMessage);
  
    return () => {
      console.log("🔌 Chat - Cleaning up message listener");
      socket.off("receive_message", handleMessage);
    };
  }, [socket, isConnected]);

  const sendMessage = () => {
    if (!input.trim()) return;
    
    if (!socket) {
      console.log("❌ Chat - Cannot send message: socket not available. Attempting reconnect...");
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
    
    console.log("🔌 Chat - Sending message:", newMsg);
    console.log("🔌 Chat - Current messages before dispatch:", messages.length);
    dispatch(addMessage(newMsg));
    console.log("🔌 Chat - Message dispatched, checking state update...");
    socket.emit("send_message", newMsg);

    setInput("");
  };

  const handlePublicProfile = (id) => {
    dispatch(getPublicProfile(id));
  };

  const groupMessagesByDate = (messages) => {
    console.log("🔌 Chat - groupMessagesByDate called with:", messages.length, "messages");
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
    console.log(isSelf, "isSelf");
    return (
      <View
        style={[
          styles.messageContainer,
          isSelf ? styles.sentContainer : styles.receivedContainer,
        ]}
      >
        <Text style={styles.messageText}>{item.message || item.content}</Text>
        <Text style={styles.timeText}>{moment(item?.createdAt).fromNow()}</Text>
      </View>
    );
  };

  return (
    <AppSafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => NavigationService.goBack()}
          >
            <FastImage
              source={backAppIcons}
              resizeMode="contain"
              style={styles.backIcon}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setShowImageModal(!showImageModal)}>
            <FastImage
              source={{ uri: item?.recipient?.profile_photo }}
              style={styles.avatar}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handlePublicProfile(item?.recipient?._id)}
          >
            <Text style={styles.name}>
              {item?.recipient?.first_name} {item?.recipient?.last_name}
            </Text>
            <Text style={styles.status}>● Online</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View
        style={{
          flex: 1,
          backgroundColor: "#FFFFFF",
          margin: 20,
          borderRadius: 15,
        }}
      >
        {/* Messages */}
        {messages?.length > 0 ? (
          <SectionList
            ref={sectionListRef}
            sections={groupMessagesByDate(messages)}
            keyExtractor={(msg) => msg._id?.toString()}
            renderItem={renderMessage}
            renderSectionHeader={({ section: { title } }) => (
              <View style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12}}>
              <View style={{borderWidth: 0.5, borderColor: "#E8E6EA", width: '35%'}}>
                </View>
                <Text style={styles.dateHeaderText}>{title}</Text>
                <View style={{borderWidth: 0.5, borderColor: "#E8E6EA", width: '35%'}}>
                </View>
                </View>
             
            )}
            contentContainerStyle={styles.messagesList}
            windowSize={10}
            initialNumToRender={20}
            onContentSizeChange={() => InteractionManager.runAfterInteractions(scrollToBottom)}
            onScrollToIndexFailed={({ index, highestMeasuredFrameIndex }) => {
              // Retry after allowing more items to render/measure
              setTimeout(() => {
                scrollToBottom();
              }, 120);
            }}
            removeClippedSubviews={false}
            extraData={messages}
          />
        ) : (
          <View
            style={{ justifyContent: "center", alignItems: "center", flex: 1 }}
          >
            <AppText type={FORTEEN}>No messages</AppText>
          </View>
        )}

        {/* {messages?.length > 0 ? (
          <FlatList
            data={messages}
            keyExtractor={(msg) => msg._id?.toString()}
            renderItem={renderMessage}
            contentContainerStyle={styles.messagesList}
            removeClippedSubviews={false}
            extraData={messages}
          />
        ) : (
          <View
            style={{ justifyContent: "center", alignItems: "center", flex: 1 }}
          >
            <AppText type={FORTEEN}>No messages</AppText>
          </View>
        )} */}

        {/* Input */}
      </View>
      <View style={styles.inputRow}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Enter your message"
          placeholderTextColor="#686868"
          style={styles.input}
        />
        <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
          <FastImage
            source={sendIcon}
            resizeMode="contain"
            style={{ width: 44, height: 44 }}
          />
        </TouchableOpacity>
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
  container: { flex: 1},
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    justifyContent: "flex-start",
  },
  backBtn: {
    width: 30,
    height: 30,
    // backgroundColor: colors.white,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    // margin: 20,
  },
  backIcon: {
    width: 20,
    height: 20,
  },
  avatar: { width: 40, height: 40, borderRadius: 20, marginHorizontal: 10 },
  name: { fontSize: 16, fontWeight: "600", color: "#151515" },
  status: { fontSize: 12, color: "green" },
  messagesList: { padding: 10 },
  messageContainer: {
    maxWidth: "80%",
    padding: 10,
    borderRadius: 12,
    marginVertical: 4,
  },
  sentContainer: {
    backgroundColor: "#FFDDF9",
    alignSelf: "flex-end",
  },
  receivedContainer: {
    backgroundColor: "#FAEAF7",
    alignSelf: "flex-start",
  },
  messageText: { fontSize: 14, color: "#000" },
  timeText: { fontSize: 10, color: "#000", marginTop: 4, textAlign: "right" },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    justifyContent: "space-around",
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 14,
    marginRight: 8,
    width: "80%",
    color: '#000'
  },
  sendButton: {
    width: 44,
    height: 44,
  },
  dateHeader: {
    alignItems: "center",
    marginVertical: 10,
  },
  dateHeaderText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#555",
    // backgroundColor: "#eaeaea",
    paddingHorizontal: 12,
    paddingVertical: 4,
    // borderRadius: 12,
  },
});
