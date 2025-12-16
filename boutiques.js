

var htmlhoraires = "";
var filtreRecherche;

function afficherboutiques() {

    var htmlboutiques = "";

    for (var i = 0; i < boutiques.length; i++) {
        // Définie HTML Horaire
        var htmlhoraires = '<ul>';
        for (var z = 0; z < boutiques[i].horaires.length; z++) {
            htmlhoraires += '<li>' + boutiques[i].horaires[z] + '</li>';
        }
        htmlhoraires += '</ul>';
        // Fonction Recherche
        if (filtreRecherche === undefined
            || boutiques[i].ville.toLowerCase().search(filtreRecherche.toLowerCase()) >= 0
            || boutiques[i].tel.toLowerCase().search(filtreRecherche.toLowerCase()) >= 0
            || boutiques[i].codepostal.toLowerCase().search(filtreRecherche.toLowerCase()) >= 0
            || boutiques[i].rue.toLowerCase().search(filtreRecherche.toLowerCase()) >= 0) {
            htmlhoraires += '</ul>'
            // Affichage des boutiques
            htmlboutiques += `<div class="adresse">
                        <div class="ville">${boutiques[i].ville}</div>
                        <div class="rue">${boutiques[i].rue + ", " + boutiques[i].codepostal + " " + boutiques[i].ville}</div>
                        <div class="horaire">${htmlhoraires}</div>
                        <div class="tel"><a"href="tel:${boutiques[i].tel}">Téléphone: ${boutiques[i].tel}</a></div>
                        
        
                        <button onclick="document.getElementById('carte_${i}').classList.toggle('cartehidden')">Voir la carte</button>
        
                        <div id="carte_${i}" class="carte cartehidden">
                            <iframe src="http://maps.google.com/maps?q=${boutiques[i].gps.lat},${boutiques[i].gps.lng}&z=16&output=embed" height="350" width="350"></iframe>       
                        </div>
        
                       <a href='https://www.google.com/maps/dir/?api=1&destination=${boutiques[i].rue + ", " + boutiques[i].codepostal + " " + boutiques[i].ville}' target='_blank'>Voir l'itinéraire</a>
        
                        </div>`;
        }
    }

    document.getElementById("adresse").innerHTML = htmlboutiques;
}


// Recherche Boutiques
function rechercherboutique() {
    //récupère le texte noter dans dans le input 
    filtreRecherche = document.getElementById("searchinputboutique").value
    afficherboutiques();
}

// Recherche Reset Boutiques
function resetrechercheboutique() {
    document.getElementById("searchinputboutique").value = ""; // on réinitialise la recherche à vide
    rechercher();
}

afficherboutiques()