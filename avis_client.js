var filtreRechercheavis;

function afficheravisclient() {

    var htmlavisclient = ""
    // Likes
    var avisfiltrer = avisclients.filter(avis => {
        const likes = Number.parseInt(avis.likes, 10);
        return likes >= filtrerLikesMin && likes <= filtrerLikesMax;
    })
    // Note
    avisfiltrer = avisfiltrer.filter(avis => {
        const note = Number.parseInt(avis.note, 10);
        return (filtrenote == undefined || filtrenote == note);
    })
    console.log("fitrer notes : " + filtrenote)

    for (var i = 0; i < avisfiltrer.length; i++) {
        // Recherche avis client
        if (filtreRechercheavis == undefined
            || (avisclients[i].avis).toLowerCase().search(filtreRechercheavis.toLowerCase()) >= 0
            || (avisclients[i].nom).toLowerCase().search(filtreRechercheavis.toLowerCase()) >= 0
        )

            htmlavisclient += `<div class="avis_client">

<div class="avis_information">
        <div class="utilisateurnom">${avisfiltrer[i].nom}</div>
        <div class="utilisateurdate">${"le " + generetedate(avisfiltrer[i].date)} </div>
</div>
<div class="avis">
<div class="noteorange">${getStarRating(avisfiltrer[i].note)}</div>
        <div class="utilisateuravis">${avisfiltrer[i].avis}</div>
        <div class="utilisateurlikes">${likescondition(avisfiltrer[i].likes)}</div>
</div>
</div>

`
    }



    document.getElementById("avis_client").innerHTML = htmlavisclient
}

// -------  Gestion Des Etoiles dans les avis

function getStarRating(note) {
    let fullStars = "★".repeat(note);
    let emptyStars = "☆".repeat(5 - note);
    return fullStars + emptyStars;
}

// -------- Transphormation de la date 

function generetedate(datetext) {


    //On crée une date
    let date1 = moment(datetext, "DD MM YYYY").toDate()

    var date = date1.toLocaleString('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })


    return date
}

// -------------  Gestion Singulier/Pluriel likes

function likescondition(likes) {

    var htmllike = "";
    // Likes = 0
    if (likes == 0) {

        htmllike = `<div class="utilisateurlikes">Personne n'a trouvé cet avis utile</div>`
    }
    // Likes= 1
    if (likes == 1) {

        htmllike = `<div class="utilisateurlikes">${likes + " personne a trouvé cet avis utile"}</div>`
    }
    // Likes > 1
    if (likes > 1) {

        htmllike = `<div class="utilisateurlikes">${likes} personnes ont trouvé cet avis utile</div>`
    };

    return htmllike
}
// ------------  Gestion du Trie ---------------

// ==============  Trie par Dates  ===========

// === Date Croissante

function datecroissant() {

    avisclients.sort((a, b) => (moment(a.date, "DD MM YYYY").toDate() > moment(b.date, "DD MM YYYY").toDate() ? 1 : -1))
    afficheravisclient();
    console.log("datecroissant:")
}

// === Date Décroissante

function datedecroissant() {


    avisclients.sort((a, b) => (moment(a.date, "DD MM YYYY").toDate() > moment(b.date, "DD MM YYYY").toDate() ? -1 : 1))
    afficheravisclient();
    console.log("datedecroissant:")
}
// ==============  Trie par NOTES  ===========

// === Note Croissante
function notecroisante() {

    avisclients.sort((a, b) => (Number.parseInt(a.note) > Number.parseInt(b.note) ? -1 : 1))
    afficheravisclient()
    console.log("note croissante: ")
}
// === Note Décroissante
function notedecroisante() {

    avisclients.sort((a, b) => (Number.parseInt(a.note) > Number.parseInt(b.note) ? 1 : -1))
    afficheravisclient()
    console.log("note décroissante: ")
}
// ==============  Trie par LIKES  ===========

// === Like croissant

function likescroisante() {

    avisclients.sort((a, b) => (Number.parseInt(a.likes) > Number.parseInt(b.likes) ? -1 : 1))
    afficheravisclient()
    console.log("likes croissant: ")
}
// === Like Décroissant

function likesdecroisante() {

    avisclients.sort((a, b) => (Number.parseInt(a.likes) > Number.parseInt(b.likes) ? 1 : -1))
    afficheravisclient()
    console.log("likes décroissant: ")
}



// ------------------  Filtre Avis Client  -----------------

// ======== Likes

var avisLikes0a10 = filtrerLikes(0, 500);

var filtrerLikesMin = 0
var filtrerLikesMax = 9999999

console.log("Avis avec 0 à 10 likes:", avisLikes0a10);

function filtrerLikes(min, max) {

    filtrerLikesMin = min
    filtrerLikesMax = max

    afficheravisclient()
}

// ======== Notes

var filtrenote;


function filtrerNotes(note) {


    filtrenote = note

    afficheravisclient()
}




// ============ GESTION DE LA RECHERCHE=========================//


function rechercheravis() {
    //récupère le texte noter dans dans le input 
    filtreRechercheavis = document.getElementById("searchinputavis").value
    afficheravisclient();
}

function resetrechercheavis() {
    document.getElementById("searchinputavis").value = ""; // on réinitialise la recherche à vide
    rechercheravis();
}


console.log(avisclients[i])
console.log(avisclients)
afficheravisclient()