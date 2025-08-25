const storedPin = 1234;
const transactionData = [];

// functions to get input values
function getInputValueNumber(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  const inputFieldValueNumber = parseInt(inputFieldValue);
  return inputFieldValueNumber;
}

function getInputValue(id) {
  const inputField = document.getElementById(id);
  const inputFieldValue = inputField.value;
  return inputFieldValue;
}

// functions to get innerText
function getInputTextNumber(id) {
  const inputField = document.getElementById(id);
  const inputFieldText = inputField.innerText;
  const inputFieldTextNumber = parseInt(inputFieldText);
  return inputFieldTextNumber;
}

// function to set innerText
function setInnerText(value) {
  const availableBalance = document.getElementById("available-balance");
  availableBalance.innerText = value;
}

// function to handle toggle
function toggleHandle(id) {
  const forms = document.getElementsByClassName("forms");
  for (const form of forms) {
    form.style.display = "none";
  }
  document.getElementById(id).style.display = "block";
}

// function to handle color toggle buttons
function colorToggleButton(id) {
  const formBtn = document.getElementsByClassName("form-btn");
  for (const btn of formBtn) {
    btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    btn.classList.add("border-[#0808081a]");
  }
  document.getElementById(id).classList.remove("border-[#0808081a]");
  document
    .getElementById(id)
    .classList.add("border-[#0874f2]", "bg-[#0874f20d]");
}

//  add money feature
document.getElementById("add-btn").addEventListener("click", function (e) {
  e.preventDefault();

  const bank = getInputValue("Bank");
  const accountNumber = document.getElementById("account-number").value;
  const addAmount = getInputValueNumber("add-amount");
  const pinNumber = getInputValueNumber("pin");
  const availableBalance = getInputTextNumber("available-balance");

  // checking valid add amount
  if (addAmount <= 0) {
    alert("Invalid Amount!");
    return;
  }

  // checking valid account number
  if (accountNumber.length < 11) {
    alert("Provide valid account number!");
    return;
  }
  // checking valid pin number
  if (pinNumber !== storedPin) {
    alert("Provide valid pin number!");
    return;
  }
  // finding totalNewBalance after adding money and updating it
  const NewTotalBalance = availableBalance + addAmount;
  setInnerText(NewTotalBalance);

  const data = {
    name: "Add Money",
    date: new Date().toLocaleTimeString(),
  };
  transactionData.push(data);
});

// cashout money feature
document.getElementById("withdraw-btn").addEventListener("click", function (e) {
  e.preventDefault();

  const withdrawAmount = getInputValueNumber("amount-withdraw");
  const availableBalance = getInputTextNumber("available-balance");

  if (withdrawAmount <= 0 || availableBalance < withdrawAmount) {
    alert("Invalid Amount!");
    return;
  }
  const agentNumber = document.getElementById("agent-number").value;
  const withdrawPin = getInputValueNumber("withdraw-pin");

  if (agentNumber.length < 11) {
    alert("Invalid Agent Number!");
    return;
  }
  if (withdrawPin !== storedPin) {
    alert("Invalid Pin!");
    return;
  }
  // finding totalNewBalance after withdrawing money and updating it
  const NewTotalBalance = availableBalance - withdrawAmount;
  setInnerText(NewTotalBalance);
  const data = {
    name: "Cash Out",
    date: new Date().toLocaleTimeString(),
  };
  transactionData.push(data);
});

// transfer money feature
document.getElementById("send-btn").addEventListener("click", function (e) {
  e.preventDefault();
  const availableBalance = getInputTextNumber("available-balance");
  const sendAmount = getInputValueNumber("send-amount");
  const NewTotalBalance = availableBalance - sendAmount;
  setInnerText(NewTotalBalance);

  const data = {
    name: "Transfer Money",
    date: new Date().toLocaleTimeString(),
  };
  transactionData.push(data);
});

// get bonus feature
document.getElementById("bonus-btn").addEventListener("click", function (e) {
  e.preventDefault();
  const bonusCouponNumber = getInputValueNumber("bonus-coupon");
  if (bonusCouponNumber <= 0) {
    alert("Invalid Coupon!");
    return;
  }
  alert("You got a Bonus Coupon!!!");
});

// pay bill feature
document.getElementById("pay-btn").addEventListener("click", function (e) {
  e.preventDefault();
  const payBillAmount = getInputValueNumber("pay-bill-amount");
  const availableBalance = getInputTextNumber("available-balance");
  if (payBillAmount <= 0 || availableBalance < payBillAmount) {
    alert("Invalid Amount!");
    return;
  }
  const NewTotalBalance = availableBalance - payBillAmount;
  setInnerText(NewTotalBalance);
  const data = {
    name: "Pay Bill",
    date: new Date().toLocaleTimeString(),
  };
  transactionData.push(data);
});

// transaction feature
document
  .getElementById("transaction-click")
  .addEventListener("click", function () {
    const transactionContainer = document.getElementById(
      "transaction-data-container"
    );
    transactionContainer.innerHTML = "";
    for (const data of transactionData) {
      const div = document.createElement("div");
      div.innerHTML = `<div
            class="flex justify-between items-center bg-white rounded-xl p-4 border-1 border-[#0808081a] mb-3"
          >
            <div class="flex items-center">
              <div class="p-3 bg-[#F4F5F7] rounded-full">
                <img src="./assets/purse1.png" alt="" />
              </div>
              <div class="ml-3">
                <h1 class="font-bold">${data.name}</h1>
                <p>${data.date}</p>
              </div>
            </div>
            <i class="fa-solid fa-ellipsis-vertical"></i>
          </div>`;

      transactionContainer.appendChild(div);
    }
  });

// toggle feature
document
  .getElementById("add-money-click")
  .addEventListener("click", function () {
    toggleHandle("add-money");
    colorToggleButton("add-money-click");
  });

document.getElementById("cashout-click").addEventListener("click", function () {
  toggleHandle("cashout");
  colorToggleButton("cashout-click");
});
document
  .getElementById("transfer-money-click")
  .addEventListener("click", function () {
    toggleHandle("transfer-money");
    colorToggleButton("transfer-money-click");
  });
document.getElementById("bonus-click").addEventListener("click", function () {
  toggleHandle("bonus");
  colorToggleButton("bonus-click");
});
document
  .getElementById("pay-bill-click")
  .addEventListener("click", function () {
    toggleHandle("pay-bill");
    colorToggleButton("pay-bill-click");
  });
document
  .getElementById("transaction-click")
  .addEventListener("click", function () {
    toggleHandle("transaction");
    colorToggleButton("transaction-click");
  });
