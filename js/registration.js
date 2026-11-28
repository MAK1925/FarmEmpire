let regStep = 1;
let regData = {
  form: null,
  region: null,
  fieldHa: 0,
  tractor: null,
  farmName: ""
};

function renderRegistration() {
  const app = document.getElementById("app");
  
  if (regStep === 1) {
    app.innerHTML = `
      <div class="header"><h2>Шаг 1: Форма</h2></div>
      <div class="card">Выбери форму бизнеса:</div>
      ${BUSINESS_FORMS.map(f => `
        <button onclick="selectForm('${f.id}')">
          <strong>${f.name}</strong><br>
          <small>Старт: ${f.startMoney.toLocaleString()} ₽ · Налог: ${f.taxRate * 100}%</small>
        </button>
      `).join("")}
    `;
  } else if (regStep === 2) {
    app.innerHTML = `
      <div class="header"><h2>Шаг 2: Регион</h2></div>
      <div class="card">Где будет ферма?</div>
      ${REGIONS.map(r => `
        <button onclick="selectRegion('${r.id}')">
          <strong>${r.name}</strong><br>
          <small>Земля: ${r.landPricePerHa.toLocaleString()} ₽/га · Урожай: ${r.yieldBonus > 0 ? '+' : ''}${r.yieldBonus * 100}%</small>
        </button>
      `).join("")}
    `;
  } else if (regStep === 3) {
    app.innerHTML = `
      <div class="header"><h2>Шаг 3: Поле</h2></div>
      <div class="card">Сколько гектаров?</div>
      <button onclick="selectField(10)"><strong>10 гектаров</strong><br><small>Дешево</small></button>
      <button onclick="selectField(50)"><strong>50 гектаров</strong><br><small>Средне</small></button>
      <button onclick="selectField(100)"><strong>100 гектаров</strong><br><small>Крупно</small></button>
    `;
  } else if (regStep === 4) {
    app.innerHTML = `
      <div class="header"><h2>Шаг 4: Трактор</h2></div>
      <div class="card">Первый трактор:</div>
      ${TRACTORS.map(t => `
        <button onclick="selectTractor('${t.id}')">
          <strong>${t.name}</strong><br>
          <small>${t.power} л.с. · ${t.price.toLocaleString()} ₽</small>
        </button>
      `).join("")}
    `;
  } else if (regStep === 5) {
    app.innerHTML = `
      <div class="header"><h2>Шаг 5: Название</h2></div>
      <div class="card">Как назовем ферму?</div>
      <input type="text" id="farmNameInput" placeholder="Например: Заря" style="width:100%; padding:15px; border-radius:12px; border:1px solid #4a6a4a; background:#252a25; color:white; font-size:16px; margin-bottom:10px;">
      <button class="btn-primary" onclick="finishRegistration()">Завершить</button>
    `;
  }
}

function selectForm(id) { regData.form = id; regStep = 2; renderRegistration(); }
function selectRegion(id) { regData.region = id; regStep = 3; renderRegistration(); }
function selectField(ha) { regData.fieldHa = ha; regStep = 4; renderRegistration(); }
function selectTractor(id) { regData.tractor = TRACTORS.find(t => t.id === id); regStep = 5; renderRegistration(); }

function finishRegistration() {
  const name = document.getElementById("farmNameInput").value.trim();
  if (!name) return alert("Введи название!");

  const form = BUSINESS_FORMS.find(f => f.id === regData.form);
  const region = REGIONS.find(r => r.id === regData.region);
  
  let money = form.startMoney - (regData.fieldHa * region.landPricePerHa) - regData.tractor.price;
  let debt = 0;
  if (money < 0) {
    debt = Math.abs(money);
    money = 50000; 
  }

  const state = createInitialState();
  state.registered = true;
  state.farmName = name;
  state.form = regData.form;
  state.region = regData.region;
  state.fieldHa = regData.fieldHa;
  state.money = money;
  state.debt = debt; 
  state.tractors = [regData.tractor]; 
  state.combines = [COMBINES[0]];     
  
  saveGame(state);
  if (debt > 0) alert(`Банк выдал кредит на ${debt.toLocaleString()} ₽. Тебе выдан стартовый капитал 50 000 ₽!`);
  
  renderMain(state);
}
