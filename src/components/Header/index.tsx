import Link from "next/link";

const Header = () => {
  return (
    <header>
      <ul>
        <li>
          <Link href="/br/pt/calculadora-imc">Calculadora de IMC</Link>
        </li>
        <li>
          <Link href="/br/pt/home">Home</Link>
        </li>
      </ul>
    </header>
  );
};

export default Header;
