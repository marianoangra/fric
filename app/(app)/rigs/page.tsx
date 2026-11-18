import "./rigs.css";

export const metadata = {
  title: "Rigs",
  description: "Uma rig que cuida do seu HYPE sozinha: staking na Hyperliquid com 75% protegido e uma IA local que decide o resto com cautela.",
};

export default function Rigs() {
  return (
    <>
      <div className="colhead">
        <div className="bar">
          <div>
            <h1>
              Rigs <em className="beta">Beta</em>
            </h1>
          </div>
        </div>
      </div>

      <section className="rig-card rig-intro">
        <h2>Uma rig que cuida do seu HYPE sozinha.</h2>
        <p>
          Ela fica ligada na sua casa, 24 horas por dia. Seu HYPE fica em staking na Hyperliquid, rendendo a recompensa
          da rede, e parte dele fica protegida por uma posição contrária: quando o preço sobe, você ainda aproveita; quando
          cai, o tombo é menor.
        </p>
      </section>

      <figure className="rig-card rig-fig">
        <img src="/rigs/fric-rig-02.webp" width={654} height={618} alt="Gabinete fric. em cima de uma mesa" />
      </figure>
      <figure className="rig-card rig-fig rig-fig-light">
        <img src="/rigs/fric-rig-aberta-2.webp" width={832} height={816} alt="Rig fric. aberta com botão de power metálico" />
      </figure>
      <details className="rig-card rig-how">
        <summary>Como funciona</summary>
        <h3>Quem decide é a IA, com cautela</h3>
        <p>
          75% do seu HYPE fica sempre protegido, e isso nenhuma decisão muda. A IA da rig decide sozinha o que fazer com os
          outros 25%: deixar exposto ao preço para aproveitar a alta, ou proteger também.
        </p>
        <h3>Ela lê o mercado como um trader cuidadoso</h3>
        <ul>
          <li>Análise técnica do HYPE: tendência, força do movimento e picos fora do normal.</li>
          <li>Notícias do dia, de fontes abertas.</li>
          <li>Baleias: ordens muito grandes, mudanças bruscas nas posições abertas.</li>
          <li>Calendário da economia americana: emprego (payroll), inflação e juros do Fed.</li>
        </ul>
        <h3>Na dúvida, ela sai</h3>
        <p>
          Em dia de evento, com baleia mexendo ou preço disparando, ela protege tudo e espera passar, sem mandar ordem no
          meio da confusão. Cada decisão fica registrada com o motivo, em português.
        </p>
        <h3>Ela não tem como sacar</h3>
        <p>
          Os limites ficam travados no código: sem alavancagem, sem compra além do que você já tem. A rig usa uma chave que
          só opera e nunca saca: o dinheiro continua na sua conta.
        </p>
        <h3>Roda em casa, não na nuvem</h3>
        <p>Seus dados não saem dali, e a IA roda na placa de vídeo que estava parada na gaveta.</p>
        <h3>Um botão faz tudo</h3>
        <p>
          Ele liga e desliga a rig, e o anel de luz mostra a saúde da operação: verde quando está tudo certo, laranja
          quando pede atenção ou quando a IA está fora do ar (a rig fica protegida) e vermelho quando a margem está
          apertada.
        </p>
      </details>

      <p className="rig-note">Protótipo de uso próprio, não está à venda. Não é recomendação de investimento: cripto oscila e pode dar prejuízo.</p>
      <div className="rig-pad" aria-hidden />
    </>
  );
}
