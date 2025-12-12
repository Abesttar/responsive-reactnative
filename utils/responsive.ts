import { Dimensions } from "react-native";

export const BREAKPOINTS = {
  mobile: 0,
  tablet: 600,
  largeTablet: 900,
};

export const getDeviceType = (): "mobile" | "tablet" | "large-tablet" => {
  const { width } = Dimensions.get("window");
  if (width >= BREAKPOINTS.largeTablet) return "large-tablet";
  if (width >= BREAKPOINTS.tablet) return "tablet";
  return "mobile";
};
