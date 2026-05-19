function changeTitles() {
  // on cible d'abord le titre h1
  let titre = document.querySelector('h1');

  //on vérifie qu'on pointe bien dessus (bonne pratique !)
  console.log(titre);

  // on modifie son contenu
  titre.textContent = "Ce que j'ai appris à TS4A";

  // On fait pareil pour le sous-titre
  let sousTitre = document.querySelector('.lead');
  console.log(sousTitre);
  sousTitre.textContent = "TS4A est une formation qui, en 3 mois, à plein temps, vous apportera des connaissances actionnables pour vous permettre de voir plus loin. Chez nous, pas de professeurs, pas de locaux, mais un groupe de travail en présentiel. Après 12 semaines, les principaux langages et outils du web n'auront plus de secret pour vous !";
}

// On appelle la fonction
changeTitles();

function changeCallToActions() {
  let boutons = document.querySelectorAll('.btn');
  console.log(boutons);

  // Bouton principal → index 1 (pas 0 !)
  boutons[1].textContent = "OK je veux tester !";
  boutons[1].setAttribute('href', 'http://www.techschool4afreeka.org');

  // Bouton secondaire → index 2
  boutons[2].textContent = "Non Merci";
  boutons[2].setAttribute('href', 'https://www.pole-emploi.fr/accueil/');
}

changeCallToActions();

changeCallToActions();

function changeLogoName() {
  // On cible l'element avec la classe navbar-brand
  let logo = document.querySelector('.navbar-brand');
  console.log(logo); // Vérification

  // On change le texte
  logo.textContent = "TS4A Experience";

  // On change la taille du texte
  logo.style.fontSize = "2em";
}

changeLogoName();

function populateImages() {
  let imagesArray = [
    "https://img.icons8.com/color/480/000000/html-5.png",
    "https://img.icons8.com/color/480/000000/css3.png",
    "https://img.icons8.com/color/480/000000/javascript.png",
    "https://img.icons8.com/color/480/000000/ruby-programming-language.png",
    "https://img.icons8.com/color/480/000000/bootstrap.png",
    "https://img.icons8.com/color/480/000000/github.png",
    "https://upload.wikimedia.org/wikipedia/commons/6/62/Ruby_On_Rails_Logo.svg",
    "https://avatars2.githubusercontent.com/u/25484553?s=200&v=4",
    "https://img.icons8.com/color/480/000000/heroku.png"
  ];

  // On cible toutes les cards
  let cards = document.querySelectorAll('.card');
  console.log(cards); // Vérifie qu'on a bien 9 cards

  // On boucle sur chaque card
  for (let i = 0; i < cards.length; i++) {
    // On crée un élément <img>
    let img = document.createElement('img');

    // On lui donne l'URL depuis le tableau
    img.setAttribute('src', imagesArray[i]);

    // On lui donne une largeur pour qu'elle soit visible
    img.style.width = "100%";

    // On l'ajoute dans la card
    cards[i].appendChild(img);
  }
}

populateImages();

function deleteLastCards() {
  let cards = document.querySelectorAll('.card');
  console.log("Nombre de cards avant suppression : " + cards.length);

  // On boucle 3 fois pour supprimer les 3 dernieres
  for (let i = 0; i < 3; i++) {
    // On re-selectionne a chaque tour car la liste change !
    let cardsActuelles = document.querySelectorAll('.card');
    let derniere = cardsActuelles[cardsActuelles.length - 1];
    derniere.remove();
  }

  console.log("Nombre de cards apres suppression : " + document.querySelectorAll('.card').length);
}

deleteLastCards()

function changeCardsText() {
  let textesArray = [
    "L'HyperText Markup Language, généralement abrégé HTML, est le langage de balisage conçu pour représenter les pages web",
    "Les feuilles de style en cascade, généralement appelées CSS de l'anglais Cascading Style Sheets, forment un langage informatique qui décrit la présentation des documents HTML et XML",
    "JavaScript est un langage de programmation de scripts principalement employé dans les pages web interactives mais aussi pour les serveurs. C'est un langage orienté objet à prototype."
  ];

  // On cible les paragraphes dans les card-body
  let cardTextes = document.querySelectorAll('.card-body p');
  console.log(cardTextes); // Vérifie qu'on pointe bien sur les bons éléments

  // On boucle sur les 3 premiers uniquement
  for (let i = 0; i < 3; i++) {
    cardTextes[i].textContent = textesArray[i];
  }
}

changeCardsText();

function changeViewButtons() {
  let boutons = document.querySelectorAll('.btn-outline-secondary');
  console.log(boutons);

  for (let i = 0; i < boutons.length; i++) {
    if (boutons[i].textContent.trim() === "View") {
      boutons[i].classList.remove('btn-outline-secondary');
      boutons[i].classList.add('btn-success');
    }
  }
}

changeViewButtons();

function moveThirdCard() {
  // On cible le container principal (celui qui contient les cards)
  // en cherchant le container qui contient les cards directement
  let mainContainer = document.querySelector('.album .container');
  let rowExistante = mainContainer.querySelector('.row');

  // On crée une nouvelle row
  let nouvelleRow = document.createElement('div');
  nouvelleRow.classList.add('row');
  nouvelleRow.style.marginTop = "20px";
  nouvelleRow.style.padding = "20px";

  // On l'insère après la row existante
  rowExistante.parentNode.insertBefore(nouvelleRow, rowExistante.nextSibling);

  // On déplace la 3ème card
  let cards = document.querySelectorAll('.card');
  let troisiemeCard = cards[2].parentNode;
  nouvelleRow.appendChild(troisiemeCard);
}

moveThirdCard();
