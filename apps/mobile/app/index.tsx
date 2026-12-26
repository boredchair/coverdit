import type { HealthResponse } from "@coverdit/shared";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:8787";

export default function Home() {
  const [status, setStatus] = useState("checking API…");

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((r) => r.json() as Promise<HealthResponse>)
      .then((data) =>
        setStatus(data.ok ? `API ok (${data.service})` : "API error"),
      )
      .catch(() => setStatus("API unreachable"));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Coverdit</Text>
      <Text>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  title: { fontSize: 28, fontWeight: "600" },
});
