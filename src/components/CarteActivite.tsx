
import { StyleSheet, Text, View } from "react-native";
import { Activite, getPlacesRestantes } from "../data/activites";

type Props = {
  activite: Activite;
};

export default function CarteActivite({ activite }: Props) {
  const places = getPlacesRestantes(activite);
  const complete = places === 0;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.titre}>{activite.titre}</Text>

        <Text
          style={[
            styles.statut,
            complete ? styles.complet : styles.disponible,
          ]}
        >
          {complete ? "Complet" : "Disponible"}
        </Text>
      </View>

      <Text style={styles.categorie}>
        Catégorie : {activite.categorie}
      </Text>

      <Text style={styles.places}>
        {complete
          ? "Aucune place restante"
          : `${places} places restantes`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },
  titre: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#172554",
    flexShrink: 1,
  },
  statut: {
    fontSize: 12,
    fontWeight: "bold",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    overflow: "hidden",
  },
  complet: {
    backgroundColor: "#FEE2E2",
    color: "#B91C1C",
  },
  disponible: {
    backgroundColor: "#DCFCE7",
    color: "#15803D",
  },
  categorie: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 10,
  },
  places: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2563EB",
    marginTop: 8,
  },
});
