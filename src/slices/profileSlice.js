import { createSlice } from "@reduxjs/toolkit";

export const initialState = {
  userProfile: undefined,
  homeFeeds: [],
  publicProfile: [],
  conversations: [],
  userMatches: [],
  messages: [],
  superLikeList: [],
};
export const profileSlice = createSlice({
  name: "profile",
  initialState,
  reducers: {
    setUserProfile: (state, { payload }) => {
      state.userProfile = payload;
    },
    setHomeFeeds: (state, { payload }) => {
      state.homeFeeds = payload;
    },
    setPublicProfile: (state, { payload }) => {
      state.publicProfile = payload;
    },
    setConversation: (state, { payload }) => {
      state.conversations = payload;
    },
    setUserMatches: (state, { payload }) => {
      state.userMatches = payload;
    },
    setMessages: (state, { payload }) => {
      state.messages = payload;
    },
    setSuperLikeList: (state, { payload }) => {
      state.superLikeList = payload;
    },
    addMessage: (state, { payload }) => {
      console.log("🔌 Redux - addMessage called with:", payload);
      console.log("🔌 Redux - Current messages count:", state.messages.length);
      
      const exists = state.messages.some((msg) => msg._id === payload._id);
      console.log("🔌 Redux - Message exists:", exists);
      
      if (!exists) {
        state.messages.push(payload);
        console.log("🔌 Redux - Message added, new count:", state.messages.length);
      } else {
        console.log("🔌 Redux - Message already exists, not adding");
      }
    },
  },
});

export const {
  setUserProfile,
  setHomeFeeds,
  setPublicProfile,
  setConversation,
  setUserMatches,
  setMessages,
  addMessage,
  setSuperLikeList,
} = profileSlice.actions;

export default profileSlice.reducer;
