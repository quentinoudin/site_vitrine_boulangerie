
var categories = ['viennoiseries', 'pains', 'sandwiches', 'boissons']

var catalogue = [
    // viennoiseries
    {
        nom: 'Pain au chocolat',
        cat: 'viennoiseries',
        desc: 'Du pain et du chocolat',
        prix: 1.30,
        image: 'images/produits/painchoco.jpg'
    },
    {
        nom: 'Croissant',
        cat: 'viennoiseries',
        desc: 'Un classique',
        prix: 1.10,
        image: 'images/produits/croissant.jpg'
    },
    {
        nom: 'Chouquette',
        cat: 'viennoiseries',
        desc: 'Vive le sucre',
        prix: 0.80,
        image: 'images/produits/chouquette.jpg'
    },
    // pain
    {
        nom: 'Baguette',
        cat: 'pains',
        desc: 'Le BA/BA',
        prix: 0.90,
        image: 'images/produits/baguette.jpg'
    },
    {
        nom: 'Tradition',
        cat: 'pains',
        desc: 'La bonne farine',
        prix: 1.10,
        image: 'images/produits/tradition.jpg'
    },
    {
        nom: 'Viking',
        cat: 'pains',
        desc: 'Ca vient du nord',
        prix: 1.90,
        image: 'images/produits/painviking.jpg'
    },
    {
        nom: 'Pain au chorizo',
        cat: 'pains',
        desc: 'Spicy spicy',
        prix: 1.70,
        image: 'images/produits/painchorizo.jpg'
    },
    // sandwiches
    {
        nom: 'Jambon beurre',
        cat: 'sandwiches',
        desc: 'Simple mais bon, avec Jambon, Beurre',
        prix: 3.90,
        image: 'images/produits/jambonbeurre.jpg'
    },
    {
        nom: 'Jambon fromage',
        cat: 'sandwiches',
        desc: 'Jambon et comté de pays',
        prix: 5.90,
        image: 'images/produits/jambonfromage.jpg'
    },
    {
        nom: 'Poulet',
        cat: 'sandwiches',
        desc: 'Poulet, Salade, Mayo, Oeufs, Avocat, Tomate',
        prix: 6.90,
        image: 'images/produits/poulet.jpg'
    },
    {
        nom: 'Jambon oeuf salade',
        cat: 'sandwiches',
        desc: 'Jambon, oeuf et salade',
        prix: 4.90,
        image: 'images/produits/jambonoeuf.jpg'
    },
    {
        nom: 'Le fromager',
        cat: 'sandwiches',
        desc: 'Comté, tomme de pays, bleu d\'auverge, salade et noix',
        prix: 6.90,
        image: 'images/produits/fromager.jpg'
    },
    {
        nom: 'Chorizolover',
        cat: 'sandwiches',
        desc: 'Chorizo entiers grillés, fromage frais, roquette',
        prix: 5.90,
        image: 'images/produits/chorizolover.jpg'
    },
    {
        nom: 'Végétarien',
        cat: 'sandwiches',
        desc: 'Pain de campagne, pesto d\'avocat, salade, concombre',
        prix: 6.50,
        image: 'images/produits/vegetarien.jpg'
    },
    // boissons
    {
        nom: 'Eau plate',
        cat: 'boissons',
        desc: 'Glouglou',
        prix: 1,
        image: 'images/produits/cristaline.jpg'
    },
    {
        nom: 'Coca',
        cat: 'boissons',
        desc: '33cl de fraicheur',
        prix: 1.5,
        image: 'images/produits/coca.jpg'
    },
]




var boutiques = [
    {
        ville: 'Génicourt',
        rue: '28 rue des sablons',
        codepostal: '95650',
        horaires: [
            'lundi-vendredi : 8h-19h',
            'samedi : 8h-21h',
            'dimanche : fermé'
        ],
        tel: '06 77 38 48 59',
        gps: {
            lat: '49.0867453',
            lng: '2.0612461',
        }
    },
    {
        ville: 'Massy',
        rue: '28 rue andré chénier',
        codepostal: '91300',
        horaires: [
            'lundi-vendredi : 6h-12h puis 17h-20h',
            'samedi : 6h-21h',
            'dimanche : 8h-midi'
        ],
        tel: '06 00 39 49 58',
        gps: {
            lat: '48.7362071',
            lng: '2.2741595'
        }
    },
    {
        ville: 'Paris 2e',
        rue: '38 rue des jeuneurs',
        codepostal: '75002',
        horaires: [
            'lundi-vendredi : 7h - 22h',
            'week-end : 8h-20h',
        ],
        tel: '01 29 49 58 34',
        gps: {
            lat: '48.8699873',
            lng: '2.339521'
        }
    },
    {
        ville: 'Paris 17e',
        rue: '128 rue de courcelles',
        codepostal: '75017',
        horaires: [
            'lundi-vendredi : 7h - 22h',
            'week-end : 8h-20h',
        ],
        tel: '01 29 22 32 12',
        gps: {
            lat: '48.8828112',
            lng: '2.2971855'
        }
    },
]


var avisclients = [
    {
        nom: 'Bob Pauly',
        note: '4',
        avis: 'On se régale dans cette boulangerie',
        date: '31/05/2024',
        likes: '12'
    },
    {
        nom: 'Lewis H.',
        note: '5',
        avis: 'Mh very very good french bread',
        date: '12/04/2024',
        likes: '235'
    },
    {
        nom: 'Emmanuel M.',
        note: '2',
        avis: 'Ca ne vaut pas les chouquettes du palais',
        date: '20/05/2024',
        likes: '1'
    },
    {
        nom: 'Rah Tatouille',
        note: '5',
        avis: "Super sandwich au fromage je recommande vivement, nous reviendrons avec tous mes amis ils vont se régaler aussi !",
        date: '28/01/2024',
        likes: '4980'
    },
    {
        nom: 'Florence P',
        note: '1',
        avis: "J'ai attendu 10 minutes avant d\être servie c'est intolérable, et ils ne sont mêmes pas polis, et leurs sandwiches sont emballés dans du plastique ça pollue notre belle planète. Heureusement leur site est plutôt bien fait ça ratrappe un peu !",
        date: '15/03/2024',
        likes: '0'
    },
    {
        nom: 'Anne Omalie',
        note: '2',
        avis: "Je ne comprends rien au site internet je voulais juste me faire livrer des chouquettes !",
        date: '20/04/2024',
        likes: '10'
    },
    {
        nom: 'Alain Digestion',
        note: '3',
        avis: "Les sandwiches sont corrects mais j'ai très mal digéré celui au Chorizo, je préfère largement celui au fromage",
        date: '06/05/2024',
        likes: '4'
    },
]