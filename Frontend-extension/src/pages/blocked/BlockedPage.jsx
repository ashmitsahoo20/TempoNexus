import { useSelector } from "react-redux";
import NormalMode from "./NormalMode";
import DeepFocus from "./DeepMode";
import Strict from "./StrictMode";

export default function BlockedPage() {
  const mode = useSelector((state) => state.blocking.activeMode);

  switch (mode) {
    case "normal":
      return <NormalMode />;

    case "deep":
      return <DeepFocus />;

    case "strict":
      return <Strict />;

    default:
      return <NormalMode />;
  }
}
