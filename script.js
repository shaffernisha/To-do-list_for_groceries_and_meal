// --- DOM Elements for Meals ---
const mealInput = document.getElementById('mealInput');
const addMealBtn = document.getElementById('addMealBtn');
const mealList = document.getElementById('mealList');
const mealEmpty = document.getElementById('mealEmpty');
const mealCount = document.getElementById('mealCount');
const deleteAllMeals = document.getElementById('deleteAllMeals');

// --- DOM Elements for Market ---
const marketInput = document.getElementById('marketInput');
const addMarketBtn = document.getElementById('addMarketBtn');
const marketList = document.getElementById('marketList');
const marketEmpty = document.getElementById('marketEmpty');
const marketCount = document.getElementById('marketCount');
const deleteAllMarket = document.getElementById('deleteAllMarket');

// --- Event Listeners ---
addMealBtn.addEventListener('click', () => addTask('meal'));
addMarketBtn.addEventListener('click', () => addTask('market'));
mealInput.addEventListener('keypress', e => { if (e.key === 'Enter') addTask('meal'); });
marketInput.addEventListener('keypress', e => { if (e.key === 'Enter') addTask('market'); });

deleteAllMeals.addEventListener('click', () => clearAll('meal'));
deleteAllMarket.addEventListener('click', () => clearAll('market'));

// --- Add Task ---
function addTask(type) {
  const input = type === 'meal' ? mealInput : marketInput;
  const list = type === 'meal' ? mealList : marketList;
  const text = input.value.trim();

  if (!text) {
    alert(`Please enter a ${type === 'meal' ? 'meal' : 'shopping item'}!`);
    return;
  }

  const li = document.createElement('li');
  li.className = 'list-group-item task-item d-flex justify-content-between align-items-center';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'task-checkbox form-check-input';
  checkbox.addEventListener('click', () => li.classList.toggle('completed'));

  const span = document.createElement('span');
  span.textContent = text;
  span.className = 'flex-grow-1';

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'btn btn-danger btn-sm';
  deleteBtn.addEventListener('click', () => {
    li.remove();
    updateCount(type);
    checkEmpty(type);
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);
  list.appendChild(li);

  input.value = '';
  updateCount(type);
  checkEmpty(type);
}

// --- Clear All Tasks ---
function clearAll(type) {
  if (type === 'meal') mealList.innerHTML = '';
  else marketList.innerHTML = '';
  updateCount(type);
  checkEmpty(type);
}

// --- Empty check + counter update ---
function checkEmpty(type) {
  if (type === 'meal') mealEmpty.style.display = mealList.children.length === 0 ? 'block' : 'none';
  else marketEmpty.style.display = marketList.children.length === 0 ? 'block' : 'none';
}

function updateCount(type) {
  if (type === 'meal') mealCount.textContent = mealList.children.length;
  else marketCount.textContent = marketList.children.length;
}

// --- Initial State ---
checkEmpty('meal');
checkEmpty('market');
updateCount('meal');
updateCount('market');
