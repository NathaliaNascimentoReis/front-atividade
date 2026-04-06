import CartaoUsuario from "./components/CartaoUsuario.jsx";
import ContadorTravado from "./components/ContadorTravado.jsx";
import ListaInvisivel from "./components/ListaInvisivel.jsx";
import PainelAlunos from "./components/PainelAlunos.jsx";
import ListaAntiga from "./components/ListaAntiga.jsx";
import AlertaPerigoso from "./components/AlertaPerigoso.jsx";
import BuscaSegura from "./components/BuscaSegura.jsx";
import Mural from "./components/Mural.jsx";
import PuxadorInfinito from "./components/puxadorInfinito.jsx";
import CaixaVermelha from "./components/CaixaVermelha.jsx";;
import AtualizarOcupacao from './components/AtualizarOcupacao.jsx';
import Catalogo from "./components/Catalogo.jsx";
import PainelVip from "./components/PainelVip.jsx";
import DepositoDuplo from "./components/DepositoDuplo.jsx";
import BuscaAtenta from "./components/BuscaAtenta.jsx";

export default function App() {
  return (
    <main>
      <CartaoUsuario></CartaoUsuario>
      <ContadorTravado></ContadorTravado>
      <ListaInvisivel></ListaInvisivel>
      <PainelAlunos></PainelAlunos>
      <ListaAntiga></ListaAntiga>
      <AlertaPerigoso></AlertaPerigoso>
      <BuscaSegura></BuscaSegura>
      <Mural></Mural>
      <PuxadorInfinito></PuxadorInfinito>
      <CaixaVermelha></CaixaVermelha>
      <AtualizarOcupacao></AtualizarOcupacao>
      <Catalogo></Catalogo>
      <PainelVip></PainelVip>
      <DepositoDuplo></DepositoDuplo>
      <BuscaAtenta></BuscaAtenta>
    </main>
  );
}
