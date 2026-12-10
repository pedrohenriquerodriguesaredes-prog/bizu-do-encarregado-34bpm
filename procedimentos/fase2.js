/* Procedimentos da 2ª fase (cartões com orientação e links) e atalho para o APF.
   Cada um ganhará roteiro e peças próprios nas próximas versões, no mesmo padrão dos da 1ª fase. */
(function () {
  'use strict';
  var A = window.APF, B = 'https://www.bizudoencarregado.com.br/';
  [
    ['rip', 'RIP', 'Relatório de Investigação Preliminar', 'Apuração preliminar', 'rip-relat%C3%B3rio-de-investiga%C3%A7%C3%A3o-preliminar', 'Apuração preliminar de fatos para subsidiar a decisão da autoridade.'],
    ['pads', 'PADS', 'Processo Administrativo Disciplinar Sumário', 'Disciplinar', 'pads-processo-administrativo-disciplinar-sum%C3%A1rio', 'Processo demissório sumário (MAPPA).'],
    ['pad', 'PAD', 'Procedimento Administrativo Disciplinar', 'Disciplinar', 'pad-procedimento-adminstativo-disciplinar', 'Processo disciplinar ordinário (MAPPA).'],
    ['cedmu', 'CEDMU', 'Conselho de Ética e Disciplina dos Militares da Unidade', 'Disciplinar', 'cedmu-conselho-de-%C3%A9tica-e-disciplina-dos-militares-da-unidade', 'Manifestação do Conselho antes da decisão disciplinar.'],
    ['pae', 'PAE', 'Processo Administrativo Exoneratório', 'Disciplinar', 'pae-processo-administrativo-exonerat%C3%B3rio', 'Exoneração de militar em período de estágio probatório.'],
    ['it', 'IT', 'Inquérito Técnico', 'Polícia Judiciária Militar', 'it-inqu%C3%A9rito-t%C3%A9cnico', 'Apuração técnica de acidentes e ocorrências com material.'],
    ['ipd', 'IPD', 'Instrução Provisória de Deserção', 'Polícia Judiciária Militar', 'ipd-instru%C3%A7%C3%A3o-provis%C3%B3ria-de-deser%C3%A7%C3%A3o', 'Termo de deserção e instrução provisória (CPPM arts. 451 e seguintes).'],
    ['ao', 'AO', 'Atestado de Origem', 'Saúde e pessoal', 'ao-atestado-de-origem', 'Comprova a relação entre acidente/doença e o serviço.'],
    ['ppa', 'PPA', 'Processo de Pensão Acidentária', 'Saúde e pessoal', 'ppa-processo-de-pens%C3%A3o-acident%C3%A1ria', 'Instrução de pensão decorrente de acidente em serviço.'],
    ['sinso', 'SINSO', 'Sindicância Social', 'Saúde e pessoal', 'sinso-sindic%C3%A2ncia-social', 'Inclui transferência para tratamento de doença de pessoa da família.'],
    ['pab', 'PAB', 'Procedimento de Ato de Bravura', 'Saúde e pessoal', 'pab-procedimento-de-ato-de-bravura', 'Reconhecimento de ato de bravura.'],
    ['pac', 'PAC', 'Processo de Acúmulo de Cargo', 'Administrativo', 'pac-processo-de-ac%C3%BAmulo-de-cargo', 'Análise de acumulação de cargos.'],
    ['pru', 'PRU', 'Procedimento de Ressarcimento de Uniformes', 'Administrativo', 'pru-procedimento-de-ressarcimento-de-uniformes', 'Ressarcimento de peças de uniforme.'],
    ['pap', 'PAP', 'Processo Administrativo Punitivo', 'Administrativo', 'pap-processo-administrativo-punitivo', 'Sanções a fornecedores e contratados.'],
    ['pace', 'PACE', 'Procedimento Administrativo de Constituição de Crédito Estadual', 'Administrativo', 'pace-procedimento-administrativo-de-constitui%C3%A7%C3%A3o-de-cr%C3%A9dito-estadual', 'Constituição de crédito do Estado (ex.: danos não ressarcidos).']
  ].forEach(function (x) {
    A.registrar({ id: x[0], sigla: x[1], nome: x[2], grupo: x[3], fase: 2, fonte: B + x[4], descricao: x[5] });
  });
  A.registrar({ id: 'apf', sigla: 'APF', nome: 'Auto de Prisão em Flagrante', grupo: 'Polícia Judiciária Militar', fase: 1, externo: 'apf/', icone: '🚔',
    descricao: 'Sistema APF completo (ratificador e não ratificador), com as 29 peças, prazos de 24h/120h, oitivas em áudio e importação do REDS.',
    fonte: B + 'apf-auto-de-pris%C3%A3o-em-flagrante' });
})();
