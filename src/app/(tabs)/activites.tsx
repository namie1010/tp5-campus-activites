
import {
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
  
  import { router, useLocalSearchParams } from "expo-router";
  
  import CarteActivite from "../../components/CarteActivite";
import { activites, getPlacesRestantes } from "../../data/activites";
  
  export default function ActivitesScreen() {
    const { categorie, disponibles } = useLocalSearchParams<{
      categorie?: string;
      disponibles?: string;
    }>();
  
    let listeFiltre = [...activites];
  
    if (categorie !== undefined) {
      listeFiltre = listeFiltre.filter(
        (a) => a.categorie === categorie
      );
    }
  
    if (disponibles === "1") {
      listeFiltre = listeFiltre.filter(
        (a) => getPlacesRestantes(a) > 0
      );
    }
  
    return (
      <View style={styles.container}>
        <Text style={styles.titre}>Programme des activités</Text>
  
        <Pressable
          style={styles.testButton}
          onPress={() => router.push("/activites/inconnu")}
        >
          <Text style={styles.testButtonText}>
            Tester activité introuvable
          </Text>
        </Pressable>
  
        <Text style={styles.description}>
          {listeFiltre.length} activité(s) trouvée(s)
        </Text>
  
        {listeFiltre.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitre}>
              Aucune activité trouvée
            </Text>
            <Text style={styles.emptyDescription}>
              Aucun résultat ne correspond aux filtres sélectionnés.
            </Text>
          </View>
        ) : (
          <FlatList
            data={listeFiltre}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View>
                <CarteActivite activite={item} />
                <Text
                  style={styles.detail}
                  onPress={() => router.push(`/activites/${item.id}`)}
                >
                  Consulter le détail →
                </Text>
              </View>
            )}
            contentContainerStyle={styles.liste}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: "#F1F5F9",
      paddingHorizontal: 20,
      paddingTop: 55,
    },
    titre: {
      fontSize: 25,
      fontWeight: "bold",
      color: "#172554",
    },
    testButton: {
      backgroundColor: "#FEE2E2",
      padding: 12,
      borderRadius: 10,
      marginTop: 15,
    },
    testButtonText: {
      color: "#B91C1C",
      fontWeight: "bold",
    },
    description: {
      fontSize: 14,
      color: "#64748B",
      marginTop: 8,
      marginBottom: 20,
    },
    liste: {
      paddingBottom: 25,
    },
    detail: {
      color: "#2563EB",
      fontWeight: "bold",
      marginTop: -5,
      marginBottom: 15,
    },
    empty: {
      backgroundColor: "#FFFFFF",
      padding: 22,
      borderRadius: 14,
      marginTop: 20,
      alignItems: "center",
    },
    emptyTitre: {
      fontSize: 18,
      fontWeight: "bold",
      color: "#172554",
    },
    emptyDescription: {
      color: "#64748B",
      textAlign: "center",
      marginTop: 10,
    },
  });
  