import { getAuthSession } from "@/src/services/authService";
import { authStyles } from "@/src/styles/authStyles";
import { palette } from "@/src/theme";
import { AppText } from "@/src/components/ui";
import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";

export default function Index() {
  const [checking, setChecking] = useState(true);
  const [hasSession, setHasSession] = useState(false);

  useEffect(() => {
    getAuthSession()
      .then((session) => {
        setHasSession(Boolean(session?.token));
      })
      .finally(() => {
        setChecking(false);
      });
  }, []);

  if (checking) {
    return (
      <View style={authStyles.loadingContainer}>
        <View style={authStyles.loadingMark}>
          <Text style={authStyles.heroBrandMarkText}>R</Text>
        </View>
        <ActivityIndicator color={palette.accent} />
        <AppText variant="label" style={authStyles.loadingText}>
          Menyiapkan meja kerja
        </AppText>
      </View>
    );
  }

  return <Redirect href={hasSession ? "/(tabs)/home" : "/login"} />;
}
