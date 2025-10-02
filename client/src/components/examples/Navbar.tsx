import Navbar from '../Navbar';

export default function NavbarExample() {
  return (
    <Navbar 
      user={{ username: "yousef0123n", role: "professor" }}
      onLogout={() => console.log('Logout clicked')}
    />
  );
}
