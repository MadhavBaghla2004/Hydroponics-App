import { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
} from "react-native";

import plantsData from "../../database/Database.json";

type Plant = {
  common_name: string;
  scientific_name: string;
  temp_air_c: string;
  temp_water_c: string;
  soil_moisture: string;
  humidity: string;
  nutrient: string;
  ph: string;
  min_germination_days: string;
  max_germination_days: string;
  instructions: string;
};

export default function HomeScreen() {
  const plants = plantsData as Plant[];

  const uniquePlants = useMemo(() => {
    const seen = new Set<string>();

    return plants.filter((plant) => {
      const name = plant.common_name?.trim();
      if (!name || seen.has(name.toLowerCase())) return false;

      seen.add(name.toLowerCase());
      return true;
    });
  }, []);

  const [searchText, setSearchText] = useState("");
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);

  const suggestions = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    if (!query || selectedPlant?.common_name === searchText) {
      return [];
    }

    return uniquePlants
      .filter((plant) =>
        plant.common_name.toLowerCase().includes(query)
      )
      .slice(0, 8);
  }, [searchText, selectedPlant, uniquePlants]);

  const formatValue = (value?: string, suffix = "") => {
    if (!value || value.trim() === "") return "Not available";
    return `${value}${suffix}`;
  };

  return (
    <ScrollView
      style={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Smart Hydroponics 🌱</Text>

      <Text style={styles.sectionTitle}>Search Plant</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Type a plant name, e.g. Lettuce"
        value={searchText}
        onChangeText={(text) => {
          setSearchText(text);
          setSelectedPlant(null);
        }}
      />

      {suggestions.length > 0 && (
        <View style={styles.suggestionsBox}>
          {suggestions.map((plant) => (
            <Pressable
              key={plant.common_name}
              style={styles.suggestionItem}
              onPress={() => {
                setSelectedPlant(plant);
                setSearchText(plant.common_name);
              }}
            >
              <Text style={styles.suggestionText}>
                {plant.common_name}
              </Text>
              <Text style={styles.suggestionSubText}>
                {plant.scientific_name}
              </Text>
            </Pressable>
          ))}
        </View>
      )}

      {!selectedPlant && (
        <Text style={styles.emptyText}>
          Search and select a plant to view its hydroponic requirements.
        </Text>
      )}

      {selectedPlant && (
        <View style={styles.card}>
          <Text style={styles.plantName}>
            {selectedPlant.common_name}
          </Text>

          <Text style={styles.scientificName}>
            {selectedPlant.scientific_name}
          </Text>

          <InfoRow
            label="Air Temperature"
            value={formatValue(selectedPlant.temp_air_c, " °C")}
          />

          <InfoRow
            label="Water Temperature"
            value={formatValue(selectedPlant.temp_water_c, " °C")}
          />

          <InfoRow
            label="Soil Moisture"
            value={formatValue(selectedPlant.soil_moisture)}
          />

          <InfoRow
            label="Humidity"
            value={formatValue(selectedPlant.humidity, "%")}
          />

          <InfoRow
            label="Nutrient"
            value={formatValue(selectedPlant.nutrient)}
          />

          <InfoRow
            label="pH"
            value={formatValue(selectedPlant.ph)}
          />

          <InfoRow
            label="Germination Days"
            value={
              selectedPlant.min_germination_days ||
              selectedPlant.max_germination_days
                ? `${selectedPlant.min_germination_days || "?"} - ${
                    selectedPlant.max_germination_days || "?"
                  } days`
                : "Not available"
            }
          />

          <Text style={styles.instructionsTitle}>Instructions</Text>

          <Text style={styles.instructions}>
            {selectedPlant.instructions || "No instructions available."}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef7ef",
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 60,
    marginBottom: 30,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  searchInput: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#d1d5db",
    marginBottom: 10,
  },

  suggestionsBox: {
    backgroundColor: "white",
    borderRadius: 14,
    marginBottom: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#d1d5db",
  },

  suggestionItem: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },

  suggestionText: {
    fontSize: 17,
    fontWeight: "700",
  },

  suggestionSubText: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 3,
    fontStyle: "italic",
  },

  emptyText: {
    color: "#6b7280",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 12,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 18,
    padding: 20,
    marginBottom: 40,
  },

  plantName: {
    fontSize: 28,
    fontWeight: "800",
  },

  scientificName: {
    fontSize: 16,
    color: "#6b7280",
    fontStyle: "italic",
    marginBottom: 20,
  },

  infoRow: {
    marginBottom: 14,
  },

  infoLabel: {
    fontSize: 14,
    color: "#6b7280",
  },

  infoValue: {
    fontSize: 19,
    fontWeight: "700",
    marginTop: 2,
  },

  instructionsTitle: {
    fontSize: 18,
    fontWeight: "800",
    marginTop: 20,
    marginBottom: 8,
  },

  instructions: {
    fontSize: 15,
    lineHeight: 22,
    color: "#374151",
  },
});