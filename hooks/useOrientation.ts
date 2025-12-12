import { useEffect, useState } from "react";
import { Dimensions } from "react-native";

type Orientation = "portrait" | "landscape";

const getOrientation = (): Orientation => {
  const { width, height } = Dimensions.get("window");
  return width > height ? "landscape" : "portrait";
};

export const useOrientation = (): Orientation => {
  const [orientation, setOrientation] = useState<Orientation>(getOrientation());

  useEffect(() => {
    const handler = ({ window }: { window: { width: number; height: number } }) => {
      setOrientation(window.width > window.height ? "landscape" : "portrait");
    };

    const sub = Dimensions.addEventListener?.("change", handler);
    return () => sub?.remove();
  }, []);

  return orientation;
};
