// Contrato padrão do Studio Magalhães (Catálogo digital, Site premium e SM OSDigital).
// Cada cláusula tem: id, título, quando entra (conforme produto e opções) e o texto,
// montado com os dados do contrato (d). O Paulo pode desligar, editar ou somar cláusulas.
// Os dados do contratado (MEI) não ficam aqui: são preenchidos uma vez em "Meus dados"
// e guardados só na conta do Paulo (Firestore config/contrato).
// Modelo feito com cuidado, mas não substitui a revisão de um advogado.
const v = (x, falta) => (String(x ?? "").trim() || falta);
const num = (x) => { const n = parseFloat(String(x ?? "").replace(/\./g, "").replace(",", ".")); return isNaN(n) ? 0 : n; };
const real = (n) => "R$ " + n.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const dinheiro = (x) => (String(x ?? "").trim() ? real(num(x)) : "R$ [VALOR]");
const osd = (d) => d.produto === "osdigital";
const plano = (d) => (d.produto === "catalogo" ? "Catálogo digital" : osd(d) ? "SM OSDigital" : "Site premium");
export const nomeProduto = (p) => (p === "premium" ? "Site premium" : p === "osdigital" ? "SM OSDigital" : "Catálogo digital");
const usaEntregadores = (d) => d.entregaModo === "entregadores" || d.entregaModo === "ambos";
/** Há valor promocional de lançamento? (valor cheio preenchido e maior que a mensalidade) */
export const temPromo = (d) => num(d.valorCheio) > num(d.valorMensal) && (parseInt(d.mesesPromo, 10) || 0) > 0;
/** Mensalidade total depois da promoção (valor cheio + adicionais). */
export function totalMensalCheio(d) { return Math.round((totalMensal(d) - num(d.valorMensal) + num(d.valorCheio)) * 100) / 100; }
const usaCorreios = (d) => d.entregaModo === "correios" || d.entregaModo === "ambos";

/** Mensalidade total = plano + adicionais. */
export function totalMensal(d) {
  if (osd(d)) return totalOSD(d, false);
  let t = num(d.valorMensal);
  if (d.pagamentoOnline) t += num(d.valorPagOnline);
  if (d.dominioProprio) t += num(d.valorDominio);
  if (d.chatIA) t += num(d.valorChat);
  t += (parseInt(d.funcExtras, 10) || 0) * num(d.valorExtra);
  if (usaEntregadores(d)) t += (parseInt(d.entExtras, 10) || 0) * num(d.valorExtra);
  return Math.round(t * 100) / 100;
}

export const CAMPOS_PADRAO = {
  produto: "catalogo",
  loja: "", siteEndereco: "",
  valorCriacao: "490,00", valorMensal: "49,90", diaVencimento: "10", formaPagamento: "Pix",
  valorCheio: "", mesesPromo: "12",
  inicio: "", prazoEntrega: "15", atualizacoesMes: "0", valorAvulsa: "89,90",
  produtosIniciais: "20", permanencia: "6", multaPermanencia: "20",
  funcIncluidos: "3", entIncluidos: "3", funcExtras: "0", entExtras: "0", valorExtra: "10,00",
  entregaModo: "entregadores",
  pagamentoOnline: false, valorPagOnline: "25,00", provedorPagamento: "Mercado Pago ou InfinitePay",
  dominioProprio: false, dominio: "", valorDominio: "20,00",
  chatIA: false, valorChat: "100,00", limiteChat: "",
  testeGratis: false, diasTeste: "21",
  carencia: "5", avisoPrevio: "30", notaFiscal: true,
  // SM OSDigital
  tecIncluidos: "3", tecTotal: "3", valorTecnico: "29,90", valorImplantacao: "490,00",
  personalizacao: false, valorPersonalizacao: "290,00",
  emailAuto: false, valorEmail: "19,90", emailGratisMeses: "0", emailLimiteDia: "50",
  testemunhas: false
};

export const CLAUSULAS = [
  {
    id: "objeto", titulo: "Objeto", fixa: true,
    texto: (d) => [
      `O presente contrato tem por objeto a prestação, pela CONTRATADA à CONTRATANTE, do serviço "${plano(d)}" para o negócio ${v(d.loja, "[NOME DO NEGÓCIO]")}, que compreende:`,
      d.produto === "catalogo"
        ? [
          `1. a disponibilização de um site do tipo catálogo, a partir de modelo próprio da CONTRATADA para o ramo da CONTRATANTE, com o nome, o logotipo, as cores e as fontes da CONTRATANTE, catálogo de produtos com categorias e carrinho que monta o pedido e o envia para o WhatsApp da CONTRATANTE;`,
          `2. o cadastro inicial, pela CONTRATADA, de até ${v(d.produtosIniciais, "[QUANTIDADE]")} produtos, com as fotos, descrições e preços fornecidos pela CONTRATANTE;`,
          `3. o acesso a uma área administrativa com senha, na qual a CONTRATANTE gerencia produtos, fotos, preços, categorias, funcionamento da loja e pedidos;`,
          `4. acesso individual à área administrativa para o dono e até ${v(d.funcIncluidos, "3")} funcionários${usaEntregadores(d) ? ` e até ${v(d.entIncluidos, "3")} entregadores` : ""}, com as permissões que o dono escolher;`,
          `5. a hospedagem do site e sua manutenção técnica enquanto este contrato estiver em vigor.`
        ].join("\n")
        : `1. a criação de um site personalizado, conforme o que for combinado entre as partes por escrito (proposta, mensagem ou e-mail), que passa a fazer parte deste contrato;\n2. o acesso a uma área administrativa com senha, quando prevista na proposta;\n3. a hospedagem do site e sua manutenção técnica enquanto este contrato estiver em vigor.`,
      `Parágrafo único. Tudo o que não estiver descrito neste contrato ou na proposta aceita pela CONTRATANTE será tratado como serviço à parte, com orçamento prévio.`
    ].join("\n")
  },
  {
    id: "naoIncluso", titulo: "O que não está incluído", fixa: true,
    texto: () => `A CONTRATADA fornece o site e o sistema descritos neste contrato. Não fazem parte deste contrato, salvo ajuste por escrito:\n1. entregadores, atendimento aos clientes, operação da loja, estoque, embalagem, postagem, emissão de notas fiscais das vendas e recebimento de pagamentos, que são de responsabilidade exclusiva da CONTRATANTE;\n2. produção de fotos, vídeos, textos publicitários ou logotipo;\n3. anúncios pagos, gestão de redes sociais ou qualquer promessa de quantidade de visitas, pedidos ou vendas;\n4. integração com sistemas de terceiros não previstos neste contrato (aplicativos de entrega, emissores fiscais, maquininhas, marketplaces).\nParágrafo único. A CONTRATADA não garante resultado financeiro, número de pedidos ou faturamento, que dependem do negócio da CONTRATANTE.`
  },
  {
    id: "teste", titulo: "Período de teste", quando: (d) => d.testeGratis,
    texto: (d) => `A CONTRATANTE terá ${v(d.diasTeste, "[DIAS]")} dias corridos de teste gratuito, contados da entrega do site. Se não quiser continuar, basta avisar a CONTRATADA por escrito (WhatsApp ou e-mail) antes do fim do teste: nada será cobrado e o site será retirado do ar, permanecendo com a CONTRATADA. Se não houver aviso, a contratação segue nos termos deste contrato a partir do dia seguinte ao fim do teste.`
  },
  {
    id: "entrega", titulo: "Prazo de entrega e materiais", fixa: true,
    texto: (d) => `A CONTRATADA entregará o site em até ${v(d.prazoEntrega, "[PRAZO]")} dias úteis contados do recebimento de todo o material necessário (logotipo, fotos, textos, lista de produtos e preços, dados de contato e funcionamento).\nParágrafo primeiro. O atraso no envio do material ou nas respostas da CONTRATANTE suspende a contagem do prazo, sem qualquer responsabilidade para a CONTRATADA.\nParágrafo segundo. A CONTRATANTE terá 5 (cinco) dias úteis após a entrega para pedir ajustes no que foi combinado. Passado esse prazo sem manifestação, o site será considerado aprovado.`
  },
  {
    id: "valores", titulo: "Valores", fixa: true,
    texto: (d) => {
      const l = [];
      let n = 1;
      if (d.produto === "premium") l.push(`${n++}. Pela criação do site, a CONTRATANTE pagará ${dinheiro(d.valorCriacao)}, em parcela única, ${d.testeGratis ? "ao fim do período de teste, se decidir continuar" : "na entrega do site"}, salvo outra forma combinada por escrito.`);
      else l.push(`${n++}. O serviço "Catálogo digital" não tem taxa de criação.`);
      if (temPromo(d)) {
        const m = parseInt(d.mesesPromo, 10);
        l.push(`${n++}. Pela hospedagem, manutenção e uso do sistema (plano "${plano(d)}"), a mensalidade é de ${dinheiro(d.valorMensal)} nos ${m} (${m === 12 ? "doze" : m}) primeiros meses de cobrança, valor promocional de lançamento. A partir do ${m + 1}º mês de cobrança, a mensalidade do plano passa a ser de ${dinheiro(d.valorCheio)}.`);
      } else l.push(`${n++}. Pela hospedagem, manutenção e uso do sistema (plano "${plano(d)}"), a mensalidade é de ${dinheiro(d.valorMensal)}.`);
      const extras = [];
      if (d.pagamentoOnline) extras.push(`pagamento online no site: ${dinheiro(d.valorPagOnline)} por mês`);
      if (d.dominioProprio) extras.push(`domínio próprio (${v(d.dominio, "[DOMÍNIO]")}): ${dinheiro(d.valorDominio)} por mês, já incluída a renovação anual do domínio enquanto este contrato estiver em vigor`);
      const fx = parseInt(d.funcExtras, 10) || 0, ex = usaEntregadores(d) ? parseInt(d.entExtras, 10) || 0 : 0;
      if (fx) extras.push(`${fx} funcionário(s) além dos incluídos: ${dinheiro(d.valorExtra)} por mês cada`);
      if (ex) extras.push(`${ex} entregador(es) além dos incluídos: ${dinheiro(d.valorExtra)} por mês cada`);
      if (d.chatIA) extras.push(`atendimento com inteligência artificial (chat): ${dinheiro(d.valorChat)} por mês${d.limiteChat ? `, com limite de ${d.limiteChat} conversas por mês; acima disso, a CONTRATADA apresentará o valor da faixa seguinte antes de cobrar` : ""}`);
      if (extras.length) l.push(`${n++}. Somam-se à mensalidade os seguintes adicionais contratados:\n${extras.map((e, i) => `   ${String.fromCharCode(97 + i)}) ${e};`).join("\n")}`);
      l.push(temPromo(d)
        ? `${n++}. A mensalidade total, com os adicionais, é de ${real(totalMensal(d))} nos ${parseInt(d.mesesPromo, 10)} primeiros meses de cobrança e de ${real(totalMensalCheio(d))} a partir de então, com vencimento todo dia ${v(d.diaVencimento, "[DIA]")}.`
        : `${n++}. A mensalidade total, com os adicionais, é de ${real(totalMensal(d))}, com vencimento todo dia ${v(d.diaVencimento, "[DIA]")}.`);
      l.push(`${n++}. Cada funcionário ou entregador além dos incluídos no plano, e cada adicional contratado depois, soma o valor correspondente à mensalidade a partir do mês seguinte ao pedido.`);
      l.push(`Parágrafo único. A primeira mensalidade vence ${d.testeGratis ? "no primeiro vencimento após o fim do período de teste" : "no primeiro vencimento após a entrega do site"}${d.inicio ? `, prevista para ${d.inicio}` : ""}.`);
      return l.join("\n");
    }
  },
  {
    id: "cobranca", titulo: "Cobrança, atraso e suspensão", fixa: true,
    texto: (d) => `A cobrança será feita pela plataforma de pagamentos Asaas, por Pix ou cartão de crédito (recorrente ou avulso), conforme a escolha da CONTRATANTE${d.formaPagamento ? ` (escolha atual: ${d.formaPagamento})` : ""}.\nParágrafo primeiro. Em caso de atraso, incidirão multa de 2% (dois por cento) sobre o valor em atraso, juros de 1% (um por cento) ao mês e correção monetária pelo IPCA.\nParágrafo segundo. Após o vencimento, haverá uma carência de ${v(d.carencia, "5")} dias, durante a qual a CONTRATANTE será avisada na área administrativa. Terminada a carência sem pagamento, o site e a área administrativa serão suspensos automaticamente: os clientes da CONTRATANTE verão apenas um aviso neutro de que o site está temporariamente indisponível, sem menção a débito, e o dono verá a tela de pagamento.\nParágrafo terceiro. O serviço é liberado automaticamente assim que o pagamento for confirmado pela plataforma.\nParágrafo quarto. A suspensão por atraso não interrompe a contagem das mensalidades nem da permanência mínima.`
  },
  {
    id: "notaFiscal", titulo: "Nota fiscal", quando: (d) => d.notaFiscal,
    texto: () => `A CONTRATADA emitirá a nota fiscal de serviço (NFS-e) dos valores recebidos, nos termos da legislação aplicável ao microempreendedor individual, enviando-a ao e-mail da CONTRATANTE.`
  },
  {
    id: "reajuste", titulo: "Reajuste", fixa: true,
    texto: (d) => temPromo(d)
      ? `Terminado o período do valor promocional de lançamento, a mensalidade do plano passa ao valor previsto na cláusula de valores, e essa mudança substitui o primeiro reajuste. Depois disso, os valores deste contrato serão reajustados a cada 12 (doze) meses pela variação acumulada do IPCA (IBGE) no período. Se a variação for negativa, os valores permanecem os mesmos.`
      : `Os valores deste contrato serão reajustados a cada 12 (doze) meses, contados do início da cobrança, pela variação acumulada do IPCA (IBGE) no período. Se a variação for negativa, os valores permanecem os mesmos.`
  },
  {
    id: "atualizacoes", titulo: "Atualizações e alterações", fixa: true,
    texto: (d) => {
      const n = parseInt(d.atualizacoesMes, 10) || 0;
      const base = n
        ? `A mensalidade inclui ${n} (${n === 2 ? "duas" : n}) atualizações por mês, não cumulativas: atualizações não utilizadas dentro do mês não se acumulam nem se transferem para os meses seguintes, nem geram desconto, crédito ou reembolso.`
        : `A mensalidade não inclui atualizações. ${d.produto === "catalogo" ? "Produtos, fotos, preços, categorias, funcionamento e equipe são alterados pela própria CONTRATANTE, na área administrativa. " : ""}Mudanças feitas pela CONTRATADA (por exemplo, cores, logotipo, fontes, nome ou textos de apresentação) são cobradas à parte, a partir de ${dinheiro(d.valorAvulsa)} por atualização.`;
      return `${base}\nParágrafo primeiro. Cada pedido de alteração conta como uma atualização. Várias mudanças simples num mesmo pedido contam como uma só; se o pedido der mais trabalho, a CONTRATADA apresentará um valor maior antes de fazer, e só fará com a concordância da CONTRATANTE.\nParágrafo segundo. Pedidos feitos em dias diferentes contam como atualizações diferentes. Se a CONTRATADA ainda não tiver começado o pedido anterior, poderá juntar o novo pedido ao anterior, sem cobrança a mais, quando as mudanças forem simples.\nParágrafo terceiro. O prazo de cada atualização é de 7 (sete) a 14 (quatorze) dias.`;
    }
  },
  {
    id: "erros", titulo: "Correção de erros", fixa: true,
    texto: () => `A correção de erros (falhas no funcionamento do que foi entregue) e o atendimento de emergências (site fora do ar por problema técnico da CONTRATADA) estão sempre incluídos, sem custo, e não contam como atualização.\nParágrafo único. Não é erro: mudança de gosto, informação errada enviada ou cadastrada pela CONTRATANTE, novo recurso ou problema causado por terceiros (por exemplo, WhatsApp, provedores de internet, do domínio ou de pagamento).`
  },
  {
    id: "permanencia", titulo: "Permanência mínima", quando: (d) => (parseInt(d.permanencia, 10) || 0) > 0,
    texto: (d) => `A CONTRATANTE se compromete a manter este contrato por, no mínimo, ${v(d.permanencia, "[MESES]")} meses, contados da primeira mensalidade${d.produto === "catalogo" ? ", já que o serviço não tem taxa de criação e o trabalho inicial (configuração, visual e cadastro de produtos) é pago ao longo das mensalidades" : ""}.\nParágrafo único. Se a CONTRATANTE encerrar o contrato antes desse prazo, sem culpa da CONTRATADA, pagará multa de ${v(d.multaPermanencia, "[PERCENTUAL]")}% (por cento) das mensalidades que faltarem para completar a permanência mínima. A multa não se aplica se o encerramento for por falha grave da CONTRATADA não corrigida no prazo da cláusula de encerramento.`
  },
  {
    id: "equipe", titulo: "Acessos da equipe", quando: (d) => d.produto === "catalogo",
    texto: (d) => `O dono indicado pela CONTRATANTE administra os acessos da equipe: cria, altera e remove o acesso de funcionários${usaEntregadores(d) ? " e entregadores" : ""} e escolhe o que cada um pode ver e fazer.\nParágrafo primeiro. O plano inclui até ${v(d.funcIncluidos, "3")} funcionários${usaEntregadores(d) ? ` e até ${v(d.entIncluidos, "3")} entregadores` : ""} com acesso ativo ao mesmo tempo. Cada acesso a mais custa ${dinheiro(d.valorExtra)} por mês.\nParágrafo segundo. A CONTRATANTE responde pelos atos praticados com os acessos que criar e deve remover imediatamente o acesso de quem deixar de trabalhar com ela.`
  },
  {
    id: "pagamentoOnline", titulo: "Pagamento online no site", quando: (d) => d.pagamentoOnline,
    texto: (d) => `Com o adicional de pagamento online, os clientes da CONTRATANTE poderão pagar pelo site por meio da conta da própria CONTRATANTE na plataforma de pagamento escolhida (${v(d.provedorPagamento, "Mercado Pago ou InfinitePay")}), conectada ao site com autorização dela.\nParágrafo primeiro. O dinheiro das vendas vai direto para a conta da CONTRATANTE. A CONTRATADA não recebe, não guarda e não intermedia esses valores, e não tem acesso a dados de cartão dos clientes.\nParágrafo segundo. As tarifas, prazos de recebimento, estornos, chargebacks e regras da plataforma de pagamento são de responsabilidade da CONTRATANTE, na relação dela com essa empresa. A CONTRATADA não responde por recusas, bloqueios ou mudanças feitas pela plataforma.\nParágrafo terceiro. A CONTRATANTE pode desconectar a conta a qualquer momento, encerrando o adicional a partir do mês seguinte.`
  },
  {
    id: "correios", titulo: "Envio pelos Correios", quando: (d) => usaCorreios(d),
    texto: () => `Quando o site calcular frete por CEP (Correios ou transportadoras), o valor exibido é uma estimativa obtida de serviços de terceiros e pode variar no momento da postagem.\nParágrafo único. A embalagem, a postagem, a etiqueta, o envio do código de rastreio e a relação com os Correios ou transportadoras são de responsabilidade da CONTRATANTE, assim como eventuais diferenças de frete, extravios e devoluções.`
  },
  {
    id: "deveresCliente", titulo: "Responsabilidades da CONTRATANTE", fixa: true,
    texto: () => `Cabe à CONTRATANTE:\n1. fornecer informações verdadeiras e manter atualizados no site os preços, produtos, disponibilidade, horários, áreas, taxas e formas de entrega;\n2. ter direito de uso sobre logotipos, fotos, textos e marcas que enviar, inclusive fotos feitas por terceiros, respondendo sozinha por qualquer reclamação sobre esse material;\n3. cumprir as leis que valem para o seu negócio, inclusive o Código de Defesa do Consumidor nas vendas aos seus clientes, as regras sanitárias e as obrigações fiscais;\n4. atender os pedidos e os clientes, combinar e receber os pagamentos e fazer as entregas;\n5. guardar em sigilo as senhas e PINs da área administrativa, respondendo pelo que for feito com eles, e avisar a CONTRATADA se suspeitar de uso indevido;\n6. pagar os valores nos vencimentos.`
  },
  {
    id: "deveresStudio", titulo: "Responsabilidades da CONTRATADA", fixa: true,
    texto: () => `Cabe à CONTRATADA:\n1. entregar e manter o site funcionando conforme este contrato, com cuidado técnico e medidas de segurança adequadas;\n2. atender a CONTRATANTE por WhatsApp ou e-mail em dias úteis, em horário comercial, e com prioridade nos casos de site fora do ar;\n3. corrigir os erros, conforme a cláusula de correção de erros;\n4. manter sigilo sobre as informações da CONTRATANTE, conforme a cláusula de confidencialidade.`
  },
  {
    id: "pedidos", titulo: "Pedidos dos clientes da CONTRATANTE", fixa: true,
    texto: (d) => `O site monta o pedido do cliente e o encaminha para o WhatsApp da CONTRATANTE${d.pagamentoOnline ? " e, quando houver pagamento online, para a conta da CONTRATANTE na plataforma de pagamento" : ""}. A CONTRATADA não participa da venda.\nParágrafo único. Os números exibidos na área administrativa (quantidade e valor de pedidos) referem-se aos pedidos enviados pelos clientes e não representam valores efetivamente recebidos pela CONTRATANTE.`
  },
  {
    id: "disponibilidade", titulo: "Funcionamento e serviços de terceiros", fixa: true,
    texto: () => `O site depende de serviços de terceiros (hospedagem, registro de domínio, internet, WhatsApp, plataformas de pagamento e de frete, navegadores e aparelhos dos usuários). A CONTRATADA fará o possível para manter o site disponível, mas não pode garantir funcionamento ininterrupto, e não responde por falhas, mudanças ou interrupções causadas por esses terceiros ou por caso fortuito e força maior.\nParágrafo único. Paradas programadas para manutenção serão feitas, sempre que possível, em horário de menor movimento e com aviso prévio.`
  },
  {
    id: "limite", titulo: "Limite de responsabilidade", fixa: true,
    texto: () => `A responsabilidade da CONTRATADA por qualquer dano ligado a este contrato fica limitada ao valor total pago pela CONTRATANTE nos 12 (doze) meses anteriores ao fato, e não inclui lucros cessantes, perda de vendas ou danos indiretos, salvo em caso de dolo ou culpa grave.\nParágrafo único. Esta limitação vale na medida em que a lei permitir; se a CONTRATANTE for considerada consumidora, prevalecem as regras do Código de Defesa do Consumidor.`
  },
  {
    id: "propriedade", titulo: "Propriedade intelectual", fixa: true,
    texto: (d) => `O código, o sistema, os modelos, os componentes visuais e as animações desenvolvidos pela CONTRATADA continuam sendo de propriedade da CONTRATADA, que concede à CONTRATANTE o direito de uso do site enquanto este contrato estiver em vigor e em dia.\nParágrafo primeiro. O conteúdo enviado pela CONTRATANTE (logotipo, marca, fotos, textos, produtos e preços) continua sendo da CONTRATANTE.\n${d.produto === "catalogo" ? "Parágrafo segundo. O Catálogo digital é um modelo usado por vários clientes. A personalização (nome, logotipo, cores, conteúdo) é exclusiva da CONTRATANTE, mas a estrutura do modelo não é." : "Parágrafo segundo. A transferência do código do site personalizado, se a CONTRATANTE quiser, depende de acordo e orçamento à parte."}`
  },
  {
    id: "dominio", titulo: "Endereço do site e domínio", fixa: true,
    texto: (d) => d.dominioProprio
      ? `O domínio ${v(d.dominio, "[DOMÍNIO]")} será registrado em nome da CONTRATANTE (CPF ou CNPJ), com a CONTRATADA como responsável técnica enquanto este contrato estiver em vigor. Ao fim do contrato, a CONTRATADA entregará à CONTRATANTE o controle do domínio, desde que não haja valores em aberto.`
      : `O site ficará num endereço da CONTRATADA (por exemplo, ${v(d.siteEndereco, "nomedaloja.sitesm.com.br")}), que pertence à CONTRATADA e deixa de funcionar ao fim do contrato. Se a CONTRATANTE quiser domínio próprio, poderá contratá-lo a qualquer momento.`
  },
  {
    id: "portfolio", titulo: "Uso no portfólio", fixa: true,
    texto: () => `A CONTRATANTE autoriza o STUDIO MAGALHÃES a divulgar o site desenvolvido como parte de seu portfólio, durante a vigência deste contrato e após o seu término, incluindo imagens de tela, vídeos de navegação, link para o site, nome e marca da CONTRATANTE e descrição do trabalho, no site studiomagalhaes.com.br/negocios (inclusive como amostra navegável), em redes sociais e em propostas comerciais. A divulgação não incluirá dados pessoais de clientes da CONTRATANTE nem informações que ela indique como confidenciais, e eventual amostra navegável não processará pedidos reais.`
  },
  {
    id: "lgpd", titulo: "Proteção de dados (LGPD)", fixa: true,
    texto: () => `Em relação aos dados pessoais dos clientes da CONTRATANTE que passarem pelo site (como nome, telefone e endereço de entrega), a CONTRATANTE é a controladora e a CONTRATADA é a operadora, nos termos da Lei 13.709/2018 (LGPD).\nParágrafo primeiro. A CONTRATADA tratará esses dados apenas para prestar o serviço deste contrato, seguindo as instruções da CONTRATANTE, com medidas de segurança adequadas, e avisará a CONTRATANTE sobre qualquer incidente de segurança que possa afetá-los.\nParágrafo segundo. A CONTRATANTE é responsável por informar seus clientes sobre o uso dos dados e por atender aos pedidos deles.\nParágrafo terceiro. Ao fim do contrato, a CONTRATADA devolverá à CONTRATANTE, se pedido, uma cópia dos dados em planilha e depois os apagará, salvo o que a lei obrigar a guardar.`
  },
  {
    id: "chat", titulo: "Atendimento com inteligência artificial", quando: (d) => d.chatIA,
    texto: () => `O chat com inteligência artificial responde com base nas informações cadastradas pela CONTRATANTE e pode cometer erros. A CONTRATANTE deve manter essas informações corretas e conferir os pedidos e combinados importantes diretamente com o cliente.\nParágrafo único. A CONTRATADA não responde por respostas geradas a partir de informações incompletas ou desatualizadas, nem por mudanças nos serviços de inteligência artificial de terceiros.`
  },
  {
    id: "sigilo", titulo: "Confidencialidade", fixa: true,
    texto: () => `As partes manterão em sigilo as informações uma da outra a que tiverem acesso por causa deste contrato (dados de clientes, vendas, senhas e estratégias), durante a vigência e por 2 (dois) anos após o seu fim, salvo obrigação legal ou ordem judicial.`
  },
  {
    id: "vigencia", titulo: "Vigência e encerramento", fixa: true,
    texto: (d) => `Este contrato vale por prazo indeterminado a partir da assinatura${(parseInt(d.permanencia, 10) || 0) > 0 ? ", respeitada a permanência mínima" : ""}.\nParágrafo primeiro. Qualquer das partes pode encerrá-lo avisando a outra por escrito com ${v(d.avisoPrevio, "[DIAS]")} dias de antecedência.\nParágrafo segundo. Qualquer das partes pode encerrá-lo de imediato se a outra descumprir este contrato e não corrigir o problema em até 10 (dez) dias após ser avisada por escrito.\nParágrafo terceiro. No encerramento: os valores em aberto continuam devidos; o site e a área administrativa saem do ar; a CONTRATADA entrega, se pedido em até 30 (trinta) dias, uma cópia em planilha dos produtos e pedidos cadastrados; e vale o que está na cláusula do domínio.`
  },
  {
    id: "comunicacao", titulo: "Comunicação entre as partes", fixa: true,
    texto: () => `As mensagens por WhatsApp e e-mail para os contatos indicados neste contrato valem como comunicação oficial entre as partes, inclusive para avisos, pedidos de alteração e aprovações. Cada parte deve avisar a outra se mudar de contato.`
  },
  {
    id: "assinatura", titulo: "Assinatura eletrônica", fixa: true,
    texto: () => `As partes reconhecem como válida a assinatura deste contrato por meio eletrônico, inclusive pela plataforma gov.br, nos termos da Medida Provisória 2.200-2/2001 e da Lei 14.063/2020, com a mesma validade de um contrato assinado em papel.\nParágrafo único. Assinado eletronicamente com integridade conferida pelo provedor de assinatura, este contrato dispensa a assinatura de testemunhas para valer como título executivo, conforme o Código de Processo Civil, na redação dada pela Lei 14.620/2023.`
  },
  {
    id: "gerais", titulo: "Disposições gerais", fixa: true,
    texto: () => `1. A tolerância de uma parte com o descumprimento da outra não significa renúncia nem alteração deste contrato.\n2. Se alguma cláusula for considerada inválida, as demais continuam valendo.\n3. Alterações neste contrato só valem se combinadas por escrito.\n4. Este contrato não cria vínculo de emprego, sociedade ou representação entre as partes.`
  },
  {
    id: "foro", titulo: "Foro", fixa: true,
    texto: (d) => `Fica eleito o foro da comarca de ${v(d.cidadeForo, "Niterói/RJ")} para resolver qualquer questão sobre este contrato. Se a CONTRATANTE for considerada consumidora, ela poderá optar pelo foro do seu domicílio.`
  }
];

// ======================================================================
// SM OSDigital (ordem de serviço digital, licença de uso por mensalidade)
// As cláusulas do site continuam iguais; aqui entram as versões do SM OSDigital,
// usadas quando o produto é "osdigital", e as cláusulas que só existem nele.
// ======================================================================
const tecExtras = (d) => Math.max(0, (parseInt(d.tecTotal, 10) || 0) - (parseInt(d.tecIncluidos, 10) || 0));
const mesesEmailGratis = (d) => (d.emailAuto ? parseInt(d.emailGratisMeses, 10) || 0 : 0);
/** Mensalidade do SM OSDigital. comEmail = true: valor depois da isenção do e-mail (se houver). */
function totalOSD(d, comEmail) {
  let t = num(d.valorMensal) + tecExtras(d) * num(d.valorTecnico);
  if (d.emailAuto && (comEmail || !mesesEmailGratis(d))) t += num(d.valorEmail);
  return Math.round(t * 100) / 100;
}
export const totalDepoisIsencao = (d) => (osd(d) ? totalOSD(d, true) : totalMensal(d));
export const mesesIsencaoEmail = mesesEmailGratis;

const OSD = {
  objeto: (d) => `O presente contrato tem por objeto a licença de uso, pela CONTRATANTE, do sistema "SM OSDigital", de propriedade da CONTRATADA, para a empresa ${v(d.loja, "[NOME DA EMPRESA]")}, que compreende:
1. o acesso ao sistema de ordem de serviço digital, pelo aplicativo e pelo navegador (os.sitesm.com.br), para o responsável, o escritório e os técnicos da CONTRATANTE, com: chamados e rota dos técnicos; preenchimento da ordem de serviço com laudo, material, fotos e assinatura do cliente, inclusive sem internet; baixa das ordens de serviço; pedidos de orçamento; preventivas; cadastro de clientes e equipamentos (com etiqueta de QR code); relatórios; e envio do link da ordem de serviço ao cliente;
2. o uso por até ${v(d.tecIncluidos, "3")} técnicos com acesso ativo ao mesmo tempo, além do responsável e da equipe do escritório;
3. a implantação descrita neste contrato;
4. a hospedagem dos dados e a manutenção técnica do sistema enquanto este contrato estiver em vigor.
Parágrafo único. O que não estiver descrito neste contrato ou na proposta aceita pela CONTRATANTE será tratado como serviço à parte, com orçamento prévio.`,

  naoIncluso: () => `A CONTRATADA fornece o sistema descrito neste contrato. Não fazem parte deste contrato, salvo ajuste por escrito:
1. os técnicos e os serviços que a CONTRATANTE presta aos clientes dela, inclusive materiais, garantia dos serviços, orçamentos, cobrança e notas fiscais desses serviços, que são de responsabilidade exclusiva da CONTRATANTE;
2. aparelhos celulares, tablets, computadores, impressoras, etiquetas e planos de internet;
3. integração com sistemas de terceiros não previstos neste contrato (sistemas de gestão, emissores fiscais, bancos);
4. digitação de dados antigos além da importação da planilha prevista na implantação.
Parágrafo único. A CONTRATADA não garante aumento de produtividade, de faturamento ou de quantidade de serviços, que dependem da operação da CONTRATANTE.`,

  teste: (d) => `A CONTRATANTE terá ${v(d.diasTeste, "[DIAS]")} dias corridos de teste gratuito, contados da liberação do acesso. Se não quiser continuar, basta avisar a CONTRATADA por escrito (WhatsApp ou e-mail) antes do fim do teste: nada será cobrado, o acesso será encerrado e os dados do teste serão apagados. Se não houver aviso, a contratação segue nos termos deste contrato a partir do dia seguinte ao fim do teste.`,

  valores: (d) => {
    const l = []; let n = 1;
    const tec = v(d.tecIncluidos, "3");
    l.push(`${n++}. Pela implantação, a CONTRATANTE pagará ${dinheiro(d.valorImplantacao)}, em parcela única, ${d.testeGratis ? "ao fim do período de teste, se decidir continuar" : "na liberação do acesso"}, salvo outra forma combinada por escrito.`);
    if (temPromo(d)) {
      const m = parseInt(d.mesesPromo, 10);
      l.push(`${n++}. Pela licença de uso, hospedagem e manutenção do sistema (plano "SM OSDigital", com até ${tec} técnicos), a mensalidade é de ${dinheiro(d.valorMensal)} nos ${m} primeiros meses de cobrança, valor promocional de lançamento, e de ${dinheiro(d.valorCheio)} a partir do ${m + 1}º mês de cobrança.`);
    } else l.push(`${n++}. Pela licença de uso, hospedagem e manutenção do sistema (plano "SM OSDigital", com até ${tec} técnicos), a mensalidade é de ${dinheiro(d.valorMensal)}.`);
    const ex = tecExtras(d);
    l.push(`${n++}. Cada técnico com acesso ativo além dos ${tec} incluídos custa ${dinheiro(d.valorTecnico)} por mês. Na assinatura deste contrato, a CONTRATANTE informa ${v(d.tecTotal, "[QUANTIDADE]")} técnicos${ex ? `, ou seja, ${ex} além dos incluídos (${real(ex * num(d.valorTecnico))} por mês)` : ""}. O responsável e a equipe do escritório não contam como técnicos.`);
    if (d.emailAuto) {
      const g = mesesEmailGratis(d);
      l.push(`${n++}. Adicional de e-mail automático: ${dinheiro(d.valorEmail)} por mês${g ? `, com isenção nos ${g} (${g === 12 ? "doze" : g}) primeiros meses de cobrança; a partir do ${g + 1}º mês de cobrança, o valor passa a ser cobrado` : ""}.`);
    }
    if (d.personalizacao) l.push(`${n++}. Pela personalização do sistema com o logotipo e as cores da CONTRATANTE, ${dinheiro(d.valorPersonalizacao)}, em parcela única.`);
    const g = mesesEmailGratis(d);
    l.push(g
      ? `${n++}. A mensalidade total é de ${real(totalMensal(d))} nos ${g} primeiros meses de cobrança e de ${real(totalOSD(d, true))} depois disso${temPromo(d) ? " (antes do fim do valor promocional)" : ""}, com vencimento todo dia ${v(d.diaVencimento, "[DIA]")}.`
      : `${n++}. A mensalidade total é de ${real(totalMensal(d))}, com vencimento todo dia ${v(d.diaVencimento, "[DIA]")}.`);
    l.push(`${n++}. A quantidade de técnicos é a de técnicos com acesso ativo no sistema. Quando o responsável aprova ou bloqueia técnicos, a mensalidade é ajustada automaticamente a partir da cobrança seguinte.`);
    l.push(`Parágrafo único. A primeira mensalidade vence ${d.testeGratis ? "no primeiro vencimento após o fim do período de teste" : "no primeiro vencimento após a liberação do acesso"}${d.inicio ? `, previsto para ${d.inicio}` : ""}.`);
    return l.join("\n");
  },

  cobranca: (d) => `A cobrança será feita pela plataforma de pagamentos Asaas, por Pix, boleto ou cartão de crédito, conforme a escolha da CONTRATANTE${d.formaPagamento ? ` (escolha atual: ${d.formaPagamento})` : ""}.
Parágrafo primeiro. Em caso de atraso, incidirão multa de 2% (dois por cento) sobre o valor em atraso, juros de 1% (um por cento) ao mês e correção monetária pelo IPCA.
Parágrafo segundo. Após o vencimento, haverá uma carência de ${v(d.carencia, "5")} dias, durante a qual o responsável será avisado no sistema. Terminada a carência sem pagamento, o acesso será suspenso automaticamente: a equipe verá apenas um aviso de acesso indisponível, sem menção a débito, e o responsável verá a tela de pagamento. Os dados continuam guardados durante a suspensão.
Parágrafo terceiro. O acesso é liberado automaticamente assim que o pagamento for confirmado pela plataforma.
Parágrafo quarto. A suspensão por atraso não interrompe a contagem das mensalidades nem da permanência mínima.`,

  atualizacoes: (d) => `O SM OSDigital é um sistema usado por várias empresas. As melhorias e os recursos novos que a CONTRATADA lançar para todos os clientes estão incluídos na mensalidade, sem custo.
Parágrafo primeiro. Clientes, equipamentos, equipe, preventivas e ordens de serviço são cadastrados e alterados pela própria CONTRATANTE no sistema.
Parágrafo segundo. Recursos feitos só para a CONTRATANTE (relatórios específicos, campos novos, integrações) e mudanças na personalização são orçados à parte, a partir de ${dinheiro(d.valorAvulsa)}, e só são feitos com a concordância da CONTRATANTE, no prazo combinado no orçamento.
Parágrafo terceiro. O aplicativo é atualizado pela CONTRATADA. Algumas atualizações podem ser obrigatórias para continuar usando o sistema.`,

  erros: () => `A correção de erros (falhas no funcionamento do sistema) e o atendimento de emergências (sistema fora do ar por problema técnico da CONTRATADA) estão sempre incluídos, sem custo.
Parágrafo único. Não é erro: mudança de gosto, informação errada cadastrada pela CONTRATANTE ou por sua equipe, novo recurso, ou problema causado por terceiros (por exemplo, aparelhos, provedores de internet, de e-mail ou de pagamento).`,

  equipe: (d) => `O responsável indicado pela CONTRATANTE administra os acessos da equipe: convida, aprova, altera e bloqueia o acesso do escritório e dos técnicos e escolhe o que cada um pode ver e fazer. Ninguém entra no sistema sem convite e aprovação.
Parágrafo primeiro. O plano inclui até ${v(d.tecIncluidos, "3")} técnicos com acesso ativo ao mesmo tempo. Cada técnico a mais custa ${dinheiro(d.valorTecnico)} por mês.
Parágrafo segundo. A CONTRATANTE responde pelos atos praticados com os acessos que criar e deve bloquear imediatamente o acesso de quem deixar de trabalhar com ela.`,

  deveresCliente: () => `Cabe à CONTRATANTE:
1. cadastrar informações verdadeiras sobre seus clientes, equipamentos e serviços;
2. ter base legal e, quando necessário, autorização para cadastrar dados pessoais de seus clientes e de sua equipe, tirar e guardar fotos dos locais atendidos e colher a assinatura de quem acompanhar o serviço;
3. cumprir as leis que valem para o seu negócio, inclusive o Código de Defesa do Consumidor nos serviços aos seus clientes e as obrigações fiscais;
4. orientar a equipe a usar o sistema e a enviar as ordens de serviço feitas sem internet assim que houver conexão;
5. guardar em sigilo as senhas, respondendo pelo que for feito com elas, e avisar a CONTRATADA se suspeitar de uso indevido;
6. baixar e guardar os relatórios que precisar manter por mais tempo do que o previsto na cláusula de guarda de dados;
7. pagar os valores nos vencimentos.`,

  deveresStudio: () => `Cabe à CONTRATADA:
1. manter o sistema funcionando conforme este contrato, com cuidado técnico e medidas de segurança adequadas;
2. atender a CONTRATANTE por WhatsApp ou e-mail em dias úteis, em horário comercial, com prioridade nos casos de sistema fora do ar;
3. corrigir os erros, conforme a cláusula de correção de erros;
4. avisar no sistema, com 30 (trinta) e 7 (sete) dias de antecedência, antes de apagar fotos ou dados pelos prazos da cláusula de guarda de dados;
5. manter sigilo sobre as informações da CONTRATANTE, conforme a cláusula de confidencialidade.`,

  disponibilidade: () => `O sistema depende de serviços de terceiros (hospedagem, internet, provedores de e-mail e de pagamento, navegadores e aparelhos dos usuários). A CONTRATADA fará o possível para manter o sistema disponível, mas não pode garantir funcionamento ininterrupto e não responde por falhas, mudanças ou interrupções causadas por esses terceiros ou por caso fortuito e força maior.
Parágrafo primeiro. O aplicativo funciona sem internet e envia as informações quando a conexão volta. O que ainda não foi enviado fica só no aparelho e pode se perder se o aparelho for perdido ou formatado, ou se o aplicativo for desinstalado antes do envio.
Parágrafo segundo. Paradas programadas para manutenção serão feitas, sempre que possível, em horário de menor movimento e com aviso prévio.`,

  propriedade: () => `O código, o sistema, o aplicativo, os modelos e os componentes visuais desenvolvidos pela CONTRATADA continuam sendo de propriedade da CONTRATADA, que concede à CONTRATANTE uma licença de uso não exclusiva e intransferível enquanto este contrato estiver em vigor.
Parágrafo primeiro. Os dados cadastrados pela CONTRATANTE (clientes, equipamentos, ordens de serviço, fotos e relatórios) continuam sendo da CONTRATANTE, que pode baixá-los a qualquer momento pelo próprio sistema.
Parágrafo segundo. A personalização (logotipo e cores), quando contratada, usa a marca da CONTRATANTE, mas a estrutura do sistema continua sendo da CONTRATADA e é usada por outras empresas.`,

  portfolio: () => `A CONTRATANTE autoriza o STUDIO MAGALHÃES a divulgar o uso do sistema SM OSDigital pela CONTRATANTE como parte de seu portfólio, durante a vigência deste contrato e após o seu término, incluindo imagens de tela, vídeos de navegação, nome e marca da CONTRATANTE e descrição do trabalho, no site studiomagalhaes.com.br/negocios (inclusive como amostra navegável), em redes sociais e em propostas comerciais. A divulgação não incluirá dados pessoais de clientes da CONTRATANTE nem informações que ela indique como confidenciais: imagens de tela e amostras usarão apenas dados de exemplo.`,

  lgpd: () => `Em relação aos dados pessoais cadastrados no sistema pela CONTRATANTE e por sua equipe (como nomes, telefones, e-mails e endereços de clientes, fotos dos locais atendidos, assinaturas e a localização aproximada do técnico ao marcar a chegada), a CONTRATANTE é a controladora e a CONTRATADA é a operadora, nos termos da Lei 13.709/2018 (LGPD).
Parágrafo primeiro. A CONTRATADA tratará esses dados apenas para prestar o serviço deste contrato, seguindo as instruções da CONTRATANTE, com medidas de segurança adequadas, e avisará a CONTRATANTE sobre qualquer incidente de segurança que possa afetá-los.
Parágrafo segundo. A CONTRATANTE é responsável por informar seus clientes e sua equipe sobre o uso dos dados e por atender aos pedidos deles.
Parágrafo terceiro. Os prazos de guarda e a exclusão dos dados, inclusive ao fim do contrato, seguem a cláusula de guarda de dados, salvo o que a lei obrigar a guardar.`,

  sigilo: () => `As partes manterão em sigilo as informações uma da outra a que tiverem acesso por causa deste contrato (dados de clientes, serviços, preços, senhas e estratégias), durante a vigência e por 2 (dois) anos após o seu fim, salvo obrigação legal ou ordem judicial.`,

  vigencia: (d) => `Este contrato vale por prazo indeterminado a partir da assinatura${(parseInt(d.permanencia, 10) || 0) > 0 ? ", respeitada a permanência mínima" : ""}.
Parágrafo primeiro. Qualquer das partes pode encerrá-lo avisando a outra por escrito com ${v(d.avisoPrevio, "[DIAS]")} dias de antecedência.
Parágrafo segundo. Qualquer das partes pode encerrá-lo de imediato se a outra descumprir este contrato e não corrigir o problema em até 10 (dez) dias após ser avisada por escrito.
Parágrafo terceiro. No encerramento: os valores em aberto continuam devidos; o acesso da equipe é encerrado; e o responsável terá 90 (noventa) dias para baixar os dados pelo próprio sistema, conforme a cláusula de guarda de dados.`
};
for (const cl of CLAUSULAS) {
  if (!OSD[cl.id]) continue;
  const doSite = cl.texto;
  cl.texto = (d) => (osd(d) ? OSD[cl.id](d) : doSite(d));
}
// Cláusulas do site que não valem para o SM OSDigital.
for (const id of ["entrega", "pedidos", "dominio", "pagamentoOnline", "correios", "chat"]) {
  const cl = CLAUSULAS.find((c) => c.id === id);
  if (!cl) continue;
  const q = cl.quando;
  cl.quando = (d) => !osd(d) && (!q || q(d));
}
{ const eq = CLAUSULAS.find((c) => c.id === "equipe"); if (eq) eq.quando = (d) => d.produto === "catalogo" || osd(d); }

// Cláusulas só do SM OSDigital, cada uma na sua posição.
function inserirDepois(id, cl) { const i = CLAUSULAS.findIndex((c) => c.id === id); CLAUSULAS.splice(i < 0 ? CLAUSULAS.length : i + 1, 0, cl); }
inserirDepois("teste", {
  id: "implantacao", titulo: "Implantação", quando: osd,
  texto: (d) => `A CONTRATADA fará a implantação em até ${v(d.prazoEntrega, "[PRAZO]")} dias úteis contados do recebimento das informações necessárias, compreendendo: a criação da conta da empresa e do acesso do responsável; a importação da planilha de clientes fornecida pela CONTRATANTE (nome, endereço, contato, telefone, e-mail e equipamentos); a numeração das ordens de serviço a partir do número indicado pela CONTRATANTE; e uma apresentação do uso do sistema para a equipe, a distância.
Parágrafo primeiro. O atraso no envio das informações ou nas respostas da CONTRATANTE suspende a contagem do prazo.
Parágrafo segundo. A CONTRATANTE terá 5 (cinco) dias úteis após a liberação do acesso para pedir ajustes no que foi combinado. Passado esse prazo sem manifestação, a implantação será considerada aprovada.`
});
inserirDepois("equipe", {
  id: "emailsAuto", titulo: "E-mail automático (adicional)", quando: (d) => osd(d) && d.emailAuto,
  texto: (d) => {
    const lim = parseInt(d.emailLimiteDia, 10) || 50;
    return `Com o adicional de e-mail automático, o sistema envia, em nome da CONTRATANTE (remetente noreply@sitesm.com.br, com as respostas direcionadas ao e-mail do escritório indicado pela CONTRATANTE): a ordem de serviço ao cliente quando o escritório dá a baixa; e, no início de cada mês, o resumo do mês anterior para cada cliente cadastrado com e-mail e, para o escritório, a lista separada por cliente.
Parágrafo primeiro. O envio é limitado a ${lim}${lim === 50 ? " (cinquenta)" : ""} e-mails por dia. O que passar desse limite é enviado nos dias seguintes.
Parágrafo segundo. A CONTRATANTE é responsável pelos endereços de e-mail cadastrados e por ter a autorização dos seus clientes para enviar esses e-mails. O cadastro do e-mail dos clientes faz parte do plano; o envio só acontece com o adicional contratado.
Parágrafo terceiro. A entrega depende dos provedores de e-mail dos destinatários. A CONTRATADA não responde por mensagens classificadas como spam, recusadas ou não lidas.`;
  }
});
inserirDepois("propriedade", {
  id: "enderecoApp", titulo: "Endereço do sistema", quando: osd,
  texto: () => `O sistema fica no endereço os.sitesm.com.br e no aplicativo SM OSDigital, que pertencem à CONTRATADA. Ao fim do contrato, o acesso é encerrado conforme a cláusula de guarda de dados.`
});
inserirDepois("portfolio", {
  id: "guardaDados", titulo: "Guarda dos dados, fotos e relatórios", quando: osd,
  texto: () => `A CONTRATADA guardará os dados do sistema pelos seguintes prazos:
1. fotos das ordens de serviço: 2 (dois) anos, contados do envio de cada foto;
2. dados das ordens de serviço (o que foi pedido, laudo, material, assinatura, horários, orçamentos e anotações): 5 (cinco) anos, contados da data da ordem de serviço;
3. cadastros de clientes, equipamentos e equipe: enquanto este contrato estiver em vigor.
Parágrafo primeiro. Terminados esses prazos, as fotos e os dados são apagados automaticamente e não podem ser recuperados. O sistema avisa o responsável com 30 (trinta) e 7 (sete) dias de antecedência.
Parágrafo segundo. A qualquer momento, a CONTRATANTE pode baixar pelo próprio sistema o relatório completo de um mês ou de um ano, com a planilha de todas as ordens de serviço, o relatório e as fotos numeradas por ordem de serviço (por exemplo, "OS 4104 · Foto 2"). Cabe à CONTRATANTE baixar e guardar o que precisar manter por mais tempo.
Parágrafo terceiro. Encerrado este contrato, por qualquer motivo, o responsável terá 90 (noventa) dias para baixar os dados pelo próprio sistema. Depois desse prazo, todos os dados da CONTRATANTE no SM OSDigital serão apagados, salvo o que a lei obrigar a guardar.`
});
