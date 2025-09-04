// socketContext.js
import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from "react";
import { io } from "socket.io-client";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { USER_TOKEN_KEY } from "./helper/Constants";
import { BASE_URL } from "./helper/utility";

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const socketRef = useRef(null);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionAttempts, setConnectionAttempts] = useState(0);
  const mountedRef = useRef(true);

  const initSocket = useCallback(async () => {
    try {
      console.log("🔌 Initializing socket connection...");
      const token = await AsyncStorage.getItem(USER_TOKEN_KEY);
      console.log("🔑 Token retrieved:", token ? "✅ Present" : "❌ Missing");
      console.log("🔑 Token value:", token ? `${token.substring(0, 20)}...` : "null");

      if (!mountedRef.current) {
        console.log("❌ Component unmounted, aborting socket init");
        return;
      }

      if (!token) {
        console.log("❌ No token found, cannot connect to socket");
        return;
      }

      console.log("🌐 Connecting to:", BASE_URL);
      socketRef.current = io(BASE_URL, {
        transports: ["websocket", "polling"], // Fallback to polling if websocket fails
        auth: { token },
        timeout: 10000,
        forceNew: true,
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
      });

      socketRef.current.on("connect", () => {
        console.log("✅ Connected to server");
        console.log("🆔 Socket ID:", socketRef.current.id);
        setIsConnected(true);
        setConnectionAttempts(0);
      });

      socketRef.current.on("disconnect", (reason) => {
        console.log("🔌 Disconnected from server, reason:", reason);
        setIsConnected(false);
      });

      socketRef.current.on("connect_error", (error) => {
        console.log("❌ Socket connection error:", error);
        setIsConnected(false);
        setConnectionAttempts((prev) => prev + 1);

        // Retry connection after 5 seconds if not too many attempts
        const attempts = connectionAttempts + 1;
        if (attempts <= 3) {
          console.log(`🔄 Retrying connection in 5 seconds... (attempt ${attempts}/3)`);
          setTimeout(() => {
            if (mountedRef.current) {
              ensureSocketConnected();
            }
          }, 5000);
        }
      });

      socketRef.current.on("error", (error) => {
        console.log("❌ Socket error:", error);
      });
    } catch (error) {
      console.log("❌ Error initializing socket:", error);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connectionAttempts]);

  const ensureSocketConnected = useCallback(() => {
    try {
      // Initialize if no instance
      if (!socketRef.current) {
        initSocket();
        return;
      }
      // Connect if instance exists but not connected
      if (!socketRef.current.connected) {
        console.log("🔁 Ensuring socket connection by calling connect()...");
        socketRef.current.connect();
      }
    } catch (e) {
      console.log("❌ ensureSocketConnected error:", e);
    }
  }, [initSocket]);

  useEffect(() => {
    mountedRef.current = true;
    // Initial connect after a short delay
    const t = setTimeout(() => {
      ensureSocketConnected();
    }, 100);

    return () => {
      mountedRef.current = false;
      clearTimeout(t);
      if (socketRef.current) {
        console.log("🔌 Cleaning up socket connection");
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [ensureSocketConnected]);

  // Background auto-retry while disconnected
  useEffect(() => {
    if (isConnected) return;
    const retry = setTimeout(() => {
      ensureSocketConnected();
    }, 3000);
    return () => clearTimeout(retry);
  }, [isConnected, ensureSocketConnected]);

  // Debug context value
  const contextValue = { socket: socketRef.current, isConnected, connect: ensureSocketConnected };
  console.log("🔌 SocketContext Provider - socket:", socketRef.current ? "✅ Present" : "❌ Missing", "isConnected:", isConnected);

  return (
    <SocketContext.Provider value={contextValue}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => {
  const context = useContext(SocketContext);
  console.log("🔌 useSocket hook - context:", context);
  return context;
};
