import { useLocation } from "wouter";
import WelcomeScreen from "@/components/WelcomeScreen";

export default function Welcome() {
  const [, setLocation] = useLocation();

  return (
    <WelcomeScreen onComplete={() => setLocation("/login")} />
  );
}
