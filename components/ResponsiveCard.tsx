import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { Image, ImageSourcePropType, StyleSheet, Text, View } from "react-native";
import { getDeviceType } from "../utils/responsive";

export type IconProp = string | number;

interface Props {
  title: string;
  description?: string;
  icon: IconProp;
}

const ResponsiveCard: React.FC<Props> = ({ title, description, icon }) => {
  const deviceType = getDeviceType();

  const iconSize = deviceType === "large-tablet" ? 56 : deviceType === "tablet" ? 42 : 30;
  const titleSize = deviceType === "large-tablet" ? 18 : deviceType === "tablet" ? 17 : 16;
  const descSize = deviceType === "large-tablet" ? 15 : 14;

  const isImage = typeof icon === "number";

  return (
    <View style={styles.card}>
      <View style={styles.iconWrap}>
        {isImage ? (
          <Image
            source={icon as ImageSourcePropType}
            style={{ width: iconSize, height: iconSize, resizeMode: "contain" }}
          />
        ) : (
          <Ionicons name={icon as any} size={iconSize} color="#8AB4FF" />
        )}
      </View>

      <Text style={[styles.cardTitle, { fontSize: titleSize }]} numberOfLines={1}>
        {title}
      </Text>
      {description ? (
        <Text style={[styles.cardDesc, { fontSize: descSize }]} numberOfLines={3}>
          {description}
        </Text>
      ) : null}
    </View>
  );
};

export default ResponsiveCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#162544",
    padding: 18,
    borderRadius: 14,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.22,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
    alignItems: "flex-start",
  },
  iconWrap: {
    marginBottom: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  cardTitle: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  cardDesc: {
    color: "#B8C6E3",
    marginTop: 6,
    lineHeight: 20,
  },
});
