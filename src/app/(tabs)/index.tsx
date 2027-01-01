
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { activites, getPlacesRestantes } from "../../data/activites";

export default function AccueilScreen() {
  const totalActivites = activites.length;

  const totalCompletes = activites.filter(
    (a) => getPlacesRestantes(a) === 0
  ).length;

  const totalDisponibles = activites.filter(
    (a) => getPlacesRestantes(a) > 0
  ).length;

  const totalPlaces = activites.reduce(
    (total, a) => total + getPlacesRestantes(a),
    0
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.sousTitre}>FSA OUARZAZATE</Text>

      <Text style={styles.titre}>CampusActivités</Text>

      <Text style={styles.description}>
        Découvrez le programme des activités du campus.
      </Text>

      <View style={styles.stats}>
        <View style={styles.statCard}>
          <Text style={styles.nombre}>{totalActivites}</Text>
          <Text style={styles.label}>Activités</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.nombre}>{totalCompletes}</Text>
          <Text style={styles.label}>Complètes</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.nombre}>{totalDisponibles}</Text>
          <Text style={styles.label}>Disponibles</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.nombre}>{totalPlaces}</Text>
          <Text style={styles.label}>Places libres</Text>
        </View>
      </View>

      <Text style={styles.section}>Explorer les activités</Text>

      <Pressable
        style={styles.bouton}
        onPress={() => router.push("/activites")}
      >
        <Text style={styles.boutonTexte}>Toutes les activités →</Text>
      </Pressable>

      <Pressable
        style={styles.boutonSecondaire}
        onPress={() =>
          router.push("/activites?categorie=atelier&disponibles=1")
        }
      >
        <Text style={styles.boutonSecondaireTexte}>
          Ateliers disponibles →
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },
  content: {
    padding: 22,
    paddingTop: 55,
    paddingBottom: 35,
  },
  sousTitre: {
    color: "#2563EB",
    fontWeight: "bold",
    fontSize: 13,
    letterSpacing: 2,
  },
  titre: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#172554",
    marginTop: 10,
  },
  description: {
    fontSize: 15,
    color: "#64748B",
    marginTop: 8,
    marginBottom: 25,
  },
  stats: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  statCard: {
    width: "47%",
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 14,
    alignItems: "center",
  },
  nombre: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2563EB",
  },
  label: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 5,
  },
  section: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#172554",
    marginTop: 32,
    marginBottom: 15,
  },
  bouton: {
    backgroundColor: "#2563EB",
    padding: 17,
    borderRadius: 12,
    marginBottom: 12,
  },
  boutonTexte: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 15,
  },
  boutonSecondaire: {
    backgroundColor: "#DBEAFE",
    padding: 17,
    borderRadius: 12,
  },
  boutonSecondaireTexte: {
    color: "#1D4ED8",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 15,
  },
});
