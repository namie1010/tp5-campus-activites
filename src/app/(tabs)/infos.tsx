import { StyleSheet, Text, View } from "react-native";

export default function InfosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.sousTitre}>À PROPOS</Text>

      <Text style={styles.titre}>CampusActivités</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Établissement</Text>
        <Text style={styles.valeur}>
          Faculté Polydisciplinaire de Ouarzazate
        </Text>

        <Text style={styles.label}>Module</Text>
        <Text style={styles.valeur}>
          Développement mobile avec React Native
        </Text>

        <Text style={styles.label}>Filière</Text>
        <Text style={styles.valeur}>IAIL - S5</Text>
      </View>

      <View style={styles.note}>
        <Text style={styles.noteTitre}>Rappel</Text>
        <Text style={styles.noteTexte}>
          Les données des activités sont stockées localement
          dans l'application. Aucune API externe n'est utilisée.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    padding: 22,
    paddingTop: 60,
  },
  sousTitre: {
    color: "#2563EB",
    fontWeight: "bold",
    letterSpacing: 2,
  },
  titre: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#172554",
    marginTop: 10,
    marginBottom: 25,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 14,
  },
  label: {
    color: "#64748B",
    fontSize: 13,
    marginTop: 12,
  },
  valeur: {
    color: "#172554",
    fontSize: 15,
    fontWeight: "600",
    marginTop: 5,
  },
  note: {
    backgroundColor: "#DBEAFE",
    padding: 18,
    borderRadius: 14,
    marginTop: 20,
  },
  noteTitre: {
    color: "#1D4ED8",
    fontWeight: "bold",
    fontSize: 16,
  },
  noteTexte: {
    color: "#1E40AF",
    marginTop: 8,
    lineHeight: 22,
  },
});