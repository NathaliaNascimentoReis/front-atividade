import { useState } from "react";

export default function BuscaSegura() {
  const [termo, setTermo] = useState("");

  return (
    <div>
      <input
        type="text"
        value={termo}
        onChange={(evento) => setTermo(evento.termo.value)}
      />
    </div>
  );
}
