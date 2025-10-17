
import { View, Text, StyleSheet, Image } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Image
          source={require('./assets/Emsi.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <View style={styles.headerText}>
          <Text style={styles.title}>Student Card App</Text>
          <Text style={styles.subtitle}>EMSI CENTRE</Text>
        </View>
      </View>

   
      <View style={styles.infoBox}>
        <Text style={styles.infoLine}>
          <Text style={styles.label}>Nom : </Text>
          <Text style={styles.value}>Mardi</Text>
        </Text>
        <Text style={styles.infoLine}>
          <Text style={styles.label}>Prénom : </Text>
          <Text style={styles.value}>Chaimae</Text>
        </Text>
        <Text style={styles.infoLine}>
          <Text style={styles.label}>Année universitaire : </Text>
          <Text style={styles.value}>2025 / 2026</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 40,
  },
  logo: {
    width: 90,
    height: 90,
    marginRight: 15,
  },
  headerText: {
    flexDirection: "column",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#096262ff",
  },
  subtitle: {
  
    fontSize: 18,
    fontWeight: "700",
    color: "#096262ff",
  },
  infoBox: {
    alignItems: "flex-start",
  },
  infoLine: {
    fontSize: 17,
    marginVertical: 5,
  },
  label: {
    color: "#000",
    fontWeight: "600",
  },
  value: {
    color: "#0f7eee",
    fontWeight: "700",
  },
});

