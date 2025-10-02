import { useEffect } from "react";

interface WelcomeScreenProps {
  onComplete: () => void;
}

export default function WelcomeScreen({ onComplete }: WelcomeScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 4000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 animate-in fade-in duration-500">
      <div className="text-center space-y-8">
        <h1 className="text-3xl md:text-4xl font-semibold text-foreground">
          Welcome to the lectures with best wishes for success
        </h1>
      </div>
      
      <div className="absolute bottom-8 text-center">
        <p className="text-sm text-muted-foreground">
          Supervised by <span className="font-medium">(Yousef Ekramy)</span>; <span className="font-medium">(Ehab Atwan)</span>
        </p>
      </div>
    </div>
  );
}
