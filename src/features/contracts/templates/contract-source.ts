import {
  field,
  listItem as item,
  paragraph as p,
  text,
} from './contract-content-model'
import type {
  ClauseBlock,
  ClausePart,
  ContractClause,
} from './contract-content-model'

export const contractOpening: readonly ClauseBlock[] = [
  p(
    '',
    text(
      'Pelo presente instrumento particular, as partes abaixo qualificadas celebram o presente INSTRUMENTO PARTICULAR DE CONTRATAÇÃO DE CRÉDITO IMOBILIÁRIO, PRESTAÇÃO DE SERVIÇOS E PROMESSA DE COMPRA E VENDA DE IMÓVEL, mediante as cláusulas e condições seguintes.',
    ),
  ),
  p(
    '',
    text('CONTRATO Nº '),
    field('contractNumber'),
    text(' — DATA DE CELEBRAÇÃO: '),
    field('contractDate', 'date'),
  ),
  p(
    'I —',
    text(
      `CONTRATADA / CONCEDENTE DO CRÉDITO: CREDSUL NEGOCIOS EMP. LTDA, pessoa jurídica de direito privado, inscrita no CNPJ sob nº 04.183.863/0001-00, com sede na AV. BRASIL, 4312, 4312, SALA 18, CENTRO, MARINGA, CEP 87013-934, neste ato representada por seu representante legal, doravante denominada CONTRATADA.`,
    ),
  ),
  p(
    'II —',
    text('CONTRATANTE / ADQUIRENTE: '),
    field('clientName'),
    text(', nacionalidade '),
    field('clientNationality'),
    text(', estado civil '),
    field('clientMaritalStatus'),
    text(', profissão '),
    field('clientProfession'),
    text(', portador do CPF nº '),
    field('clientCpf'),
    text(', RG nº '),
    field('clientGeneralRegistry'),
    text(' '),
    field('clientIssuer'),
    text(', residente e domiciliado em '),
    field('clientAddress'),
    text(', telefone '),
    field('clientPhone'),
    text(', e-mail '),
    field('clientEmail'),
    text(', doravante denominado CONTRATANTE.'),
  ),
  p(
    'III —',
    text('PROMITENTE VENDEDOR: '),
    field('sellerName'),
    text(', nacionalidade '),
    field('sellerNationality'),
    text(', estado civil '),
    field('sellerMaritalStatus'),
    text(', profissão/atividade '),
    field('sellerProfession'),
    text(', inscrito no CPF/CNPJ sob nº '),
    field('sellerCpfCnpj'),
    text(', RG/documento nº '),
    field('sellerGeneralRegistry'),
    text(', residente e domiciliado em '),
    field('sellerAddress'),
    text(', representante legal, se aplicável: '),
    field('sellerRepresentative'),
    text(', telefone '),
    field('sellerPhone'),
    text(', e-mail '),
    field('sellerEmail'),
    text(', doravante denominado VENDEDOR. Cônjuge ou companheiro(a), quando aplicável: '),
    field('sellerSpouseName'),
    text(', CPF nº '),
    field('sellerSpouseCpf'),
    text('.'),
  ),
  p(
    '',
    text(
      'A CONTRATADA, o CONTRATANTE e o VENDEDOR, em conjunto denominados PARTES, resolvem celebrar o presente instrumento.',
    ),
  ),
]

export const entryServices = [
  'Análise e validação cadastral;',
  'Análise de crédito;',
  'Simulação e estruturação da operação;',
  'Planejamento da entrada;',
  'Análise de utilização do FGTS, quando aplicável;',
  'Orientação documental;',
  'Conferência da documentação;',
  'Análise preliminar do imóvel;',
  'Acompanhamento da avaliação do imóvel;',
  'Acompanhamento das etapas de aprovação;',
  'Orientação quanto às providências relativas ao ITBI;',
  'Orientação quanto aos procedimentos cartorários;',
  'Elaboração, organização e acompanhamento da documentação contratual;',
  'Acompanhamento da formalização da operação;',
  'Intermediação imobiliária, quando aplicável;',
  'Corretagem imobiliária, quando aplicável;',
  'Acompanhamento da operação até o cumprimento das condições necessárias à liberação do crédito;',
  'Suporte ao CONTRATANTE durante a execução da operação.',
] as const

export const operationSummaryText = {
  primaryObject: [
    text('Formalização da promessa de concessão e liberação de crédito imobiliário no valor de '),
    field('creditAmount', 'currency'),
    text(', condicionada ao cumprimento integral das etapas, obrigações e requisitos previstos neste contrato.'),
  ] as const satisfies readonly ClausePart[],
  contractorResponsibility: [
    text('A CONTRATADA assume a obrigação contratual de conceder e liberar o crédito imobiliário de '),
    field('creditAmount', 'currency'),
    text(' ao CONTRATANTE após o cumprimento integral das condições estabelecidas neste instrumento.'),
  ] as const satisfies readonly ClausePart[],
}

export const entryDeclarationText = {
  title: 'DECLARAÇÃO SOBRE A ENTRADA:',
  paragraphs: [
    [
      text('O CONTRATANTE declara estar ciente de que o valor de '),
      field('entryAmount', 'currency'),
      text(' corresponde à entrada inicialmente estabelecida para a operação imobiliária e que, dentro desse valor, encontram-se contemplados os serviços de assessoria, acompanhamento, intermediação e corretagem, quando aplicável.'),
    ],
    [
      text('O pagamento da entrada não substitui o valor do crédito de '),
      field('creditAmount', 'currency'),
      text(', que constitui obrigação de concessão e liberação da CONTRATADA, observadas as condições estabelecidas neste instrumento.'),
    ],
  ] as const,
}

export const clauseSevenServices = [
  ['I', 'análise e validação cadastral;'],
  ['II', 'análise e estruturação da operação;'],
  ['III', 'orientação documental;'],
  ['IV', 'conferência da documentação apresentada;'],
  ['V', 'análise preliminar do imóvel;'],
  ['VI', 'acompanhamento da avaliação do imóvel, quando aplicável;'],
  ['VII', 'acompanhamento das etapas de aprovação e formalização;'],
  ['VIII', 'orientação quanto às providências relativas ao ITBI;'],
  ['IX', 'orientação quanto aos procedimentos cartorários;'],
  ['X', 'organização e acompanhamento da documentação contratual;'],
  ['XI', 'acompanhamento da formalização da operação;'],
  ['XII', 'suporte ao CONTRATANTE durante a execução da operação;'],
  ['XIII', 'outras atividades expressamente descritas no Quadro-Resumo.'],
] as const

export const contractClauses: readonly ContractClause[] = [
  {
    id: 1,
    title: 'CLÁUSULA PRIMEIRA — DO OBJETO DO CONTRATO',
    blocks: [
      p(
        '1.1.',
        text(
          'O presente instrumento tem por objeto a formalização de uma operação integrada de crédito imobiliário, compreendendo:',
        ),
      ),
      item(
        'I',
        text(
          'a concessão e liberação de crédito imobiliário pela CONTRATADA, nos limites e condições expressamente estabelecidos neste contrato;',
        ),
      ),
      item(
        'II',
        text(
          'a prestação dos serviços de análise, orientação, organização documental, acompanhamento e demais atividades relacionadas à operação;',
        ),
      ),
      item(
        'III',
        text('a promessa de compra e venda do imóvel identificado no Anexo I;'),
      ),
      item(
        'IV',
        text(
          'a transferência dos recursos contratados diretamente ao VENDEDOR, como pagamento do preço ou parte do preço do imóvel, conforme as condições aqui estabelecidas;',
        ),
      ),
      item(
        'V',
        text(
          'a definição das obrigações financeiras assumidas pelo CONTRATANTE, inclusive pagamento mensal das parcelas e constituição da garantia aplicável.',
        ),
      ),
      p(
        '1.2.',
        text(
          'As PARTES reconhecem que este instrumento reúne obrigações distintas, porém relacionadas entre si, devendo cada obrigação ser interpretada de acordo com sua natureza e com as disposições específicas deste contrato.',
        ),
      ),
      p(
        '1.3.',
        text(
          'A CONTRATADA assume as obrigações expressamente atribuídas a ela neste instrumento, inclusive quanto à concessão e liberação do crédito, observadas as condições contratuais e a legislação aplicável.',
        ),
      ),
      p(
        '1.4.',
        text(
          'O VENDEDOR participa deste instrumento para formalizar a promessa de venda, reconhecer as condições de pagamento, autorizar o recebimento dos recursos e assumir as obrigações próprias da alienação do imóvel.',
        ),
      ),
    ],
  },
  {
    id: 2,
    title: 'CLÁUSULA SEGUNDA — DA IDENTIFICAÇÃO DO IMÓVEL',
    blocks: [
      p(
        '2.1.',
        text(
          'O imóvel objeto da operação encontra-se identificado no Anexo I, que integra este contrato para todos os fins.',
        ),
      ),
      p('2.2.', text('Deverão constar no referido anexo, no mínimo:')),
      item('I', text('endereço e localização completa;')),
      item('II', text('tipo e descrição do imóvel;')),
      item('III', text('número da matrícula;')),
      item('IV', text('cartório de registro de imóveis competente;')),
      item('V', text('inscrição imobiliária municipal, quando existente;')),
      item(
        'VI',
        text('área, medidas, confrontações e demais características relevantes;'),
      ),
      item(
        'VII',
        text(
          'existência de construções, benfeitorias, servidões ou restrições, quando aplicáveis.',
        ),
      ),
      p(
        '2.3.',
        text(
          'O VENDEDOR declara possuir legitimidade e poderes para celebrar a promessa de venda, comprometendo-se a apresentar a documentação necessária à comprovação da titularidade e à transferência do imóvel.',
        ),
      ),
      p(
        '2.4.',
        text(
          'A identificação definitiva do imóvel deverá corresponder à matrícula atualizada e aos documentos emitidos pelos órgãos competentes.',
        ),
      ),
      p(
        '2.5.',
        text(
          'A existência de divergências relevantes, impedimentos registrais, ônus ou restrições deverá ser comunicada às demais PARTES antes da liberação dos recursos.',
        ),
      ),
    ],
  },
  {
    id: 3,
    title: 'CLÁUSULA TERCEIRA — DA CONCESSÃO DO CRÉDITO IMOBILIÁRIO',
    blocks: [
      p(
        '3.1.',
        text(
          'A CONTRATADA assume a obrigação contratual de conceder e disponibilizar ao CONTRATANTE o crédito imobiliário no valor de ',
        ),
        field('creditAmount', 'currency'),
        text(' ('),
        field('creditAmountInWords'),
        text(
          '), destinado exclusivamente à operação imobiliária identificada neste instrumento.',
        ),
      ),
      p(
        '3.2.',
        text(
          'A operação foi submetida à análise prévia das informações apresentadas pelo CONTRATANTE, com resultado: ',
        ),
        field('creditAnalysisStatus'),
        text('.'),
      ),
      p(
        '3.3.',
        text(
          'Quando houver aprovação prévia, esta deverá ser identificada no Quadro-Resumo e não poderá ser apresentada como liberação efetiva dos recursos antes do cumprimento das condições de desembolso.',
        ),
      ),
      p(
        '3.4.',
        text(
          'A obrigação de concessão e liberação do crédito constitui elemento essencial deste contrato, não se confundindo com mera intermediação, indicação de instituição financeira ou encaminhamento de proposta.',
        ),
      ),
      p(
        '3.5.',
        text(
          'O valor contratado não poderá ser reduzido unilateralmente pela CONTRATADA após a assinatura, ressalvadas as hipóteses de alteração expressamente autorizadas pelo CONTRATANTE ou de impedimento legal ou contratual devidamente demonstrado.',
        ),
      ),
      p(
        '3.6.',
        text(
          'A CONTRATADA deverá conduzir as etapas sob sua responsabilidade e adotar as providências necessárias para viabilizar a liberação dos recursos, respeitados os prazos e requisitos previstos neste instrumento.',
        ),
      ),
    ],
  },
  {
    id: 4,
    title: 'CLÁUSULA QUARTA — DAS CONDIÇÕES FINANCEIRAS E DO PAGAMENTO MENSAL',
    blocks: [
      p(
        '4.1.',
        text(
          'O CONTRATANTE compromete-se a restituir o crédito recebido mediante pagamento de parcelas mensais, conforme o cronograma financeiro constante do Anexo II.',
        ),
      ),
      p('4.2.', text('O Anexo II deverá apresentar de forma clara e individualizada:')),
      item('I', text('valor principal do crédito;')),
      item('II', text('valor efetivamente disponibilizado;')),
      item(
        'III',
        text('taxa de juros mensal e anual efetiva, quando aplicável;'),
      ),
      item('IV', text('sistema de amortização utilizado;')),
      item('V', text('quantidade total de parcelas;')),
      item('VI', text('valor da primeira parcela e das demais parcelas;')),
      item('VII', text('datas de vencimento;')),
      item('VIII', text('índice de atualização monetária, quando aplicável;')),
      item(
        'IX',
        text(
          'tributos, tarifas, seguros e demais encargos, quando legalmente admitidos;',
        ),
      ),
      item('X', text('valor total estimado a pagar;')),
      item(
        'XI',
        text(
          'Custo Efetivo Total (CET), quando exigível pela legislação aplicável.',
        ),
      ),
      p(
        '4.3.',
        text(
          'O pagamento será realizado por boleto, transferência bancária, débito autorizado ou outro meio formalmente indicado pela CONTRATADA, mediante identificação da obrigação correspondente.',
        ),
      ),
      p(
        '4.4.',
        text('A primeira parcela vencerá em '),
        field('firstInstallmentDate', 'date'),
        text(', e as demais vencerão mensalmente no dia '),
        field('monthlyDueDay'),
        text(' dos meses subsequentes.'),
      ),
      p(
        '4.5.',
        text(
          'A CONTRATADA deverá disponibilizar ao CONTRATANTE informações suficientes para identificação dos pagamentos, saldo devedor e evolução da obrigação.',
        ),
      ),
      p(
        '4.6.',
        text(
          'O CONTRATANTE poderá antecipar total ou parcialmente o pagamento da dívida, observadas as disposições legais aplicáveis e a redução proporcional dos encargos futuros, quando cabível.',
        ),
      ),
      p(
        '4.7.',
        text(
          'Nenhum encargo, taxa ou despesa não prevista expressamente no contrato e em seus anexos poderá ser exigido do CONTRATANTE sem fundamento legal e contratual.',
        ),
      ),
      p(
        '4.8.',
        text(
          'Eventuais alterações nas condições financeiras dependerão de instrumento escrito e da concordância das PARTES, ressalvadas atualizações previstas expressamente neste contrato e legalmente admitidas.',
        ),
      ),
    ],
  },
  {
    id: 5,
    title: 'CLÁUSULA QUINTA — DA ANÁLISE PRÉVIA E DA APROVAÇÃO',
    blocks: [
      p(
        '5.1.',
        text(
          'A CONTRATADA declara que realizou ou realizará a análise prévia das informações apresentadas pelo CONTRATANTE, considerando os critérios aplicáveis à operação.',
        ),
      ),
      p(
        '5.2.',
        text(
          'A aprovação prévia, quando formalizada, representa a validação inicial da operação, não dispensando a conferência documental, a análise do imóvel e as demais providências necessárias à liberação.',
        ),
      ),
      p(
        '5.3.',
        text(
          'Após a assinatura, a CONTRATADA não poderá tratar a operação como simples solicitação de crédito sujeita a nova decisão discricionária, quando já tiver assumido obrigação contratual de concessão e liberação, ressalvadas as hipóteses objetivas previstas neste instrumento.',
        ),
      ),
      p(
        '5.4.',
        text(
          'Poderão justificar a suspensão ou revisão da operação, mediante comunicação fundamentada:',
        ),
      ),
      item('I', text('apresentação de documentação falsa, adulterada ou inconsistente;')),
      item('II', text('omissão de informação essencial pelo CONTRATANTE ou pelo VENDEDOR;')),
      item('III', text('constatação de fraude ou irregularidade relevante;')),
      item('IV', text('impedimento jurídico ou registral que inviabilize a operação;')),
      item('V', text('impossibilidade legal de realização da operação;')),
      item('VI', text('descumprimento de obrigação contratual essencial;')),
      item(
        'VII',
        text(
          'alteração material das condições do imóvel ou da operação sem anuência das PARTES.',
        ),
      ),
      p(
        '5.5.',
        text(
          'A ocorrência de qualquer dessas situações deverá ser comunicada por escrito, com indicação objetiva da pendência, de sua origem e, quando possível, das providências necessárias para regularização.',
        ),
      ),
    ],
  },
  {
    id: 6,
    title: 'CLÁUSULA SEXTA — DAS CONDIÇÕES PARA LIBERAÇÃO DO CRÉDITO',
    blocks: [
      p(
        '6.1.',
        text(
          'A liberação do crédito ficará condicionada ao cumprimento das etapas e obrigações expressamente estabelecidas neste contrato.',
        ),
      ),
      p('6.2.', text('Constituem condições para liberação, conforme aplicáveis à operação:')),
      item('I', text('assinatura deste instrumento por todas as PARTES;')),
      item('II', text('pagamento dos valores iniciais contratualmente previstos, quando existentes;')),
      item('III', text('apresentação dos documentos solicitados e pertinentes à operação;')),
      item('IV', text('validação das informações cadastrais;')),
      item('V', text('comprovação da titularidade e regularidade documental do imóvel;')),
      item('VI', text('apresentação da matrícula atualizada e certidões necessárias;')),
      item('VII', text('conclusão da avaliação do imóvel, quando aplicável;')),
      item('VIII', text('definição e formalização da garantia contratada;')),
      item('IX', text('assinatura dos instrumentos complementares necessários;')),
      item('X', text('cumprimento das exigências legais, registrais e cartorárias;')),
      item('XI', text('confirmação dos dados bancários do VENDEDOR;')),
      item('XII', text('cumprimento das demais obrigações expressamente previstas neste contrato.')),
      p(
        '6.3.',
        text(
          'A CONTRATADA deverá informar ao CONTRATANTE e ao VENDEDOR eventual pendência que impeça temporariamente a liberação, indicando sua natureza e a providência necessária para regularização.',
        ),
      ),
      p(
        '6.4.',
        text(
          'Não poderá ser exigida condição estranha à operação ou não prevista neste instrumento, salvo obrigação decorrente de lei ou exigência formal e devidamente justificada de autoridade ou órgão competente.',
        ),
      ),
      p(
        '6.5.',
        text(
          'Cumpridas integralmente as condições aplicáveis, a CONTRATADA deverá realizar a liberação do crédito na forma e no prazo previstos neste contrato.',
        ),
      ),
    ],
  },
  {
    id: 7,
    title: 'CLÁUSULA SÉTIMA — DA PRESTAÇÃO DOS SERVIÇOS E DA REMUNERAÇÃO',
    blocks: [
      p('7.1.', text('Integram os serviços relacionados à operação, conforme efetivamente contratados:')),
      ...clauseSevenServices.map(([marker, service]) =>
        item(marker, text(service)),
      ),
      p(
        '7.2.',
        text(
          'Pela execução dos serviços, o CONTRATANTE pagará à CONTRATADA o valor de ',
        ),
        field('serviceRemuneration', 'currency'),
        text(
          ', a título de remuneração, conforme a discriminação constante do Quadro-Resumo.',
        ),
      ),
      p(
        '7.3.',
        text(
          'O valor da remuneração deverá ser apresentado de forma clara, indicando sua natureza, vencimento, forma de pagamento e eventual inclusão no valor inicial da operação.',
        ),
      ),
      p(
        '7.4.',
        text(
          'Caso exista entrada ou pagamento inicial, sua composição deverá ser discriminada, separando-se os valores destinados à remuneração dos serviços, despesas de terceiros e demais componentes da operação.',
        ),
      ),
      p(
        '7.5.',
        text(
          'A remuneração dos serviços não se confunde com o valor do crédito imobiliário, nem substitui a obrigação de concessão e liberação assumida pela CONTRATADA.',
        ),
      ),
      p(
        '7.6.',
        text(
          'Despesas de terceiros, tais como ITBI, emolumentos, registros, certidões, avaliações, taxas públicas e despesas cartorárias, somente poderão ser cobradas separadamente quando legalmente devidas, devidamente identificadas e previamente informadas, sempre que possível.',
        ),
      ),
      p('7.7.', text('A CONTRATADA deverá fornecer comprovante dos valores recebidos.')),
    ],
  },
  {
    id: 8,
    title: 'CLÁUSULA OITAVA — DA EXECUÇÃO E DO PRAZO DA OPERAÇÃO',
    blocks: [
      p(
        '8.1.',
        text(
          'Após a assinatura deste contrato e o cumprimento das obrigações iniciais, a CONTRATADA dará continuidade às etapas necessárias à conclusão da operação.',
        ),
      ),
      p('8.2.', text('A execução poderá compreender:')),
      item('I', text('conferência e validação documental;')),
      item('II', text('análise do imóvel;')),
      item('III', text('avaliação, quando aplicável;')),
      item('IV', text('preparação dos instrumentos contratuais;')),
      item('V', text('cumprimento das exigências legais e registrais;')),
      item('VI', text('constituição da garantia;')),
      item('VII', text('assinatura de documentos complementares;')),
      item('VIII', text('procedimentos cartorários;')),
      item('IX', text('liberação dos recursos.')),
      p(
        '8.3.',
        text('O prazo estimado para conclusão da operação será de '),
        field('completionEstimate'),
        text(
          ' dias, contado a partir do cumprimento das condições iniciais e do recebimento da documentação mínima necessária.',
        ),
      ),
      p(
        '8.4.',
        text(
          'Eventual necessidade de prazo adicional deverá ser comunicada por escrito, com justificativa e indicação da etapa pendente.',
        ),
      ),
      p(
        '8.5.',
        text(
          'O prazo poderá ser suspenso pelo período estritamente necessário à regularização de pendências imputáveis ao CONTRATANTE, ao VENDEDOR ou a terceiros, desde que devidamente demonstradas.',
        ),
      ),
      p(
        '8.6.',
        text(
          'A CONTRATADA deverá acompanhar o andamento da operação e manter o CONTRATANTE informado sobre as etapas relevantes.',
        ),
      ),
    ],
  },
  {
    id: 9,
    title: 'CLÁUSULA NONA — DA OBRIGAÇÃO DE LIBERAÇÃO DOS RECURSOS',
    blocks: [
      p(
        '9.1.',
        text(
          'Cumpridas integralmente as condições previstas neste instrumento, a CONTRATADA deverá disponibilizar o crédito contratado no valor de ',
        ),
        field('creditAmount', 'currency'),
        text(' ('),
        field('creditAmountInWords'),
        text(').'),
      ),
      p(
        '9.2.',
        text(
          'A liberação ocorrerá diretamente ao VENDEDOR, por transferência bancária para a conta indicada e validada no Anexo V.',
        ),
      ),
      p(
        '9.3.',
        text(
          'A transferência direta ao VENDEDOR constitui a forma de disponibilização do crédito ao CONTRATANTE para a finalidade imobiliária contratada, não representando pagamento de dívida pessoal do VENDEDOR perante a CONTRATADA.',
        ),
      ),
      p(
        '9.4.',
        text(
          'A CONTRATADA deverá manter registro da operação, da ordem de transferência e do comprovante de efetiva disponibilização dos recursos.',
        ),
      ),
      p(
        '9.5.',
        text(
          'A obrigação de liberação do crédito não poderá ser afastada por mera conveniência comercial da CONTRATADA após o cumprimento integral das condições contratuais.',
        ),
      ),
      p(
        '9.6.',
        text(
          'Caso a liberação se torne impossível por fato imputável exclusivamente à CONTRATADA, serão aplicadas as consequências previstas neste contrato e na legislação, inclusive restituição de valores recebidos e eventual reparação cabível.',
        ),
      ),
    ],
  },
  {
    id: 10,
    title: 'CLÁUSULA DÉCIMA — DO PAGAMENTO DIRETO AO VENDEDOR E DA QUITAÇÃO DO PREÇO',
    blocks: [
      p(
        '10.1.',
        text(
          'O CONTRATANTE autoriza expressamente que o valor contratado seja transferido diretamente ao VENDEDOR, como pagamento do preço do imóvel ou de parte dele.',
        ),
      ),
      p(
        '10.2.',
        text(
          'O VENDEDOR declara estar ciente e de acordo com o recebimento dos recursos diretamente da CONTRATADA, reconhecendo que tal transferência será realizada por conta e ordem do CONTRATANTE.',
        ),
      ),
      p(
        '10.3.',
        text(
          'O pagamento será considerado efetivado perante o VENDEDOR após a confirmação da compensação e disponibilidade dos valores em sua conta bancária.',
        ),
      ),
      p(
        '10.4.',
        text(
          'O VENDEDOR deverá fornecer recibo ou declaração de recebimento, indicando o valor recebido, a data e a finalidade do pagamento.',
        ),
      ),
      p(
        '10.5.',
        text(
          'O valor efetivamente recebido será abatido do preço de venda do imóvel, produzindo quitação parcial ou total, conforme o montante transferido e o saldo de preço ainda devido.',
        ),
      ),
      p(
        '10.6.',
        text(
          'Caso o valor liberado não corresponda à totalidade do preço do imóvel, o saldo remanescente deverá ser descrito no Anexo III, com indicação do responsável pelo pagamento, prazo e forma de quitação.',
        ),
      ),
      p(
        '10.7.',
        text(
          'O VENDEDOR não será considerado devedor das parcelas do crédito perante a CONTRATADA apenas por receber diretamente os recursos, salvo se assumir obrigação específica por instrumento próprio.',
        ),
      ),
      p(
        '10.8.',
        text(
          'O comprovante bancário da transferência, acompanhado do recibo do VENDEDOR, integrará a documentação da operação.',
        ),
      ),
    ],
  },
  {
    id: 11,
    title: 'CLÁUSULA DÉCIMA PRIMEIRA — DAS OBRIGAÇÕES DA CONTRATADA',
    blocks: [
      p('11.1.', text('São obrigações da CONTRATADA:')),
      item('I', text('cumprir as obrigações de concessão e liberação do crédito assumidas neste instrumento;')),
      item('II', text('observar os valores, taxas, prazos e condições financeiras contratadas;')),
      item('III', text('conduzir as etapas sob sua responsabilidade;')),
      item('IV', text('prestar os serviços expressamente contratados;')),
      item('V', text('orientar o CONTRATANTE quanto à documentação necessária;')),
      item('VI', text('informar eventuais pendências relevantes;')),
      item('VII', text('manter registro dos procedimentos realizados;')),
      item('VIII', text('efetuar a transferência dos recursos diretamente ao VENDEDOR, conforme previsto neste instrumento;')),
      item('IX', text('fornecer comprovantes e informações sobre a operação;')),
      item('X', text('cumprir os prazos contratuais, ressalvadas as hipóteses legítimas de suspensão;')),
      item('XI', text('preservar a confidencialidade das informações recebidas;')),
      item('XII', text('cumprir a legislação aplicável.')),
      p(
        '11.2.',
        text(
          'A CONTRATADA responderá pelos atos e omissões que lhe forem imputáveis, nos limites da legislação e das obrigações assumidas.',
        ),
      ),
      p(
        '11.3.',
        text(
          'A CONTRATADA não poderá transferir ao CONTRATANTE ou ao VENDEDOR a responsabilidade por obrigações que sejam exclusivamente suas.',
        ),
      ),
    ],
  },
  {
    id: 12,
    title: 'CLÁUSULA DÉCIMA SEGUNDA — DAS OBRIGAÇÕES DO CONTRATANTE',
    blocks: [
      p('12.1.', text('São obrigações do CONTRATANTE:')),
      item('I', text('fornecer informações verdadeiras, completas e atualizadas;')),
      item('II', text('apresentar documentos legítimos e autênticos;')),
      item('III', text('cumprir as obrigações financeiras assumidas;')),
      item('IV', text('efetuar os pagamentos nos vencimentos estabelecidos;')),
      item('V', text('comparecer para assinatura de documentos necessários;')),
      item('VI', text('colaborar com as etapas de execução da operação;')),
      item('VII', text('comunicar alterações cadastrais relevantes;')),
      item('VIII', text('informar qualquer fato que possa comprometer a operação;')),
      item('IX', text('utilizar o crédito exclusivamente para a finalidade imobiliária contratada;')),
      item('X', text('cumprir as obrigações relacionadas à garantia constituída.')),
      p(
        '12.2.',
        text(
          'O CONTRATANTE deverá comunicar imediatamente qualquer divergência nos valores, documentos ou condições da operação.',
        ),
      ),
      p(
        '12.3.',
        text(
          'O CONTRATANTE não responderá por atrasos ou falhas exclusivamente decorrentes de obrigações atribuídas à CONTRATADA ou ao VENDEDOR.',
        ),
      ),
    ],
  },
  {
    id: 13,
    title: 'CLÁUSULA DÉCIMA TERCEIRA — DAS OBRIGAÇÕES DO VENDEDOR',
    blocks: [
      p('13.1.', text('São obrigações do VENDEDOR:')),
      item('I', text('declarar a legitimidade e os poderes para prometer vender o imóvel;')),
      item('II', text('fornecer matrícula atualizada e documentos necessários à comprovação da titularidade;')),
      item('III', text('informar a existência de ônus, gravames, débitos, ações ou restrições que possam afetar o imóvel;')),
      item('IV', text('apresentar os documentos exigidos para a formalização da operação;')),
      item('V', text('não prometer vender, ceder ou alienar o imóvel a terceiros durante a vigência deste compromisso, salvo autorização escrita das demais PARTES;')),
      item('VI', text('manter as condições documentais e materiais do imóvel, ressalvado o desgaste natural;')),
      item('VII', text('receber os recursos diretamente da CONTRATADA, na forma prevista neste contrato;')),
      item('VIII', text('fornecer recibo e declaração de quitação parcial ou total do preço, conforme o valor recebido;')),
      item('IX', text('comparecer para assinatura da escritura ou instrumento definitivo;')),
      item('X', text('cooperar com os atos necessários à transferência do imóvel.')),
      p(
        '13.2.',
        text(
          'O VENDEDOR declara que as informações relativas ao imóvel são verdadeiras e que comunicará imediatamente qualquer alteração que possa comprometer a operação.',
        ),
      ),
      p(
        '13.3.',
        text(
          'O VENDEDOR responderá pela regularização de pendências anteriores à contratação que sejam de sua responsabilidade, salvo disposição expressa em contrário.',
        ),
      ),
    ],
  },
  {
    id: 14,
    title: 'CLÁUSULA DÉCIMA QUARTA — DO PREÇO E DAS CONDIÇÕES DA COMPRA E VENDA',
    blocks: [
      p(
        '14.1.',
        text('O preço total ajustado para a compra e venda do imóvel é de '),
        field('salePrice', 'currency'),
        text(' ('),
        field('salePriceInWords'),
        text(').'),
      ),
      p('14.2.', text('O pagamento será realizado da seguinte forma:')),
      item('I', text('entrada no valor de '), field('entryAmount', 'currency'), text(', paga conforme condições ajustadas entre as PARTES;')),
      item('II', text('valor de '), field('sellerAmount', 'currency'), text(', proveniente do crédito imobiliário contratado, a ser transferido diretamente ao VENDEDOR;')),
      item('III', text('saldo remanescente de '), field('remainingBalance', 'currency'), text(', a ser pago conforme condições descritas no Anexo III.')),
      p(
        '14.3.',
        text(
          'As condições comerciais deverão constar integralmente do Anexo III, que será assinado por todas as PARTES.',
        ),
      ),
      p('14.4.', text('Nenhum pagamento será considerado quitado antes da efetiva compensação dos valores.')),
      p('14.5.', text('O VENDEDOR deverá emitir recibo correspondente a cada pagamento recebido.')),
      p(
        '14.6.',
        text(
          'Qualquer alteração no preço ou na forma de pagamento dependerá de aditivo escrito e assinado pelas PARTES.',
        ),
      ),
    ],
  },
  {
    id: 15,
    title: 'CLÁUSULA DÉCIMA QUINTA — DA POSSE E ENTREGA DO IMÓVEL',
    blocks: [
      p(
        '15.1.',
        text('A posse do imóvel será transmitida ao CONTRATANTE em '),
        field('possessionDate', 'date'),
        text(', mediante as condições acordadas entre as PARTES.'),
      ),
      p('15.2.', text('A entrega poderá ser formalizada por termo específico, assinado pelo CONTRATANTE e pelo VENDEDOR.')),
      p('15.3.', text('Até a efetiva entrega da posse, o VENDEDOR será responsável pela conservação do imóvel e pelos encargos que lhe competirem.')),
      p('15.4.', text('A partir da entrega da posse, os encargos ordinários do imóvel serão suportados pelo CONTRATANTE, ressalvados débitos anteriores e disposições legais ou contratuais em contrário.')),
      p('15.5.', text('A entrega da posse não representa, por si só, a transferência da propriedade, que dependerá do título adequado e do respectivo registro imobiliário.')),
    ],
  },
  {
    id: 16,
    title: 'CLÁUSULA DÉCIMA SEXTA — DOS TRIBUTOS, DESPESAS E REGULARIZAÇÃO',
    blocks: [
      p('16.1.', text('Os tributos e encargos cujo fato gerador seja anterior à entrega da posse serão de responsabilidade do VENDEDOR, salvo acordo escrito diverso.')),
      p('16.2.', text('Os encargos posteriores à entrega da posse serão de responsabilidade do CONTRATANTE, respeitada a legislação aplicável.')),
      p('16.3.', text('Salvo disposição expressa em contrário, as despesas de escritura ou instrumento definitivo, ITBI e registro da transferência serão suportadas pelo CONTRATANTE.')),
      p('16.4.', text('As despesas necessárias à regularização de pendências anteriores à contratação e imputáveis ao VENDEDOR serão suportadas por este.')),
      p('16.5.', text('As PARTES deverão cooperar para a obtenção de certidões, documentos e autorizações necessárias à formalização da transferência.')),
    ],
  },
  {
    id: 17,
    title: 'CLÁUSULA DÉCIMA SÉTIMA — DA ESCRITURA E TRANSFERÊNCIA DEFINITIVA',
    blocks: [
      p('17.1.', text('Cumpridas as obrigações contratuais e as condições necessárias à formalização, as PARTES comparecerão para outorgar e assinar a escritura pública ou o instrumento definitivo legalmente cabível.')),
      p('17.2.', text('O prazo para formalização será de '), field('deedDeadlineDays'), text(' dias, contado do cumprimento das condições contratuais aplicáveis.')),
      p('17.3.', text('As PARTES deverão fornecer os documentos e assinaturas necessários à formalização da transferência.')),
      p('17.4.', text('A propriedade do imóvel somente será transferida ao CONTRATANTE mediante o registro do título aquisitivo na matrícula competente, observada a legislação aplicável.')),
      p('17.5.', text('Caso exista garantia real vinculada à operação, sua constituição e registro deverão observar o instrumento específico e as exigências legais e registrais aplicáveis.')),
    ],
  },
  {
    id: 18,
    title: 'CLÁUSULA DÉCIMA OITAVA — DA GARANTIA DA OPERAÇÃO',
    blocks: [
      p('18.1.', text('A operação será garantida pela modalidade expressamente selecionada e descrita no Anexo IV.')),
      p('18.2.', text('A garantia poderá variar conforme as características da operação, o imóvel, o valor do crédito e os requisitos legais aplicáveis.')),
      p('18.3.', text('A modalidade de garantia deverá ser identificada de forma expressa, não se presumindo sua existência apenas pela assinatura deste contrato.')),
      p('18.4.', text('Poderão ser adotadas, quando juridicamente cabíveis e expressamente pactuadas:')),
      item('I', text('alienação fiduciária de imóvel;')),
      item('II', text('hipoteca;')),
      item('III', text('garantia fidejussória;')),
      item('IV', text('outra modalidade legalmente admitida e formalmente especificada.')),
      p('18.5.', text('A constituição da garantia dependerá da assinatura do instrumento próprio e, quando exigido, de seu registro no órgão competente.')),
      p('18.6.', text('O Anexo IV deverá identificar o bem ou pessoa garantidora, a extensão da obrigação garantida, o prazo, as condições de execução e os documentos necessários.')),
      p('18.7.', text('Nenhuma garantia poderá ser considerada constituída ou aperfeiçoada sem o cumprimento das formalidades legais exigíveis.')),
      p('18.8.', text('A substituição ou alteração da garantia dependerá de concordância expressa das PARTES e da formalização documental correspondente.')),
    ],
  },
  {
    id: 19,
    title: 'CLÁUSULA DÉCIMA NONA — DO INADIMPLEMENTO E DOS ENCARGOS',
    blocks: [
      p('19.1.', text('O atraso no pagamento das parcelas sujeitará o CONTRATANTE aos encargos moratórios expressamente previstos no Anexo II, observados os limites legais aplicáveis.')),
      p('19.2.', text('Os encargos de mora deverão estar descritos de forma clara, incluindo multa, juros moratórios e eventual atualização monetária.')),
      p('19.3.', text('O inadimplemento de obrigação essencial deverá ser comunicado à parte responsável, concedendo-se prazo para regularização, quando cabível.')),
      p('19.4.', text('Não sanado o inadimplemento, a parte adimplente poderá exigir o cumprimento da obrigação ou a resolução contratual, observadas as disposições deste instrumento e da legislação aplicável.')),
      p('19.5.', text('A execução de eventual garantia dependerá do cumprimento dos requisitos legais e do instrumento específico que a constituiu.')),
      p('19.6.', text('A cobrança de encargos ou penalidades não previstos expressamente neste contrato dependerá de fundamento legal e contratual.')),
    ],
  },
  {
    id: 20,
    title: 'CLÁUSULA VIGÉSIMA — DA RESCISÃO, RESOLUÇÃO E RESTITUIÇÃO DE VALORES',
    blocks: [
      p('20.1.', text('O presente contrato poderá ser encerrado:')),
      item('I', text('por acordo escrito entre as PARTES;')),
      item('II', text('por descumprimento contratual relevante;')),
      item('III', text('por impossibilidade jurídica comprovada de realização da operação;')),
      item('IV', text('por inadimplemento do CONTRATANTE;')),
      item('V', text('por inadimplemento da CONTRATADA;')),
      item('VI', text('por inadimplemento do VENDEDOR;')),
      item('VII', text('por outras hipóteses previstas em lei.')),
      p('20.2.', text('Caso a operação não seja concluída por fato imputável exclusivamente à CONTRATADA, deverão ser restituídos os valores recebidos que não correspondam a serviços efetivamente prestados ou despesas legítimas comprovadamente realizadas, sem prejuízo dos demais direitos legalmente assegurados.')),
      p('20.3.', text('Caso a operação não seja concluída por irregularidade documental, omissão ou descumprimento imputável ao VENDEDOR, serão apuradas as responsabilidades correspondentes, inclusive quanto à restituição de valores eventualmente recebidos.')),
      p('20.4.', text('Caso a operação não seja concluída por fato imputável ao CONTRATANTE, serão apurados os serviços efetivamente prestados, as despesas legítimas comprovadas e as consequências contratuais e legais aplicáveis.')),
      p('20.5.', text('A restituição de valores deverá ocorrer no prazo de '), field('refundDeadlineDays'), text(' dias, contado da formalização da rescisão ou da definição dos valores devidos, observada a legislação aplicável.')),
      p('20.6.', text('Nenhuma disposição deste instrumento poderá afastar direitos assegurados por normas legais obrigatórias.')),
      p('20.7.', text('A rescisão da promessa de compra e venda deverá observar as obrigações próprias do VENDEDOR e do CONTRATANTE, sem prejudicar automaticamente direitos de terceiros ou garantias validamente constituídas.')),
    ],
  },
  {
    id: 21,
    title: 'CLÁUSULA VIGÉSIMA PRIMEIRA — DA RESPONSABILIDADE DAS PARTES',
    blocks: [
      p('21.1.', text('Cada PARTE responderá pelas obrigações que assumiu expressamente neste instrumento.')),
      p('21.2.', text('A CONTRATADA responderá pela execução das obrigações de concessão e liberação do crédito e dos serviços contratados.')),
      p('21.3.', text('O CONTRATANTE responderá pela veracidade das informações fornecidas e pelo cumprimento das obrigações financeiras assumidas.')),
      p('21.4.', text('O VENDEDOR responderá pela legitimidade da venda, regularidade das informações e documentos do imóvel, recebimento dos valores e cumprimento das obrigações relacionadas à transferência.')),
      p('21.5.', text('A participação do VENDEDOR neste contrato não o transforma automaticamente em devedor das parcelas do crédito perante a CONTRATADA.')),
      p('21.6.', text('A responsabilidade solidária entre as PARTES somente existirá quando decorrer de lei ou de estipulação expressa e juridicamente válida.')),
    ],
  },
  {
    id: 22,
    title: 'CLÁUSULA VIGÉSIMA SEGUNDA — DA CONFIDENCIALIDADE E PROTEÇÃO DE DADOS',
    blocks: [
      p('22.1.', text('As PARTES comprometem-se a preservar o sigilo das informações pessoais, cadastrais, financeiras e patrimoniais às quais tiverem acesso em razão deste contrato.')),
      p('22.2.', text('Os dados pessoais poderão ser utilizados para execução da operação, cumprimento das obrigações contratuais, atendimento de exigências legais, prevenção a fraudes e exercício regular de direitos.')),
      p('22.3.', text('O tratamento de dados deverá observar a Lei nº 13.709/2018 — Lei Geral de Proteção de Dados Pessoais (LGPD) e demais normas aplicáveis.')),
      p('22.4.', text('O compartilhamento de informações deverá limitar-se ao necessário para execução da operação e às hipóteses legalmente autorizadas.')),
      p('22.5.', text('As PARTES comprometem-se a adotar medidas razoáveis de segurança para proteção das informações.')),
    ],
  },
  {
    id: 23,
    title: 'CLÁUSULA VIGÉSIMA TERCEIRA — DA PREVENÇÃO A FRAUDES E DECLARAÇÕES',
    blocks: [
      p('23.1.', text('O CONTRATANTE e o VENDEDOR declaram que as informações e documentos apresentados são verdadeiros e autênticos.')),
      p('23.2.', text('As PARTES declaram que não ocultaram informações relevantes que possam comprometer a operação ou a transferência do imóvel.')),
      p('23.3.', text('A CONTRATADA poderá solicitar documentos complementares quando necessários à identificação, validação cadastral, prevenção de fraude ou cumprimento de obrigações legais.')),
      p('23.4.', text('A apresentação de documentação falsa, adulterada ou fraudulenta poderá caracterizar descumprimento contratual grave, sem prejuízo das medidas legais cabíveis.')),
      p('23.5.', text('Quando exigível, as PARTES deverão prestar as informações necessárias ao cumprimento das regras de prevenção à lavagem de dinheiro e demais obrigações legais.')),
    ],
  },
  {
    id: 24,
    title: 'CLÁUSULA VIGÉSIMA QUARTA — DO DIREITO DE ARREPENDIMENTO E DA INFORMAÇÃO',
    blocks: [
      p('24.1.', text('Quando caracterizada hipótese legal de aplicação do direito de arrependimento, especialmente nas contratações realizadas fora do estabelecimento comercial, será assegurado ao CONTRATANTE o prazo e as condições previstos na legislação aplicável.')),
      p('24.2.', text('O exercício de direito legalmente assegurado não será restringido por este contrato.')),
      p('24.3.', text('O CONTRATANTE declara ter recebido oportunidade de ler e esclarecer dúvidas sobre as condições financeiras, obrigações, garantias, serviços e condições da compra e venda antes da assinatura.')),
      p('24.4.', text('A CONTRATADA deverá fornecer ao CONTRATANTE uma via deste instrumento e de seus anexos.')),
    ],
  },
  {
    id: 25,
    title: 'CLÁUSULA VIGÉSIMA QUINTA — DAS COMUNICAÇÕES',
    blocks: [
      p('25.1.', text('As comunicações entre as PARTES poderão ocorrer por e-mail, WhatsApp, telefone, correspondência ou outro meio idôneo que permita comprovar o envio e, quando necessário, o recebimento.')),
      p('25.2.', text('Cada PARTE deverá manter seus dados de contato atualizados.')),
      p('25.3.', text('As comunicações relacionadas a inadimplemento, rescisão, alteração contratual ou exigências relevantes deverão ser realizadas por meio que permita comprovação.')),
      p('25.4.', text('A alteração de endereço, telefone ou e-mail deverá ser comunicada às demais PARTES.')),
    ],
  },
  {
    id: 26,
    title: 'CLÁUSULA VIGÉSIMA SEXTA — DAS DISPOSIÇÕES GERAIS',
    blocks: [
      p('26.1.', text('Este instrumento representa a manifestação de vontade das PARTES quanto à operação imobiliária e de crédito nele descrita.')),
      p('26.2.', text('Os anexos integram este contrato e possuem a mesma validade jurídica de suas cláusulas, desde que devidamente preenchidos e assinados.')),
      p('26.3.', text('Qualquer alteração somente terá validade se realizada por escrito e assinada pelas PARTES diretamente afetadas.')),
      p('26.4.', text('A tolerância de uma PARTE quanto ao descumprimento de obrigação não constituirá renúncia, novação ou alteração contratual.')),
      p('26.5.', text('A eventual nulidade ou invalidade de uma disposição não prejudicará as demais cláusulas, desde que preservada a finalidade do contrato.')),
      p('26.6.', text('O presente instrumento obriga as PARTES e seus sucessores, respeitadas as hipóteses legais e contratuais de resolução.')),
      p('26.7.', text('O CONTRATANTE e o VENDEDOR declaram ter recebido oportunidade de analisar o conteúdo deste instrumento antes da assinatura.')),
      p('26.8.', text('Este contrato deverá ser interpretado em conjunto com seus anexos e com os instrumentos específicos de garantia, quando existentes.')),
    ],
  },
  {
    id: 27,
    title: 'CLÁUSULA VIGÉSIMA SÉTIMA — DO FORO',
    blocks: [
      p('27.1.', text('Fica eleito o foro da Comarca de MARINGA - PR, ressalvadas as hipóteses de competência absoluta e as regras legais de proteção ao consumidor, quando aplicáveis.')),
    ],
  },
]

export const finalDeclarations: readonly ClauseBlock[] = [
  p('', text('Ao assinarem este instrumento, as PARTES declaram expressamente que:')),
  item('I', text('tiveram acesso ao contrato e aos seus anexos antes da assinatura;')),
  item('II', text('compreenderam as obrigações e condições estabelecidas;')),
  item('III', text('reconhecem a obrigação contratual de concessão e liberação do crédito pela CONTRATADA, nos termos deste instrumento;')),
  item('IV', text('estão cientes de que o pagamento dos recursos será realizado diretamente ao VENDEDOR;')),
  item('V', text('reconhecem que o CONTRATANTE realizará o pagamento do crédito mediante parcelas mensais;')),
  item('VI', text('reconhecem que a garantia será aquela expressamente selecionada e formalizada no Anexo IV;')),
  item('VII', text('reconhecem que a transferência do imóvel depende da formalização do título adequado e do respectivo registro;')),
  item('VIII', text('comprometem-se a cumprir as obrigações que assumiram;')),
  item('IX', text('receberam oportunidade de esclarecer dúvidas e solicitar informações adicionais;')),
  item('X', text('receberam ou receberão uma via integral deste instrumento e de seus anexos.')),
]

