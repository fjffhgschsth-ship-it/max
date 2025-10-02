import { useState } from 'react';
import AuthForm from '../AuthForm';

export default function AuthFormExample() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  
  return (
    <AuthForm 
      mode={mode}
      onSubmit={(username, password) => console.log('Auth submit:', { username, password })}
      onToggleMode={() => setMode(mode === "login" ? "signup" : "login")}
    />
  );
}
