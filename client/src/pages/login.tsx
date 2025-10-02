import { useState } from "react";
import { useLocation } from "wouter";
import AuthForm from "@/components/AuthForm";

export default function Login() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [, setLocation] = useLocation();

  const handleSubmit = (username: string, password: string) => {
    console.log('Auth submit:', { username, password, mode });
    setLocation("/lectures");
  };

  const handleToggleMode = () => {
    setMode(mode === "login" ? "signup" : "login");
  };

  return (
    <AuthForm 
      mode={mode}
      onSubmit={handleSubmit}
      onToggleMode={handleToggleMode}
    />
  );
}
