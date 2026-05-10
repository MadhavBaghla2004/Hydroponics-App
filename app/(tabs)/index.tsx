import { Text, View, StyleSheet, TouchableOpacity } from "react-native";
import { useState } from "react";

export default function HomeScreen() {
  const [pumpOn, setPumpOn] = useState(false);
  const [lightOn, setLightOn] = useState(true);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Smart Hydroponics 🌱</Text>
      <Text style={styles.subtitle}>Live system dashboard</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Temperature</Text>
        <Text style={styles.value}>24°C</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Humidity</Text>
        <Text style={styles.value}>68%</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Water Level</Text>
        <Text style={styles.value}>Good</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Pump</Text>
        <Text style={styles.value}>{pumpOn ? "ON" : "OFF"}</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setPumpOn(!pumpOn)}
        >
          <Text style={styles.buttonText}>
            {pumpOn ? "Turn Pump OFF" : "Turn Pump ON"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Grow Light</Text>
        <Text style={styles.value}>{lightOn ? "ON" : "OFF"}</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setLightOn(!lightOn)}
        >
          <Text style={styles.buttonText}>
            {lightOn ? "Turn Light OFF" : "Turn Light ON"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    paddingTop: 70,
    backgroundColor: "#eef7ef",
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#5f6f62",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 24,
  },
  card: {
    backgroundColor: "white",
    padding: 18,
    borderRadius: 18,
    marginBottom: 14,
  },
  label: {
    fontSize: 15,
    color: "#6b7280",
  },
  value: {
    fontSize: 25,
    fontWeight: "800",
    marginTop: 4,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#2f7d32",
    padding: 13,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 6,
  },
  buttonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },
});