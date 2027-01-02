import { useEffect } from "react";
import { installMotion } from "./motion";

export function MotionController() {
  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return;
    return installMotion(root);
  }, []);

  return null;
}
