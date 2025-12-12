import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ResponsiveCard, { IconProp } from "../components/ResponsiveCard";
import { useOrientation } from "../hooks/useOrientation";
import { BREAKPOINTS } from "../utils/responsive";

type FeatureCard = {
  title: string;
  description?: string;
  icon: IconProp;
};

const featureCards: FeatureCard[] = [
  {
    title: "Dashboard",
    description: "Ringkasan singkat performa bisnis Anda.",
    icon: "speedometer-outline",
  },
  {
    title: "Calendar",
    description: "Atur jadwal meeting dan to-do secara terstruktur.",
    icon: "calendar-outline",
  },
  {
    title: "Tasks",
    description: "Lacak progres tugas tim secara real-time.",
    icon: "checkmark-done-outline",
  },
  {
    title: "Messages",
    description: "Komunikasi cepat antar anggota tim.",
    icon: "chatbubble-ellipses-outline",
  },
];

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const orientation = useOrientation();

  const isTablet = width >= BREAKPOINTS.tablet;
  const isLargeTablet = width >= BREAKPOINTS.largeTablet;

  const columns = isLargeTablet ? 3 : isTablet ? 2 : 1;


  const cardWidthPercent = isLargeTablet ? "32%" : isTablet ? "48%" : "100%";

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          isTablet && styles.containerTablet,
          isLargeTablet && styles.containerLargeTablet,
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.hero, isTablet ? styles.heroTablet : styles.heroMobile]}>
          <View style={{ flex: 1 }}>
            <Text style={styles.overline}>
              {isLargeTablet ? "Large Tablet" : isTablet ? "Tablet" : "Mobile"} View
            </Text>
            <Text style={styles.title}>Dashboard Responsive</Text>
            <Text style={styles.subtitle}>Layout otomatis menyesuaikan device & orientation.</Text>
          </View>
        </View>

        {/* Grid */}
        <View style={[styles.grid]}>
          {featureCards.map((card) => (
            <View key={card.title} style={[styles.cardWrapper, { width: cardWidthPercent }]}>
              <ResponsiveCard title={card.title} description={card.description} icon={card.icon} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0B1120",
  },
  container: {
    paddingVertical: 18,
    paddingHorizontal: 20,
  },
  containerTablet: {
    maxWidth: 960,
    alignSelf: "center",
  },
  containerLargeTablet: {
    maxWidth: 1200,
    paddingHorizontal: 40,
  },

  hero: {
    padding: 22,
    borderRadius: 14,
    backgroundColor: "#111C33",
    marginBottom: 20,
  },
  heroMobile: {
    alignItems: "flex-start",
  },
  heroTablet: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  overline: {
    color: "#8AB4FF",
    fontSize: 12,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
  },
  subtitle: {
    color: "#B8C6E3",
    fontSize: 15,
    marginTop: 6,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  cardWrapper: {
    marginBottom: 16,
  },
});
