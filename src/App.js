import React, { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import Navigator from "./navigation/Navigator";
import store from "./lib/configStore";
import { SocketProvider } from "./socketContext";
import { onAppStart, requestLocationPermission } from "./helper/utility";

function App() {
  useEffect(() => {
    onAppStart(store);
    requestLocationPermission();
  }, []);

  return (
    <SafeAreaProvider>
      <SocketProvider>
        <Provider store={store}>
          <Navigator />
        </Provider>
      </SocketProvider>
    </SafeAreaProvider>
  );
}

export default App;
