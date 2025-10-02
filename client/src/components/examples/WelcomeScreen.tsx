import WelcomeScreen from '../WelcomeScreen';

export default function WelcomeScreenExample() {
  return <WelcomeScreen onComplete={() => console.log('Welcome screen complete')} />;
}
