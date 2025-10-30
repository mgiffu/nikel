const myModal = new bootstrap.Modal("#transaction-modal");
let logged = sessionStorage.getItem("logged");
const session = localStorage.getItem("session");
let data = {
  transactions: [],
};

document.getElementById("button-logout").addEventListener("click", logout);

//ADICIONAR LANÇAMENTO
document
  .getElementById("transaction-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const value = parseFloat(document.getElementById("value-input").value);
    const description = document.getElementById("description-input").value;
    const date = document.getElementById("date-input").value;
    const type = document.querySelector(
      'input[name = "type-input"]:checked'
    ).value;

    if (isNaN(value) || value <= 0) {
      alert("Por favor, insira um valor válido.");
      return;
    }

    data.transactions.unshift({
      value: value,
      type: type,
      description: description,
      date: date,
    });

    saveData(data);
    e.target.reset();
    myModal.hide();

    getTransactions();

    alert("Lançamento adicionado com sucesso.");
  });

checkLogged();

function checkLogged() {
  if (session) {
    sessionStorage.setItem("logged", session);
    logged = session;
  }

  if (!logged) {
    window.location.href = "index.html";
    return;
  }

  const dataUser = localStorage.getItem(logged);
  if (dataUser) {
    try {
      data = JSON.parse(dataUser);
      if (!data.transactions || !Array.isArray(data.transactions)) {
        data.transactions = [];
      }
    } catch (e) {
      console.error("Erro ao carregar dados:", e);
      data = { transactions: [] };
    }
  }

  getTransactions();
}

function logout() {
  sessionStorage.removeItem("logged");
  localStorage.removeItem("session");

  window.location.href = "index.html";
}

function getTransactions() {
  const transactions = data.transactions;
  let transactionsHtml = ``;

  if (transactions.length) {
    transactions.forEach((item) => {
      let type = "Entrada";

      if (item.type === "2") {
        type = "Saída";
      }

      const value = parseFloat(item.value) || 0;

      transactionsHtml += `
        <tr>
          <th scope="row">${item.date || ""}</th>
          <td>R$ ${value.toFixed(2)}</td>
          <td>${type}</td>
          <td>${item.description || "Sem descrição"}</td>
        </tr>
      `;
    });
  }
  document.getElementById("transactions-list").innerHTML = transactionsHtml;
}

function saveData(data) {
  localStorage.setItem(logged, JSON.stringify(data));
}
