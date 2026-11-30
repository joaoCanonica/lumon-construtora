import type {Metadata} from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidade, Cookies e Termos de Uso | Lumon Construtora',
  description: 'Como a Lumon Construtora e Incorporadora trata dados pessoais (LGPD), utiliza cookies e quais são os termos de uso deste site.',
};

const updated = '30 de novembro de 2026';

export default function Privacidade() {
  return (
    <main className="legal-page">
      <header className="legal-top">
        <a href="/" aria-label="Voltar ao site da Lumon"><img className="logo" src="/images/lumon-logo.png" alt="Lumon Construtora e Incorporadora" width="230" height="116"/></a>
        <a href="/" className="legal-back">← Voltar ao site</a>
      </header>

      <div className="legal-body">
        <span className="overline">TRANSPARÊNCIA E PROTEÇÃO DE DADOS</span>
        <h1>Política de Privacidade, Cookies e Termos de Uso</h1>
        <p className="legal-updated">Última atualização: {updated}</p>

        <nav className="legal-index" aria-label="Nesta página">
          <a href="#privacidade">1. Política de Privacidade</a>
          <a href="#cookies">2. Política de Cookies</a>
          <a href="#termos">3. Termos de Uso</a>
          <a href="#informacoes">4. Informações sobre os empreendimentos</a>
        </nav>

        <section id="privacidade">
          <h2>1. Política de Privacidade</h2>
          <p>Esta política explica como a <strong>Lumon Construtora e Incorporadora</strong> (“Lumon”) trata os dados pessoais de quem visita este site ou entra em contato com a nossa equipe comercial, em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 – LGPD) e com o Marco Civil da Internet (Lei nº 12.965/2014).</p>

          <h3>1.1 Controlador</h3>
          <p>Lumon Construtora e Incorporadora — R. Sergipe, São Cristóvão, Lages/SC, CEP 88509-112. Telefone: (49) 3223-4426. Atendimento também pelo WhatsApp da equipe comercial.</p>

          <h3>1.2 Quais dados coletamos</h3>
          <ul>
            <li><strong>Dados que você nos envia:</strong> nome, telefone/WhatsApp, unidade de interesse, objetivo da compra e melhor horário para contato, informados no formulário “Quero conhecer o Saphira” ou diretamente em conversas por WhatsApp ou telefone.</li>
            <li><strong>Dados para análise de compra e financiamento:</strong> somente quando você decide avançar na negociação, podemos solicitar documentos e informações de renda necessários à proposta, à simulação e à análise de crédito junto à instituição financeira.</li>
            <li><strong>Dados técnicos:</strong> o servidor de hospedagem pode registrar, de forma automática, endereço IP, data e hora de acesso e informações do navegador, como exige o art. 15 do Marco Civil da Internet.</li>
          </ul>
          <p><strong>Importante:</strong> o formulário deste site não armazena seus dados em banco de dados. As informações preenchidas são usadas apenas para montar uma mensagem que é aberta no WhatsApp, onde você a revisa e decide se deseja enviá-la. A partir do envio, a conversa também está sujeita aos termos e à política de privacidade do WhatsApp (Meta).</p>

          <h3>1.3 Para que usamos os dados e bases legais</h3>
          <ul>
            <li>Responder ao seu contato, enviar plantas, valores, condições e agendar visitas — <em>consentimento</em> (art. 7º, I) e <em>procedimentos preliminares a contrato a pedido do titular</em> (art. 7º, V).</li>
            <li>Elaborar propostas, simulações e encaminhar a análise de financiamento — <em>execução de contrato ou procedimentos preliminares</em> (art. 7º, V) e <em>proteção do crédito</em> (art. 7º, X).</li>
            <li>Cumprir obrigações legais, regulatórias e fiscais — <em>cumprimento de obrigação legal</em> (art. 7º, II).</li>
            <li>Manter registros de acesso ao site e garantir sua segurança — <em>obrigação legal</em> e <em>legítimo interesse</em> (art. 7º, II e IX).</li>
          </ul>
          <p>Não vendemos dados pessoais e não os utilizamos para finalidades diferentes das informadas aqui.</p>

          <h3>1.4 Compartilhamento</h3>
          <p>Os dados podem ser compartilhados apenas quando necessário com: instituições financeiras e correspondentes bancários (para simulação e financiamento, inclusive em programas habitacionais), cartórios e órgãos públicos (para registro e obrigações legais), prestadores de serviço de tecnologia e hospedagem, e autoridades, quando houver determinação legal ou judicial.</p>

          <h3>1.5 Por quanto tempo guardamos</h3>
          <p>Contatos comerciais são mantidos enquanto houver interesse na negociação ou até você pedir a exclusão. Dados ligados a contratos são guardados pelos prazos exigidos em lei. Registros de acesso ao site são mantidos por 6 meses, conforme o Marco Civil da Internet.</p>

          <h3>1.6 Seus direitos</h3>
          <p>Conforme o art. 18 da LGPD, você pode, a qualquer momento e de forma gratuita: confirmar se tratamos seus dados; acessá-los; corrigir dados incompletos ou desatualizados; pedir anonimização, bloqueio ou eliminação de dados desnecessários; solicitar portabilidade; saber com quem compartilhamos; revogar o consentimento; e se opor a tratamentos realizados em desacordo com a lei. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).</p>

          <h3>1.7 Como exercer seus direitos (Encarregado)</h3>
          <p>Para qualquer solicitação sobre seus dados pessoais, fale com o Encarregado pelo tratamento de dados da Lumon pelo telefone <a href="tel:+554932234426">(49) 3223-4426</a>, pelo <a href="https://wa.me/554988194537?text=Ol%C3%A1!%20Gostaria%20de%20fazer%20uma%20solicita%C3%A7%C3%A3o%20sobre%20meus%20dados%20pessoais%20(LGPD)." target="_blank" rel="noreferrer">WhatsApp</a> ou pessoalmente no escritório, de segunda a sexta, das 8h às 18h. Responderemos no prazo previsto na LGPD.</p>

          <h3>1.8 Segurança</h3>
          <p>Adotamos medidas técnicas e administrativas razoáveis para proteger os dados contra acessos não autorizados, perda ou alteração, e limitamos o acesso às pessoas que precisam dele para atender você.</p>
        </section>

        <section id="cookies">
          <h2>2. Política de Cookies</h2>
          <p>Cookies e tecnologias semelhantes são pequenos arquivos ou registros guardados no seu navegador. Este site foi construído para funcionar com o mínimo possível deles:</p>
          <ul>
            <li><strong>Essenciais (sempre ativos):</strong> registros locais do próprio navegador que lembram se você já viu a animação de abertura e qual foi a sua escolha sobre cookies. Não identificam você e não são compartilhados.</li>
            <li><strong>Conteúdo de terceiros (opcional):</strong> os mapas de localização são fornecidos pelo Google Maps. Ao carregá-los, o Google pode receber seu endereço IP e gravar cookies próprios, conforme a <a href="https://policies.google.com/privacy?hl=pt-BR" target="_blank" rel="noreferrer">Política de Privacidade do Google</a>. Por isso, os mapas só são exibidos após você clicar em “Aceitar” ou em “Carregar mapa”.</li>
          </ul>
          <p>Não utilizamos cookies de publicidade nem ferramentas de rastreamento de navegação neste site. Você pode mudar sua escolha a qualquer momento no link “Preferências de cookies”, no rodapé do site, ou apagar os dados do site nas configurações do seu navegador.</p>
        </section>

        <section id="termos">
          <h2>3. Termos de Uso</h2>
          <ul>
            <li>Este site tem caráter informativo e de apresentação dos empreendimentos da Lumon. As informações não constituem oferta vinculante: valores, condições, unidades disponíveis e prazos devem ser confirmados com a equipe comercial e no contrato.</li>
            <li>Textos, marcas, logotipos, imagens, perspectivas, vídeos e plantas pertencem à Lumon ou a seus respectivos titulares e são protegidos pela legislação de direitos autorais e de propriedade industrial (Leis nº 9.610/1998 e 9.279/1996). Não é permitida a reprodução para fins comerciais sem autorização.</li>
            <li>Links para sites de terceiros (WhatsApp, Instagram, Google Maps) são oferecidos por conveniência; cada serviço possui seus próprios termos e políticas.</li>
            <li>Estes termos são regidos pela legislação brasileira, inclusive o Código de Defesa do Consumidor (Lei nº 8.078/1990). Fica eleito o foro da comarca de Lages/SC, ressalvado o direito do consumidor de ajuizar ação no foro de seu domicílio.</li>
          </ul>
        </section>

        <section id="informacoes">
          <h2>4. Informações sobre os empreendimentos</h2>
          <ul>
            <li>Imagens, perspectivas, vídeos e plantas são meramente ilustrativos. Móveis, objetos, revestimentos, paisagismo e acabamentos apresentados podem não fazer parte do produto entregue; prevalecem o memorial descritivo e o contrato.</li>
            <li>O valor “a partir de R$ 334.000,00” do Saphira Residence refere-se à unidade de menor metragem disponível, com vaga de garagem, e pode ser alterado sem aviso prévio, conforme disponibilidade.</li>
            <li>O financiamento, inclusive o enquadramento em programas habitacionais como o Minha Casa Minha Vida, depende de análise de crédito e das regras vigentes da instituição financeira e do programa no momento da contratação.</li>
            <li>As incorporações imobiliárias seguem a Lei nº 4.591/1964. O registro da incorporação e o memorial descritivo podem ser consultados com a equipe comercial.</li>
          </ul>
        </section>

        <p className="legal-foot">Esta política pode ser atualizada para refletir mudanças legais ou no funcionamento do site. A data da última atualização fica sempre indicada no topo da página.</p>
      </div>
    </main>
  );
}
