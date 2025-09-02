"use client";

import { useState } from "react";

const CalculatorForm = () => {
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [imc, setImc] = useState(0);

  const calculateIMC = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (weight > 0 && height > 0) {
      const calculatedIMC = weight / (height * height);
      setImc(calculatedIMC);
    }
  };

  return (
    <div>
      <form onSubmit={calculateIMC}>
        <input
          type="number"
          placeholder="Peso (kg)"
          value={weight}
          min={1}
          onChange={(e) => setWeight(Number(e.target.value))}
        />
        <input
          type="number"
          placeholder="Altura (m)"
          value={height}
          min={1}
          onChange={(e) => setHeight(Number(e.target.value))}
        />
        <button type="submit">Calcular IMC</button>
      </form>
      <div>
        {imc > 0 ? (
          <p>Seu IMC é: {imc.toFixed(2)}</p>
        ) : (
          <p>Preencha os campos acima</p>
        )}
      </div>
    </div>
  );
};

export default CalculatorForm;
