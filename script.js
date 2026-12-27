
const statsTab = document.getElementById("stats-tab");
const inventoryTab = document.getElementById("inventory-tab");

const statsContent = document.getElementById("stats-content");
const inventoryContent = document.getElementById("inventory-content");

statsTab.addEventListener("click", () => {
   statsContent.classList.remove("hidden");
   inventoryContent.classList.add("hidden");
});

inventoryTab.addEventListener("click", () => {
   inventoryContent.classList.remove("hidden");
   statsContent.classList.add("hidden");
});



const characterClass = document.getElementById("character-class");
const characterCard = document.querySelector(".character-card");
const characterName = document.getElementById("character-name");

const characters = {
   warrior: {
      name: "Громила",
      strength: 15,
      agility: 8,
      intelligence: 3,
      inventory: ["Меч", "Щит", "Зелье здоровья"]
   },

   mage: {
      name: "Магистр",
      strength: 3,
      agility: 7,
      intelligence: 18,
      inventory: ["Посох", "Книга заклинаний", "Мана"]
   },

   rogue: {
      name: "Тень",
      strength: 7,
      agility: 18,
      intelligence: 10,
      inventory: ["Кинжалы", "Плащ", "Отмычки"]
   }
};





function changeCharacter() {
   const selectedClass = characterClass.value;
   const character = characters[selectedClass];

   characterCard.classList.remove("warrior", "mage", "rogue");
   characterCard.classList.add(selectedClass);

   characterName.textContent = character.name;

   statsContent.innerHTML = `
      <p>Сила: ${character.strength}</p>
      <p>Ловкость: ${character.agility}</p>
      <p>Интеллект: ${character.intelligence}</p>
   `;

   inventoryContent.innerHTML = `
      <ul>
            ${character.inventory.map(item => `<li>${item}</li>`).join("")}
      </ul>
   `;
}


characterClass.addEventListener("change", changeCharacter);

changeCharacter();



let xp = 0;

const xpCount = document.getElementById("xp-count");
const completeQuest = document.getElementById("complete-quest");

completeQuest.addEventListener("click", () => {
   xp += 10;
   xpCount.textContent = `Опыт: ${xp}`;
});


const showQuest = document.getElementById("show-quest");
const overlay = document.getElementById("overlay");
const closeModal = document.getElementById("close-modal");

showQuest.addEventListener("click", () => {
   overlay.classList.remove("hidden");
});

closeModal.addEventListener("click", () => {
   overlay.classList.add("hidden");
});

