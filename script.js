function gerar(pdf = false, print = false) {

  // ===== EMPRESA (Sem Nome quando vazio) =====
  let nomeEmpresa = document.getElementById('empresa').value;

  document.getElementById('rEmpresa').textContent =
    nomeEmpresa.trim() !== "" ? nomeEmpresa : "Sem Nome";

  // ===== DATA (corrigida sem bug de fuso, mantendo Invalid Date) =====
  let data = document.getElementById('data').value;

  if (data) {
    let partes = data.split("-");
    document.getElementById('rData').textContent =
      `${partes[2]}/${partes[1]}/${partes[0]}`;
  } else {
    document.getElementById('rData').textContent =
      new Date(data).toLocaleDateString('pt-BR'); // mantém "Invalid Date"
  }

  // ===== OBSERVAÇÕES =====
  document.getElementById('rObs').textContent =
    document.getElementById('obs').value;

  // ===== ASSINATURAS =====
  document.getElementById('rSolicitante').textContent =
    document.getElementById('solicitante').value || "Solicitante";

  document.getElementById('rAprovador').textContent =
    document.getElementById('aprovador').value || "Aprovador";

  // ===== TABELA =====
  const tabela = document.getElementById('tabelaItens');
  tabela.innerHTML = "";

  let totalGeral = 0;

  for (let i = 1; i <= 8; i++) {
    let item = document.getElementById(`item${i}`).value || "-";
    let qtd = Number(document.getElementById(`qtd${i}`).value) || 0;
    let valor = Number(document.getElementById(`valor${i}`).value) || 0;

    let total = qtd * valor;
    totalGeral += total;

    tabela.innerHTML += `
      <tr>
        <td>${item}</td>
        <td>${qtd}</td>
        <td>${valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
        <td>${total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
      </tr>
    `;
  }

  // ===== TOTAL =====
  document.getElementById('totalGeral').textContent =
    totalGeral.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  // ===== MOSTRAR RELATÓRIO =====
  const relatorio = document.getElementById('relatorio');
  relatorio.style.visibility = 'visible';
  relatorio.style.position = 'static';

  // ===== PDF OU IMPRESSÃO =====
  if (pdf) {
    html2pdf().from(relatorio).save();
  } else if (print) {
    window.print();
  }
}