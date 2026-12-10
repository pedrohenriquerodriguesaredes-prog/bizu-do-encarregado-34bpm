/* Dúvidas do Encarregado – base de perguntas e respostas + IA que responde usando a base.
   Respostas resumidas a partir do MAPPA, CEDM, CPPM, MAGEF, Res. 5.213/2022-CG, Ofícios Circulares da CPM e das orientações
   do Bizu do Encarregado. Sempre conferir a redação vigente e validar com o NJD. */
(function () {
  'use strict';
  var A = window.APF, $ = A.$, esc = A.esc;

  // p: pergunta · r: resposta · b: base legal · t: procedimentos (ids) / temas
  A.DUVIDAS = [
    // ---------------- gerais
    { p: 'Como contar prazo em dias úteis?', r: 'Exclui-se o dia do recebimento e conta-se a partir do primeiro dia útil seguinte; sábados, domingos e feriados não contam. Se o último dia cair em dia sem expediente, prorroga-se para o próximo dia útil.', b: 'MAPPA (contagem de prazos)', t: ['geral'] },
    { p: 'Prazo do processo é contado em dias corridos ou úteis?', r: 'O prazo para conclusão do processo/procedimento (SAD, PCD, RIP, AO, IPM) é em dias corridos, começando no dia seguinte ao recebimento dos autos pelo encarregado. Já os prazos de defesa (defesa prévia, alegações, RED) são em dias úteis.', b: 'MAPPA; CPPM art. 20 (IPM)', t: ['geral'] },
    { p: 'O que é sobrestamento e o que posso fazer durante ele?', r: 'É a suspensão do prazo por motivo justificado (férias, licença médica impeditiva, aguardo de laudo/documento externo). Durante o sobrestamento não se praticam atos formais de instrução (oitivas, juntadas), mas podem ser expedidos ofícios e mensagens. O dessobrestamento deve ser comunicado assim que cessar o motivo.', b: 'MAPPA arts. 273, § 1º, e 548', t: ['geral'] },
    { p: 'Qual o prazo máximo de sobrestamento?', r: 'Regra geral de até 60 dias (art. 548 do MAPPA); nos casos do art. 273, § 1º, até 30 dias. No AO, o sobrestamento para documentos externos também é de no máximo 60 dias.', b: 'MAPPA arts. 273, § 1º, e 548; Res. 5.213/2022-CG', t: ['geral', 'sad', 'ao'] },
    { p: 'Como numerar as folhas dos autos?', r: 'Numeração cronológica no canto superior direito, rubricada. Verso com conteúdo recebe o número com "v" (ex.: 5v); verso em branco recebe a inscrição "EM BRANCO". Não use marca-texto, sublinhado ou destaques.', b: 'MAPPA; Of. Circ. 00855.1.1/2024-CPM', t: ['geral'] },
    { p: 'Qual fonte e formatação usar nas peças?', r: 'Nos disciplinares, Rawline (ou Arial) 11, texto justificado, cabeçalho completo apenas na primeira folha. O Bizu gera as peças nesse padrão sobre a folha do 34º BPM.', b: 'Of. Circ. 00855.1.1/2024-CPM; Manual de Elaboração de Documentos', t: ['geral', 'sad', 'pcd'] },
    { p: 'Posso ser encarregado de procedimento contra militar mais antigo?', r: 'Não. O encarregado deve ter precedência hierárquica sobre o acusado/investigado. Se surgirem indícios de envolvimento de militar mais antigo, pare os atos em relação a ele, registre e suscite o impedimento à autoridade delegante.', b: 'MAPPA art. 178', t: ['geral', 'sad', 'pcd', 'ipm'] },
    { p: 'O ofício de remessa entra na contagem de folhas?', r: 'Não. O ofício de remessa é a última folha, numerada e rubricada, mas o total informado nele não inclui o próprio ofício.', b: 'Orientação do Bizu do Encarregado; MAPPA', t: ['geral'] },
    { p: 'Como juntar provas digitais (vídeos, áudios, prints)?', r: 'Grave em mídia ou repositório institucional, descreva o conteúdo nos autos e registre o código HASH do arquivo para garantir a integridade. Junte o termo/relatório de extração.', b: 'MAPPA; orientações do Bizu (RIP)', t: ['geral', 'rip'] },
    { p: 'Como notificar militar pelo Painel Administrativo (PA)?', r: 'Envie a notificação pelo PA e junte aos autos a mensagem e o relatório de leitura/acesso, que comprova a ciência e o horário.', b: 'MAPPA; Of. Circ. 00855.1.1/2024-CPM', t: ['geral', 'cedmu', 'rip', 'li'] },
    // ---------------- oitivas
    { p: 'Com quanta antecedência notifico testemunhas e o acusado?', r: 'Testemunhas, vítima e reclamante: mínimo de 24 horas. Interrogatório do acusado: mínimo de 48 horas. Com vários acusados, cada um é notificado com 24 horas de antecedência do interrogatório dos demais. A notificação deve conter data, horário e local.', b: 'Of. Circ. 00855.1.1/2024-CPM; Of. Circ. 1.067.1.1/2023-CPM', t: ['oitivas', 'sad', 'pcd', 'pad'] },
    { p: 'Qual a ordem das oitivas?', r: 'Em regra: vítima/reclamante, testemunhas do processo, testemunhas da defesa e, por último, o interrogatório do acusado (último ato da instrução). Cada testemunha é ouvida isoladamente.', b: 'Of. Circ. 1.067.1.1/2023-CPM; MAPPA', t: ['oitivas', 'sad', 'pcd', 'pad', 'pads'] },
    { p: 'Quantas testemunhas podem ser ouvidas?', r: 'No PCD e na SAD, até 3 do processo e 3 da defesa. No PAD, a defesa pode indicar até 5. No RIP, entre 1 e 3 termos formais, apenas quando não houver outros meios de prova.', b: 'MAPPA; modelos referenciais do MAPPA', t: ['oitivas', 'sad', 'pcd', 'pad', 'rip'] },
    { p: 'A vítima/reclamante presta compromisso?', r: 'Não. O ofendido/reclamante não presta compromisso, mas deve ser advertido sobre a denunciação caluniosa e a comunicação falsa de crime (arts. 343 e 344 do CPM; 339 e 340 do CP).', b: 'CPPM art. 311; CPM arts. 343 e 344', t: ['oitivas', 'sad', 'pcd', 'ipm', 'recl', 'rip'] },
    { p: 'O que fazer se a testemunha for contraditada?', r: 'A contradita é feita logo após a qualificação. Se acolhida, a pessoa é ouvida como informante, sem compromisso, registrando-se o fato no termo.', b: 'MAPPA; CPPM (subsidiário)', t: ['oitivas'] },
    { p: 'Como registrar a palavra à defesa no termo?', r: 'Em todas as oitivas registre "DADA A PALAVRA À DEFESA:" seguido das perguntas e respostas ou de "nada perguntou". Se o acusado notificado não compareceu, registre que foi notificado e não compareceu.', b: 'Of. Circ. 00855.1.1/2024-CPM', t: ['oitivas', 'sad', 'pcd', 'pad'] },
    { p: 'E se o acusado ficar em silêncio no interrogatório?', r: 'Silêncio total: não se digitam perguntas; registre apenas a advertência do direito ao silêncio e a opção do acusado, encerrando o termo. Silêncio parcial: registre só as perguntas respondidas (e as da defesa). O comparecimento é obrigatório, mesmo para ficar em silêncio.', b: 'CF art. 5º, LXIII; Of. Circ. 671/2023-CPM', t: ['oitivas', 'sad', 'pcd', 'pad', 'pads', 'ipm'] },
    { p: 'A vítima se sente intimidada com a presença do acusado. O que fazer?', r: 'O acusado se retira e permanece apenas o seu defensor, registrando-se a circunstância no termo.', b: 'MAPPA; CPP art. 217 (subsidiário)', t: ['oitivas'] },
    { p: 'Posso fazer oitiva por videoconferência?', r: 'Sim, nos termos da norma interna que regula a videoconferência, registrando no termo o meio utilizado e a identificação dos participantes.', b: 'ICCPM/BM nº 08/2022', t: ['oitivas'] },
    { p: 'A testemunha não sabe ler ou escrever. Como faço?', r: 'Leia o termo em voz alta e colha a assinatura a rogo, na presença de duas testemunhas, que também assinam.', b: 'MAPPA', t: ['oitivas', 'recl'] },
    // ---------------- SAD
    { p: 'A defesa prévia na SAD é obrigatória?', r: 'Não, é facultativa. O prazo é de 2 dias úteis a partir do dia útil seguinte à notificação. Se não for apresentada, NÃO se nomeia defensor ad hoc por esse motivo.', b: 'MAPPA art. 289, III', t: ['sad'] },
    { p: 'Qual o prazo da SAD?', r: '30 dias corridos a partir do recebimento dos autos pelo sindicante, prorrogáveis por mais 10, observados eventuais sobrestamentos.', b: 'MAPPA art. 273', t: ['sad'] },
    { p: 'Qual o prazo das RED finais na SAD?', r: '5 dias úteis para um sindicado; 10 dias úteis quando houver dois ou mais sindicados.', b: 'MAPPA; modelo de notificação do Bizu', t: ['sad'] },
    { p: 'Qual a diferença entre Termo de Abertura e TAV?', r: 'O Termo de Abertura certifica o início da sindicância (após portaria e anexos). O TAV (Termo de Abertura de Vista) entrega os autos à defesa para manifestação. São peças diferentes.', b: 'MAPPA; modelos do Bizu', t: ['sad'] },
    { p: 'Juntei um documento depois das RED. E agora?', r: 'Qualquer juntada após as razões escritas de defesa exige NOVO TAV com novo prazo, sob pena de nulidade por cerceamento de defesa.', b: 'MAPPA art. 302, § 1º; Of. Circ. 00855.1.1/2024-CPM', t: ['sad', 'pcd', 'pad'] },
    { p: 'A instrução mostrou outro tipo disciplinar. Posso mudar a imputação?', r: 'Sim (mutatio libelli): readeque a imputação no TAV final, descrevendo o fato e a nova capitulação, e reabra o prazo integral de defesa.', b: 'MAPPA', t: ['sad', 'pcd', 'pad'] },
    { p: 'O sindicante pode propor advertência ou repreensão verbal?', r: 'Não. A medida do art. 10 do CEDM não é proposta pelo encarregado; cabe ao CEDMU e ao comandante na solução.', b: 'CEDM art. 10; Of. Circ. 00855.1.1/2024-CPM', t: ['sad', 'pcd'] },
    // ---------------- PCD
    { p: 'Qual o prazo do PCD?', r: '15 dias corridos, prorrogáveis por 10. As alegações de defesa têm prazo de 5 dias úteis.', b: 'MAPPA arts. 37 a 50', t: ['pcd'] },
    { p: 'Como tipificar a conduta no TAV do PCD?', r: 'Descreva o fato de forma sucinta e capitule no CEDM. Se o tipo tiver vários núcleos, especifique o violado. Se for norma em branco, cite a norma complementar com "c/c".', b: 'ICCPM/BM nº 01/2014, art. 78', t: ['pcd', 'sad'] },
    { p: 'No PCD sempre há interrogatório?', r: 'Não. No PCD o interrogatório é excepcional: só se necessário ou a pedido da defesa.', b: 'MAPPA; modelo do Bizu', t: ['pcd'] },
    { p: 'Quando o PCD vai direto para relatório, sem RED final?', r: 'Se a justificação ou absolvição estiver provada de plano, faz-se relatório de arquivamento. Se houver confissão ou prova suficiente, relatório tipificando. Nos dois casos, sem RED final; caso contrário, segue a instrução.', b: 'MAPPA itens 11.1 e 11.2', t: ['pcd'] },
    { p: 'O comunicado não apresentou defesa. O que faço?', r: 'Lavre o termo de revelia, nomeie defensor ad hoc com precedência hierárquica sobre o acusado (se mais moderno, deve estar na inatividade e inscrito na OAB), notifique o acusado da nomeação e reabra o prazo com novo TAV ao defensor.', b: 'MAPPA', t: ['pcd', 'sad', 'pad'] },
    // ---------------- PAV
    { p: 'No PAV, o laudo pericial é obrigatório?', r: 'Não. Sem perícia no local, verifique perícia posterior ou indireta (fotos). A ausência do laudo deve ser justificada no relatório.', b: 'MAGEF item 9.4.3.4', t: ['pavl', 'pavo'] },
    { p: 'O que é uso regular da viatura?', r: 'É a condução por militar habilitado e credenciado, escalado em atividade policial e em atuação responsável, sem culpa ou dolo. Quando o condutor é militar, o relatório deve dizer expressamente se houve ou não uso regular.', b: 'MAGEF itens 9.3.3 e 9.3.4', t: ['pavl', 'pavo'] },
    { p: 'O que o relatório do PAV precisa conter?', r: 'O valor exato a ressarcir; as circunstâncias e o responsável (Militar, Civil ou Estado); a forma de ressarcimento ou a negativa. Se o responsável for civil, qualificação completa e endereço.', b: 'MAGEF item 9.4', t: ['pavl', 'pavo'] },
    { p: 'Como abrir vista no PAV?', r: 'Militar ou servidor da PMMG: pelo SICOR, tramitando o processo ao interessado. Civil: notificação escrita com cópia de REDS, oitivas, laudos e orçamentos. Prazo de 5 dias úteis; o silêncio é recusa tácita.', b: 'MAGEF itens 9.4.4.1 a 9.4.4.6', t: ['pavl', 'pavo'] },
    { p: 'Como obter o orçamento da viatura locada?', r: 'Pelo Portal de Serviços da Intranet: "Processo de Avarias – Viaturas Locadas". O pedido por e-mail à locadora deixou de ser o meio.', b: 'Orientação do Bizu (PAV Frota Locada)', t: ['pavl'] },
    { p: 'Quando há perda total na frota orgânica?', r: 'Quando o custo de recuperação ultrapassa 40% do valor de mercado (tabela do IPVA mais adaptações operacionais), conforme Laudo Técnico de Avaliação da CPARM.', b: 'MAGEF item 9.7.4', t: ['pavo'] },
    { p: 'Quantos orçamentos preciso na frota orgânica?', r: 'Três orçamentos (de preferência: um do compromitente, um da PMMG via contrato de manutenção e um de oficina com capacidade técnica). Se a viatura já foi reparada, junte a certidão de satisfatoriedade.', b: 'MAGEF item 9.7', t: ['pavo'] },
    // ---------------- LI / RIP
    { p: 'Na entrevista do LI preciso advertir o militar do direito ao silêncio?', r: 'Sim, se ele for eventual interessado nos fatos. A advertência vai na mesma frase de abertura do termo, sem parágrafo isolado.', b: 'MAPPA art. 100, I; CF art. 5º, LXIII', t: ['li'] },
    { p: 'O que o relatório do LI deve concluir?', r: 'Se há ou não indícios de materialidade e/ou autoria e de quem é a competência (PM, outro órgão), sugerindo instauração (PCD, SAD, PADS, IPM), remessa a outro órgão ou arquivamento.', b: 'MAPPA art. 100', t: ['li'] },
    { p: 'No RIP posso sugerir a instauração de SAD ou PCD?', r: 'Não. Havendo indícios, a conclusão é apenas "remeto os autos à autoridade delegante para os fins de direito", sem parecer, sem sugestão de procedimento e sem citar artigo do CEDM. Sem indícios, conclui-se pelo arquivamento, indicando a causa de justificação ou absolvição.', b: 'MAPPA (modelo referencial do RIP)', t: ['rip'] },
    { p: 'Qual o prazo do RIP?', r: 'Fixado no despacho, de 5 a 15 dias corridos conforme a complexidade, contados do dia seguinte ao recebimento; prorrogável por 10.', b: 'MAPPA (modelo de despacho do RIP)', t: ['rip'] },
    { p: 'Devo ouvir o militar investigado no RIP?', r: 'É possível (de preferência por quesitos via PA), mas em casos graves, com necessidade de sigilo, o investigado não deve ser ouvido nesta fase e o RIP recebe caráter RESERVADO.', b: 'MAPPA (modelo referencial do RIP)', t: ['rip'] },
    // ---------------- IPM / IPD
    { p: 'Qual o prazo do IPM?', r: '40 dias a contar da instauração, prorrogáveis por mais 20; 20 dias se o indiciado estiver preso.', b: 'CPPM art. 20', t: ['ipm'] },
    { p: 'Quem pode ser escrivão no IPM?', r: 'Se o indiciado for oficial, um capitão ou tenente; nos demais casos, sargento, subtenente ou suboficial. O escrivão presta compromisso.', b: 'CPPM art. 11', t: ['ipm'] },
    { p: 'Quando se consuma a deserção?', r: 'Quando a ausência sem licença ultrapassa oito dias. Só então se lavram a parte e o termo de deserção.', b: 'CPM art. 187; CPPM arts. 451 a 457', t: ['ipd'] },
    // ---------------- AO
    { p: 'No AO há fase de defesa?', r: 'Não. O acidentado atua como interessado e principal fonte de informação. Não há prazo mínimo de notificação e a juntada da notificação não é obrigatória.', b: 'Res. 5.213/2022-CG', t: ['ao'] },
    { p: 'Qual o prazo do AO?', r: '15 dias corridos, prorrogáveis por 10; sobrestamento para documentos externos de até 60 dias.', b: 'Res. 5.213/2022-CG; MAPPA', t: ['ao'] },
    { p: 'Lesão preexistente ou moléstia profissional no AO: o que fazer?', r: 'É obrigatório submeter à JCS/JRS (com consultoria da TeleJCS). Sem esse parecer, o AO não pode ser solucionado.', b: 'Res. 5.213/2022-CG', t: ['ao'] },
    { p: 'Quem pede os documentos médicos do militar acidentado?', r: 'O próprio militar, pois só ele pode requisitá-los. O encarregado solicita ao acidentado que os apresente.', b: 'Res. 5.213/2022-CG', t: ['ao'] },
    // ---------------- PAD / PADS / CEDMU
    { p: 'Qual o prazo para instalar o PAD?', r: 'A reunião de instalação deve ocorrer em até 10 dias corridos da publicação da portaria. O prazo da apuração (40 dias, +20) começa no 1º dia útil seguinte à instalação.', b: 'MAPPA; orientação do Bizu (PAD)', t: ['pad'] },
    { p: 'Posso ouvir testemunhas na reunião de instalação do PAD?', r: 'Não. Na instalação não se faz interrogatório, oitiva nem diligência; é apenas compromisso, autuação, defensor e arguição de impedimento/suspeição.', b: 'MAPPA art. 377, § 2º', t: ['pad'] },
    { p: 'A CPAD pode se reunir sem um dos membros?', r: 'Não. É vedada reunião sem a totalidade dos membros; a ausência deve ser registrada em ata como incidente.', b: 'MAPPA (modelos referenciais do PAD)', t: ['pad'] },
    { p: 'Qual a antecedência da notificação para a reunião do CEDMU?', r: 'Mínimo de 48 horas, com registro do horário da ciência (presencial) ou relatório de leitura (PA). Notificação fora do prazo pode anular a reunião.', b: 'MAPPA art. 546; CEDM art. 83', t: ['cedmu'] },
    { p: 'O CEDMU sugere o tipo de recompensa?', r: 'Não. Desde a Res. Conjunta 5.403/2024, o CEDMU emite apenas parecer FAVORÁVEL ou NÃO FAVORÁVEL.', b: 'Res. Conjunta nº 5.403/2024, art. 12', t: ['cedmu'] },
    { p: 'O voto vencido no CEDMU precisa ser justificado?', r: 'Sim. Se o parecer for por maioria, o voto vencido deve ser justificado na ata.', b: 'MAPPA (modelo de ata do CEDMU)', t: ['cedmu'] }
  ];

  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' '); }
  var STOP = { de: 1, da: 1, do: 1, das: 1, dos: 1, a: 1, o: 1, e: 1, em: 1, no: 1, na: 1, para: 1, por: 1, com: 1, um: 1, uma: 1, que: 1, qual: 1, como: 1, se: 1, os: 1, as: 1, eu: 1, posso: 1, devo: 1, faco: 1, e: 1, ou: 1, ao: 1, pelo: 1, pela: 1 };
  function tokens(s) { return norm(s).split(/\s+/).filter(function (w) { return w.length > 2 && !STOP[w]; }); }
  A.buscarDuvidas = function (q, proc, n) {
    var tq = tokens(q);
    return A.DUVIDAS.map(function (d, i) {
      var txt = norm(d.p + ' ' + d.r + ' ' + d.b + ' ' + d.t.join(' ')), tp = norm(d.p), s = 0;
      tq.forEach(function (w) { if (txt.indexOf(w) >= 0) s += 1; if (tp.indexOf(w) >= 0) s += 1.5; });
      if (proc && d.t.indexOf(proc) >= 0) s += tq.length ? 1.5 : 1;
      if (proc && proc !== 'todos' && d.t.indexOf(proc) < 0 && d.t.indexOf('geral') < 0 && d.t.indexOf('oitivas') < 0) s -= 2;
      return { d: d, i: i, s: s };
    }).filter(function (x) { return tq.length ? x.s > 0.9 : (!proc || proc === 'todos' || x.d.t.indexOf(proc) >= 0); })
      .sort(function (a, b) { return b.s - a.s; }).slice(0, n || 50);
  };

  // ---------------------------------------------------------- tela
  var historico = [], filtro = 'todos', pend = null;
  function chips() {
    var usados = {}; A.DUVIDAS.forEach(function (d) { d.t.forEach(function (t) { usados[t] = 1; }); });
    var ops = [['todos', 'Todos'], ['geral', 'Gerais'], ['oitivas', 'Oitivas']].concat(A.ORDEM.filter(function (id) { return usados[id]; }).map(function (id) { return [id, A.PROCS[id].sigla]; }));
    $('#dv-chips').innerHTML = ops.map(function (o) { return '<button class="chip' + (o[0] === filtro ? ' ativo' : '') + '" data-dv-filtro="' + o[0] + '">' + esc(o[1]) + '</button>'; }).join('');
  }
  function lista() {
    var q = $('#dv-busca').value, r = A.buscarDuvidas(q, filtro);
    $('#dv-lista').innerHTML = r.length ? r.map(function (x) {
      return '<details class="dv-item"><summary>' + esc(x.d.p) + '</summary><p>' + esc(x.d.r) + '</p><p class="muted">📚 ' + esc(x.d.b) + '</p></details>';
    }).join('') : '<p class="muted">Nada encontrado na base. Use <b>Perguntar à IA</b> abaixo.</p>';
  }
  function renderConversa() {
    $('#dv-conversa').innerHTML = historico.map(function (h) {
      if (h.role === 'user') return '<div class="as-msg eu">' + esc(h.text) + '</div>';
      return '<div class="as-msg ia">' + A.formatarIA(h.text) + (h.fontes ? '<p class="muted">Base consultada: ' + h.fontes.map(esc).join(' · ') + '</p>' : '') +
        '<div class="acoes-linha"><button class="btn sec mini" data-dv-copiar="' + historico.indexOf(h) + '">📋 Copiar</button></div></div>';
    }).join('');
  }
  A.formatarIA = function (t) { return esc(t).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/^#+\s*(.+)$/gm, '<b>$1</b>').replace(/^\s*[-*]\s+/gm, '• ').replace(/\n/g, '<br>'); };

  var SISTEMA = 'Você é o "Tira-dúvidas do Encarregado" do Núcleo de Justiça e Disciplina do 34º BPM (PMMG). Responda dúvidas de encarregados, sindicantes, ' +
    'presidentes de CPAD e escrivães sobre procedimentos administrativos e de Polícia Judiciária Militar (MAPPA – Res. Conj. 4.220/2012; CEDM – Lei 14.310/2002; ' +
    'CPPM; CPM; MAGEF – Res. 5.142/2021; Res. 5.213/2022-CG; Manual de PJM BEPM 09/2024; ICCPM/BM; Ofícios Circulares da CPM). ' +
    'Use PRIMEIRO os trechos da BASE DO NJD fornecidos; complemente com seu conhecimento apenas se tiver segurança. Responda em português, direto ao ponto: ' +
    '1) resposta objetiva; 2) passo a passo, se couber; 3) "Base legal:" com os dispositivos. Se não tiver certeza de um artigo, prazo ou da vigência, diga claramente ' +
    'e recomende conferir no MAPPA anotado ou com o NJD. Nunca invente dispositivos, números ou prazos. Não peça nem repita dados pessoais.';

  function perguntar() {
    var q = $('#dv-pergunta').value.trim() || $('#dv-busca').value.trim();
    if (!q) { A.toast('Escreva a sua dúvida.'); return; }
    if (A.pref.ia === 'off') { $('#dv-config').hidden = false; A.toast('Escolha um modo de IA (o copiar e colar é grátis e sem chave).', 6000); return; }
    var base = A.buscarDuvidas(q, filtro === 'todos' ? '' : filtro, 6).map(function (x) { return x.d; });
    var ctx = base.map(function (d, i) { return '[' + (i + 1) + '] P: ' + d.p + '\nR: ' + d.r + '\nBase: ' + d.b; }).join('\n\n');
    var proc = filtro !== 'todos' && A.PROCS[filtro] ? A.PROCS[filtro] : null;
    var texto = (proc ? 'PROCEDIMENTO: ' + proc.sigla + ' – ' + proc.nome + ' (' + (proc.legislacao || []).join('; ') + ')\n\n' : '') +
      'BASE DO NJD (trechos relacionados):\n' + (ctx || '(nenhum trecho relacionado)') + '\n\nDÚVIDA DO ENCARREGADO: ' + q;
    var mapa = A.estado && A.pref.anonimizar ? A.mapaAnonimizacao() : [];
    if (mapa.length) texto = A.anonimizar(texto, mapa);
    historico.push({ role: 'user', text: q }); $('#dv-pergunta').value = ''; renderConversa();
    var fontes = base.slice(0, 4).map(function (d) { return d.b; });
    if (A.pref.ia === 'copiar') {
      pend = { mapa: mapa, fontes: fontes };
      var txt = 'INSTRUÇÕES:\n' + SISTEMA + '\n\n' + texto;
      $('#dv-colar').hidden = false;
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { A.toast('Pergunta copiada. Cole no Gemini, ChatGPT ou Claude e traga a resposta.', 6000); })
        .catch(function () { $('#dv-resposta').value = txt; A.toast('Copie o texto da caixa, cole na IA e substitua pela resposta.', 6000); });
      return;
    }
    $('#dv-perguntar').disabled = true; $('#dv-perguntar').textContent = 'Pensando…';
    A.chamarIA({ sistema: SISTEMA, usuario: texto, json: false, mapa: mapa })
      .then(function (t) { historico.push({ role: 'model', text: A.desanonimizar(t, mapa), fontes: fontes }); })
      .catch(function (e) { historico.push({ role: 'model', text: '⚠️ ' + e.message }); })
      .then(function () { renderConversa(); $('#dv-perguntar').disabled = false; $('#dv-perguntar').textContent = '🤖 Perguntar à IA'; });
  }

  A.abrirDuvidas = function (proc) {
    filtro = proc || filtro;
    $('#dv-modo').textContent = { off: 'IA desligada', copiar: 'IA: copiar e colar (grátis)', gemini: 'IA: Gemini com sua chave', navegador: 'IA do navegador' }[A.pref.ia];
    $('#dv-config').hidden = A.pref.ia !== 'off';
    chips(); lista(); renderConversa();
  };

  document.addEventListener('input', function (e) { if (e.target.id === 'dv-busca') lista(); });
  document.addEventListener('keydown', function (e) { if (e.target && e.target.id === 'dv-pergunta' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); perguntar(); } });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.dvFiltro) { filtro = b.dataset.dvFiltro; chips(); lista(); }
    if (b.id === 'dv-perguntar') perguntar();
    if (b.id === 'dv-processar') {
      var r = $('#dv-resposta').value.trim(); if (!r) { A.toast('Cole a resposta da IA.'); return; }
      historico.push({ role: 'model', text: A.desanonimizar(r, pend ? pend.mapa : []), fontes: pend && pend.fontes });
      $('#dv-resposta').value = ''; $('#dv-colar').hidden = true; renderConversa();
    }
    if (b.dataset.dvCopiar) { var h = historico[+b.dataset.dvCopiar], u = historico[+b.dataset.dvCopiar - 1];
      var t = (u ? 'Dúvida: ' + u.text + '\n\n' : '') + 'Resposta: ' + h.text + '\n\n(Bizu do Encarregado – 34º BPM. Confira com o NJD.)';
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { A.toast('Copiado.'); }); }
    if (b.id === 'dv-limpar') { historico = []; renderConversa(); }
    if (b.dataset.dvModo) {
      if (!A.pref.ia_termo && !window.confirm('Ao usar a IA, a pergunta vai para o serviço de IA que VOCÊ escolher, conforme os termos dele. Dados pessoais são anonimizados. Concorda?')) return;
      A.pref.ia_termo = true; A.pref.ia = b.dataset.dvModo; A.salvarPref();
      if (b.dataset.dvModo === 'gemini' && !A.chaveIA()) { var k = window.prompt('Cole sua chave gratuita do Gemini (aistudio.google.com/apikey):'); if (k) A.definirChaveIA(k.trim()); }
      A.abrirDuvidas();
    }
  });
})();
