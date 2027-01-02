import { useLayoutEffect, useRef } from "react";
import { playSignal, type SignalOptions } from "./signal";
import "./signal.css";

export default function IntroSequence(props: SignalOptions) {
  const initial = useRef(props);
  useLayoutEffect(() => {
    return playSignal(initial.current);
  }, []);
  return null;
}
