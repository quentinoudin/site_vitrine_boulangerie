// AFFICHAGE DES PRODUITS

var htmlproduits = "";

var filtreCategorie;
var filtreRecherche;
var filtreTri;


/** 
 * Gère l'affichage des produits en respectant les filtres de catégorie et de mot recherché si présents
 *  */
function affichercatalogue() {

    console.log(`Afficher catalogue avec recherche "${filtreRecherche}" dans catégorie "${filtreCategorie}"`)

    var htmlcatalogue = "";
    for (var i = 0; i < catalogue.length; i++) {


        /**
            * SOIT : filtreRecherche == undefined   => il n'y a pas de mot recherché, donc on veut afficher tous les produits, donc toujours passer dans la condition
            * SOIT : filtreRecherche est défini => pour qu'on affiche le produit, il faut que son nom contienne le mot cherché
            */
        if (filtreRecherche == undefined
            || (catalogue[i].nom).toLowerCase().search(filtreRecherche.toLowerCase()) >= 0
            || (catalogue[i].desc).toLowerCase().search(filtreRecherche.toLowerCase()) >= 0
        ) {


            /**
             * SOIT : filtreCategorie == undefined   => il n'y a pas de filtre pour la catégorie, donc on veut afficher tous les produits, donc toujours passer dans la condition
             * SOIT : filtreCategorie n'est pas undefined => pour qu'on affiche le produit, il faut que sa catégorie soit celle du filtre  (filtreCategorie == catalogue[i].cat )
             */
            if (filtreCategorie == undefined || filtreCategorie == 'TOUT VOIR' || filtreCategorie == catalogue[i].cat) {

                htmlcatalogue += `<div class="produit" onclick="showProductModal(${i});">
                <img src="${catalogue[i].image}"></img>
                <div class="nom">${catalogue[i].nom}</div>
                <div class="prix">${catalogue[i].prix + "€"}</div>
                </div>`

            }
        }
    }

    // On a fini de préparer le html du catalogue, on l'affiche dans la div produits
    document.getElementById("produits").innerHTML = htmlcatalogue
}



// =============== GESTION DU TRI=========================//

// --------  Prix Croissant

function prixcroissant() {
    catalogue.sort((a, b) => (a.prix > b.prix ? 1 : -1))
    affichercatalogue();
    console.log("prix croissant:")
}
// --------  Prix Décroissant

function prixdecroissant() {
    catalogue.sort((a, b) => (a.prix > b.prix ? -1 : 1))
    affichercatalogue();
    console.log("prix décroissant:")
}
// --------  Nom (a-z)

function nomaz() {
    catalogue.sort(function compare(a, b) {
        if (a.nom < b.nom)
            return -1;
        if (a.nom > b.nom)
            return 1;
        return 0;

    });
    affichercatalogue();
    console.log("nomaz")
}

// --------  Nom (z-a)
function nomza() {
    catalogue.sort(function compare(a, b) {
        if (a.nom < b.nom)
            return 1;
        if (a.nom > b.nom)
            return -1;
        return 0;

    });
    affichercatalogue();
    console.log("nomza")
}




// ============ GESTION DE LA RECHERCHE=========================//


function rechercher() {
    //récupère le texte noter dans dans le input 
    filtreRecherche = document.getElementById("searchinput").value
    affichercatalogue();
}


function resetrecherche() {
    document.getElementById("searchinput").value = ""; // on réinitialise la recherche à vide
    rechercher();
}





// =========== GESTION DES CATEGORIES ==================


// affichage "dynamique" des catégories

var htmlcategories = "";
htmlcategories += `<button class="butoncategories" onclick = "selectCategorie('TOUT VOIR')" >TOUT VOIR</button>`
for (var i = 0; i < categories.length; i++) {
    htmlcategories += `<button class="butoncategories" onclick = "selectCategorie('${categories[i]}')" >${categories[i]}</button>`
}
document.getElementById("categories").innerHTML = htmlcategories


// Gérer le changement de catégorie
function selectCategorie(categorie) {
    filtreCategorie = categorie;
    updateFocusCategorie()
    affichercatalogue();
}


// mettre à jour laquelle des catégories du menu a le fond coloré
function updateFocusCategorie() {
    var buttons = document.getElementsByClassName("butoncategories")
    // for (var i = 0; i < buttons.length; i++) { ça boucle }
    for (button of buttons) {
        if (button.innerHTML == filtreCategorie) {
            // ajouter la class selected
            button.classList.add("selected")
        } else {
            // enlever (dans le doute) la class selected
            button.classList.remove("selected")
        }
    }
}

// =================  Modal ===============

function showProductModal(i) {

    // récupérer le produit à afficher dans la modal
    const produit = catalogue[i];
    console.log("showProductModal avec produit ", produit)

    // "Fourrer" la donnée du produit dans la modale avant de l'afficher
    document.getElementById('exampleModalLabel').innerHTML = produit.nom;
    document.getElementById('exampleModalBody').innerHTML = `

             <div class="descandprice">
                        <!-- ===== Description ====== -->

                        <p id="desc">${catalogue[i].desc}</p>



                        <!-- ====== Prix ======= -->

                        <p id="prix">${catalogue[i].prix}€</p>
            </div>




                    <!-- ====== Image ======= -->

                    <img class="imgmodal" src="images/produits/${catalogue[i].image}"></img>

                `;

    // Affichage de la modale
    const myModal = new bootstrap.Modal('#exampleModal', {
        keyboard: false
    })
    myModal.show();

}



// Premier affichage du catalogue au chargement de la page
affichercatalogue();