import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";
import { colors } from "../theme/color";
import FastImage from "react-native-fast-image";
import { backIcons, moreOptionIcon } from "../helper/images";
import { Input } from "../common/Input";
import { useDispatch, useSelector } from "react-redux";
import { getConversation } from "../actions/profieActions";
import AppText, { Poppins_REGULAR, SIXTEEN, TWENTY } from "../common/AppText";
import { useIsFocused } from "@react-navigation/native";
import moment from "moment";
import { CHAT_SCREEN } from "../navigation/routes";
import KeyBoardAware from "../common/KeyBoardAware";
import AppSafeAreaView from "../common/AppSafeAreaView";
import NavigationService from "../navigation/NavigationService";

export default function Messages({ navigation }) {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const conversations = useSelector((state) => state.profile.conversations);

  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(getConversation());
  }, [dispatch]);

  useEffect(() => {
    if (isFocused) {
      dispatch(getConversation());
    }
  }, [isFocused, dispatch]);

  const filteredConversations = conversations?.filter(
    (item) =>
      item?.recipient?.first_name
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      item?.recipient?.username
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  console.log(conversations, "conversations");

  const renderItem = useCallback(
    ({ item }) => (
      <TouchableOpacity
        style={styles.chatItem}
        onPress={() => navigation.navigate(CHAT_SCREEN, { data: item })}
      >
        <View>
          <FastImage
            source={{ uri: item?.recipient?.profile_photo }}
            style={styles.avatar}
            resizeMode="cover"
          />
          <View
            style={[
              styles.onlineDot,
              {
                backgroundColor: item?.recipient?.online
                  ? "#4CD964"
                  : "#C4C4C4",
              },
            ]}
          />
        </View>
        <View style={styles.chatContent}>
          <Text style={styles.name}>{item?.recipient?.first_name}</Text>
          <Text style={styles.message}>{!item?.lastMessage?.content ? 'Start a conversation' : item?.lastMessage?.content}</Text>
        </View>
        <View style={styles.chatRight}>
          <Text style={styles.time}>
            {moment(item?.updatedAt).fromNow()}
          </Text>
          {item.unread > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{item.unread}</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    ),
    [navigation]
  );

  return (
    <AppSafeAreaView style={styles.container}>
      <KeyBoardAware>
        {/* Header */}
        <View style={{flexDirection: "row", alignItems: "center"}}>
          <TouchableOpacity
            style={{
              alignItems: "center",
              justifyContent: "center",
              margin: 20,
            }}
            onPress={() => NavigationService.goBack()}
          >
            <FastImage
              source={backIcons}
              resizeMode="contain"
              style={{
                width: 25,
                height: 25,
                transform: [{ rotateX: "180deg" }, { rotateY: "3rad" }],
              }}
              tintColor={colors.black}
            />
          </TouchableOpacity>
          <AppText type={TWENTY} weight={Poppins_REGULAR}> Messages</AppText>
        </View>

        {/* Search */}
        {conversations?.length > 0 && (
          <Input
            placeholder="Search"
            containerStyle={{ marginHorizontal: 20, borderRadius: 50, height: 48 }}
            value={search}
            isSearch
            onChangeText={setSearch}
          />
        )}

        {/* Chat List */}
        <FlatList
          data={filteredConversations}
          renderItem={renderItem}
          keyExtractor={(item, index) =>
            item?.id?.toString() || index.toString()
          }
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          style={styles.chatList}
          initialNumToRender={10}
          ListEmptyComponent={() => (
            <View style={styles.emptyContainer}>
              <AppText type={SIXTEEN}>No conversation yet!</AppText>
            </View>
          )}
        />
      </KeyBoardAware>
    </AppSafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1},
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    alignItems: "center",
  },
  backBtn: {
    width: 50,
    height: 50,
    backgroundColor: colors.white,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  backIcon: {
    width: 20,
    height: 20,
    transform: [{ rotateX: "180deg" }, { rotateY: "3rad" }],
  },
  moreIcon: { width: 30, height: 30 },
  chatItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  avatar: { width: 50, height: 50, borderRadius: 25 },
  onlineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    position: "absolute",
    bottom: 2,
    right: 2,
    borderWidth: 2,
    borderColor: "#fff",
  },
  chatContent: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: "bold", color: "#000" },
  message: { fontSize: 14, color: "#666", marginTop: 2 },
  chatRight: { alignItems: "flex-end" },
  time: { fontSize: 12, color: "#666" },
  unreadBadge: {
    backgroundColor: "#004AAD",
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 4,
  },
  unreadText: { color: "#fff", fontSize: 12, fontWeight: "bold" },
  separator: { height: 1, backgroundColor: "#F2F2F2", marginHorizontal: 16 },
  chatList: {
    backgroundColor: "#fff",
    borderRadius: 15,
    marginHorizontal: 20,
    marginTop: 20,
  },
  emptyContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 100,
  },
});
