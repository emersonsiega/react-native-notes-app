import { Stack } from "expo-router";
import { Platform, StyleSheet, Text, TouchableOpacity } from "react-native";
import { colors } from "../constants/theme";
import { AuthProvider, useAuth } from "../contexts/AuthContext";

const useHeaderLogout = () => {
  const { user, logout } = useAuth();
  const LogoutAction = (
    <TouchableOpacity style={styles.logoutButton} onPress={logout}>
      <Text style={styles.logoutText}>Logout</Text>
    </TouchableOpacity>
  );

  return {
    hasUser: !!user,
    LogoutAction,
  };
};

const RootLayout = () => {
  return (
    <AuthProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.secondary,
          },
          headerTintColor: colors.white,
          headerTitleStyle: {
            fontSize: 20,
            fontWeight: "bold",
          },
          contentStyle: {
            paddingHorizontal: 10,
            paddingTop: 10,
            backgroundColor: colors.background,
          },
          headerRight: () => {
            const { hasUser, LogoutAction } = useHeaderLogout();
            if (hasUser) {
              return LogoutAction;
            }
          },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Home" }} />
        <Stack.Screen name="auth" options={{ headerTitle: "Login" }} />
        <Stack.Screen name="notes" options={{ headerTitle: "Notes" }} />
      </Stack>
    </AuthProvider>
  );
};

const styles = StyleSheet.create({
  logoutButton: {
    paddingVertical: 5,
    paddingHorizontal: 5,
    // Prevents adding background color to iOS 26 (Liquid glass style collision)
    ...Platform.select({
      marginRight: 15,
      borderRadius: 8,
      android: { backgroundColor: "#ff3b30" },
    }),
  },
  logoutButtonIOS: {
    marginRight: 15,
    paddingVertical: 5,
    paddingHorizontal: 5,
    borderRadius: 8,
  },
  logoutText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default RootLayout;
