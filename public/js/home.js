const myModal = new bootstrap.Modal("#transaction-modal");
let logged = sessionStorage.getItem("logged");
const session = localStorage.getItem("session");
let data = {
  transactions: [],
};

document.getElementById("button-logout").addEventListener("click", logout);
document
  .getElementById("transactions-button")
  .addEventListener("click", function () {
    window.location.href = "transactions.html";
  });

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

    getCashIn();
    getCashOut();
    getTotal();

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

  getCashIn();
  getCashOut();
  getTotal();
}

function logout() {
  sessionStorage.removeItem("logged");
  localStorage.removeItem("session");

  window.location.href = "index.html";
}

function getCashIn() {
  const transactions = data.transactions;

  const cashIn = transactions.filter((item) => item.type === "1");

  if (cashIn.length) {
    let cashInHtml = ``;
    let limit = cashIn.length > 5 ? 5 : cashIn.length;

    for (let index = 0; index < limit; index++) {
      const value = cashIn[index].value || 0;

      cashInHtml += `
      <div class="row mb-4">
        <div class="col-12">
            <h3 class="fs-2">R$ ${value.toFixed(2)}</h3>
            <div class="container p-0">
                <div class="row">
                    <div class="col-12 col-md-8">
                        <p>${cashIn[index].description || "Sem descrição"}</p>
                    </div>
                    <div class="col-12 col-md-3 d-flex justify-content-end">
                        <p>${cashIn[index].date || ""}</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
      `;
    }

    document.getElementById("cash-in-list").innerHTML = cashInHtml;
  }
}

function getCashOut() {
  const transactions = data.transactions;

  const cashOut = transactions.filter((item) => item.type === "2");

  if (cashOut.length) {
    let cashOutHtml = ``;
    let limit = cashOut.length > 5 ? 5 : cashOut.length;

    for (let index = 0; index < limit; index++) {
      const value = cashOut[index].value || 0;

      cashOutHtml += `
      <div class="row mb-4">
        <div class="col-12">
            <h3 class="fs-2">R$ ${value.toFixed(2)}</h3>
            <div class="container p-0">
                <div class="row">
                    <div class="col-12 col-md-8">
                        <p>${cashOut[index].description || "Sem descrição"}</p>
                    </div>
                    <div class="col-12 col-md-3 d-flex justify-content-end">
                        <p>${cashOut[index].date || ""}</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
      `;
    }

    document.getElementById("cash-out-list").innerHTML = cashOutHtml;
  }
}

function getTotal() {
  const transaction = data.transactions;
  let total = 0;

  transaction.forEach((item) => {
    const value = parseFloat(item.value) || 0;
    if (item.type === "1") {
      total += value;
    } else {
      total -= value;
    }
  });

  document.getElementById("total").innerHTML = `R$ ${total.toFixed(2)}`;
}

function saveData(data) {
  localStorage.setItem(logged, JSON.stringify(data));
}
