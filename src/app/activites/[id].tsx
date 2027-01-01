
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
  
  import { router, useLocalSearchParams } from "expo-router";
import { activites, getPlacesRestantes } from "../../data/activites";
  
  export default function DetailActiviteScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
  
    const activite = activites.find((a) => a.id === id);
  
    const retourner = () => {
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace("/activites");
      }
    };
  
    if (!activite) {
      return (
        <View style={styles.container}>
          <View style={styles.empty}>
            <Text style={styles.emptyTitre}>
              Activité introuvable
            </Text>
  
            <Text style={styles.description}>
              Cette activité n'existe pas ou n'est plus disponible.
            </Text>
  
            <Pressable style={styles.bouton} onPress={retourner}>
              <Text style={styles.boutonTexte}>
                Retour aux activités
              </Text>
            </Pressable>
          </View>
        </View>
      );
    }
  
    const places = getPlacesRestantes(activite);
    const complete = places === 0;
  
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <Pressable onPress={retourner}>
          <Text style={styles.retour}>← Retour aux activités</Text>
        </Pressable>
  
        <Text style={styles.sousTitre}>DÉTAIL DE L'ACTIVITÉ</Text>
  
        <Text style={styles.titre}>{activite.titre}</Text>
  
        <View style={styles.card}>
          <Text style={styles.label}>Catégorie</Text>
          <Text style={styles.valeur}>{activite.categorie}</Text>
  
          <Text style={styles.label}>Lieu</Text>
          <Text style={styles.valeur}>{activite.lieu}</Text>
  
          <Text style={styles.label}>Description</Text>
          <Text style={styles.description}>
            {activite.description}
          </Text>
  
          <Text style={styles.label}>Capacité totale</Text>
          <Text style={styles.valeur}>{activite.capacite} places</Text>
  
          <Text style={styles.label}>Nombre d'inscrits</Text>
          <Text style={styles.valeur}>{activite.inscrits}</Text>
  
          <Text style={styles.label}>Places restantes</Text>
          <Text style={styles.places}>{places}</Text>
  
          <View
            style={[
              styles.statut,
              complete ? styles.complet : styles.disponible,
            ]}
          >
            <Text
              style={[
                styles.statutTexte,
                complete ? styles.completTexte : styles.disponibleTexte,
              ]}
            >
              {complete ? "Complet" : "Disponible"}
            </Text>
          </View>
        </View>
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
    retour: {
      color: "#2563EB",
      fontSize: 15,
      fontWeight: "bold",
      marginBottom: 30,
    },
    sousTitre: {
      color: "#2563EB",
      fontWeight: "bold",
      fontSize: 12,
      letterSpacing: 2,
    },
    titre: {
      color: "#172554",
      fontSize: 27,
      fontWeight: "bold",
      marginTop: 10,
      marginBottom: 22,
    },
    card: {
      backgroundColor: "#FFFFFF",
      padding: 20,
      borderRadius: 14,
    },
    label: {
      color: "#64748B",
      fontSize: 13,
      marginTop: 15,
    },
    valeur: {
      color: "#172554",
      fontSize: 16,
      fontWeight: "600",
      marginTop: 5,
    },
    description: {
      color: "#475569",
      fontSize: 15,
      lineHeight: 23,
      marginTop: 7,
    },
    places: {
      color: "#2563EB",
      fontSize: 22,
      fontWeight: "bold",
      marginTop: 5,
    },
    statut: {
      alignSelf: "flex-start",
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 20,
      marginTop: 20,
    },
    complet: {
      backgroundColor: "#FEE2E2",
    },
    disponible: {
      backgroundColor: "#DCFCE7",
    },
    statutTexte: {
      fontWeight: "bold",
    },
    completTexte: {
      color: "#B91C1C",
    },
    disponibleTexte: {
      color: "#15803D",
    },
    empty: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 25,
    },
    emptyTitre: {
      color: "#172554",
      fontSize: 22,
      fontWeight: "bold",
      textAlign: "center",
    },
    bouton: {
      backgroundColor: "#2563EB",
      padding: 15,
      borderRadius: 12,
      marginTop: 25,
    },
    boutonTexte: {
      color: "#FFFFFF",
      fontWeight: "bold",
    },
  });
  