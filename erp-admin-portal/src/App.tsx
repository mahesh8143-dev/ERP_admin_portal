import { SafeAreaProvider } from "react-native-safe-area-context";
import { NativeWindStyleSheet } from "nativewind";
import { Login } from "@/pages/auth/Login";
import "./global.css";

NativeWindStyleSheet.setOutput({
  default: "css",
});

export function App() {
  return (
    <SafeAreaProvider>
      <Login />
    </SafeAreaProvider>
  );
}

export default App;
