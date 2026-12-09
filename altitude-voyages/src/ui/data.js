// Content used by the interactive pieces. Facts about Altitude come from altitudevoyages.ma.

export const CITIES = [
  { id: 'rabat', name: 'Rabat', lat: 34.02, lon: -6.84, nights: 1, tag: 'Notre port d’attache', season: 'Toute l’année',
    text: 'Capitale lumineuse au bord de l’océan. C’est ici, à l’Agdal, que nous composons vos voyages depuis 1997.',
    exp: ['La kasbah des Oudayas au lever du jour', 'Tour Hassan et mausolée Mohammed V', 'Dîner face à l’Atlantique'] },
  { id: 'tanger', name: 'Tanger', lat: 35.76, lon: -5.83, nights: 2, tag: 'Le détroit des deux mers', season: 'Avril – octobre',
    text: 'Là où l’Atlantique rencontre la Méditerranée : médina blanche, cafés mythiques et l’Europe à l’horizon.',
    exp: ['Cap Spartel et grottes d’Hercule', 'Thé à la menthe au café Hafa', 'Kasbah et galeries d’art'] },
  { id: 'chefchaouen', name: 'Chefchaouen', lat: 35.17, lon: -5.27, nights: 1, tag: 'La perle bleue du Rif', season: 'Mars – novembre',
    text: 'Ruelles peintes de bleu, montagnes du Rif et artisanat : la ville la plus photogénique du Royaume.',
    exp: ['Balade photo dans la médina bleue', 'Randonnée vers la cascade d’Akchour', 'Atelier de tissage local'] },
  { id: 'fes', name: 'Fès', lat: 34.03, lon: -5.0, nights: 2, tag: 'La médina millénaire', season: 'Toute l’année',
    text: 'Fès el-Bali, plus grande médina piétonne au monde, classée à l’UNESCO, et ses artisans d’exception.',
    exp: ['Tanneries Chouara depuis les terrasses', 'Visite privée avec un guide historien', 'Dîner dans un palais-riad'] },
  { id: 'casablanca', name: 'Casablanca', lat: 33.57, lon: -7.59, nights: 1, tag: 'Art déco et océan', season: 'Toute l’année',
    text: 'Le cœur économique du pays : la mosquée Hassan II sur l’océan, la corniche et les façades art déco.',
    exp: ['Mosquée Hassan II', 'Architecture art déco du centre-ville', 'Coucher de soleil sur la corniche'] },
  { id: 'essaouira', name: 'Essaouira', lat: 31.51, lon: -9.77, nights: 2, tag: 'Vents, remparts et gnaoua', season: 'Mai – octobre',
    text: 'Remparts face à l’océan, port bleu, alizés et musique gnaoua : la douceur de la côte atlantique.',
    exp: ['Port de pêche et dégustation au comptoir', 'Kitesurf ou balade à cheval sur la plage', 'Ateliers de thuya'] },
  { id: 'marrakech', name: 'Marrakech', lat: 31.63, lon: -8.0, nights: 3, tag: 'La ville ocre', season: 'Octobre – mai',
    text: 'Riads confidentiels, jardins, souks et tables d’exception, au pied des sommets enneigés de l’Atlas.',
    exp: ['Jardin Majorelle avant l’ouverture', 'Souks avec un guide privé', 'Dîner dans la palmeraie'] },
  { id: 'atlas', name: 'Haut Atlas', lat: 31.13, lon: -7.92, nights: 2, tag: 'Toubkal, 4 167 m', season: 'Avril – octobre',
    text: 'Villages berbères, vallées en terrasses et le Toubkal, plus haut sommet d’Afrique du Nord.',
    exp: ['Randonnée guidée depuis Imlil', 'Déjeuner chez l’habitant', 'Nuit en lodge de montagne'] },
  { id: 'ouarzazate', name: 'Ouarzazate', lat: 30.92, lon: -6.89, nights: 1, tag: 'La porte du désert', season: 'Octobre – avril',
    text: 'Kasbahs de terre, studios de cinéma et le ksar d’Aït-Ben-Haddou, classé au patrimoine mondial.',
    exp: ['Ksar d’Aït-Ben-Haddou', 'Route des mille kasbahs', 'Vallée du Drâa et ses palmeraies'] },
  { id: 'merzouga', name: 'Merzouga', lat: 31.1, lon: -4.01, nights: 2, tag: 'Nuit sous les étoiles', season: 'Octobre – avril',
    text: 'Les dunes dorées de l’Erg Chebbi : dromadaires au coucher du soleil et campement privé sous la Voie lactée.',
    exp: ['Bivouac de luxe au pied des dunes', 'Lever de soleil depuis la grande dune', 'Dîner berbère et musique autour du feu'] },
  { id: 'agadir', name: 'Agadir', lat: 30.43, lon: -9.6, nights: 3, tag: 'Trois cents jours de soleil', season: 'Toute l’année',
    text: 'Grande baie de sable fin, golfs, surf à Taghazout et vallée du Paradis à quelques minutes.',
    exp: ['Surf à Taghazout', 'Vallée du Paradis', 'Coucher de soleil depuis l’Oufella'] },
  { id: 'dakhla', name: 'Dakhla', lat: 23.68, lon: -15.96, nights: 3, tag: 'Le lagon du Sud', season: 'Toute l’année',
    text: 'Une lagune turquoise entre désert et océan, paradis du kitesurf, et terrain de notre événement Dakhla 2020.',
    exp: ['Kitesurf dans la lagune', 'Dune blanche à marée basse', 'Huîtres de la baie au coucher du soleil'] },
];

export const DESTINATIONS = [
  { id: 'paris', name: 'Paris', region: 'Europe', lat: 48.86, lon: 2.35, kind: 'City break', text: 'Capitales européennes, hôtels de charme et visites privées, en train ou en avion.' },
  { id: 'istanbul', name: 'Istanbul', region: 'Europe · Asie', lat: 41.01, lon: 28.98, kind: 'Culture', text: 'Entre deux continents : Sainte-Sophie, croisière sur le Bosphore et grand bazar.' },
  { id: 'mecque', name: 'La Mecque', region: 'Arabie saoudite', lat: 21.42, lon: 39.83, kind: 'Omra', text: 'Omra individuelle ou en groupe : vols, visas, hébergement proche du Haram et accompagnement.' },
  { id: 'dubai', name: 'Dubaï', region: 'Émirats', lat: 25.2, lon: 55.27, kind: 'Shopping & désert', text: 'Skyline futuriste, safari dans le désert, plages et adresses shopping iconiques.' },
  { id: 'maldives', name: 'Maldives', region: 'Océan Indien', lat: 3.2, lon: 73.22, kind: 'Lune de miel', text: 'Villas sur pilotis, lagon turquoise et dîners les pieds dans le sable.' },
  { id: 'santorin', name: 'Santorin', region: 'Grèce', lat: 36.39, lon: 25.46, kind: 'Romantique', text: 'Dômes bleus, caldeira et couchers de soleil parmi les plus beaux d’Europe.' },
  { id: 'bali', name: 'Bali', region: 'Indonésie', lat: -8.34, lon: 115.09, kind: 'Bien-être', text: 'Temples, rizières d’Ubud, spas et plages : le voyage qui ressource.' },
  { id: 'newyork', name: 'New York', region: 'États-Unis', lat: 40.71, lon: -74.0, kind: 'City break', text: 'Rooftops, musées et Broadway : la ville qui ne dort jamais, à un vol direct de Casablanca.' },
  { id: 'dakar', name: 'Dakar', region: 'Sénégal', lat: 14.72, lon: -17.47, kind: 'Affaires & délégations', text: 'Voyages d’affaires, délégations et congrès en Afrique de l’Ouest, logistique comprise.' },
];

export const FROM_AIRPORTS = [
  ['RBA', 'Rabat', 'Rabat-Salé', 34.05, -6.75],
  ['CMN', 'Casablanca', 'Mohammed V', 33.37, -7.59],
  ['RAK', 'Marrakech', 'Ménara', 31.61, -8.04],
  ['TNG', 'Tanger', 'Ibn Battouta', 35.73, -5.92],
  ['FEZ', 'Fès', 'Fès-Saïss', 33.93, -4.98],
  ['AGA', 'Agadir', 'Al Massira', 30.33, -9.41],
  ['OUD', 'Oujda', 'Angads', 34.79, -1.92],
  ['NDR', 'Nador', 'El Aroui', 34.99, -3.03],
];

export const TO_AIRPORTS = [
  ['CDG', 'Paris', 'France', 49.01, 2.55], ['ORY', 'Paris Orly', 'France', 48.73, 2.36], ['LHR', 'Londres', 'Royaume-Uni', 51.47, -0.45],
  ['MAD', 'Madrid', 'Espagne', 40.49, -3.57], ['BCN', 'Barcelone', 'Espagne', 41.3, 2.08], ['LIS', 'Lisbonne', 'Portugal', 38.77, -9.13],
  ['FCO', 'Rome', 'Italie', 41.8, 12.25], ['BRU', 'Bruxelles', 'Belgique', 50.9, 4.48], ['AMS', 'Amsterdam', 'Pays-Bas', 52.31, 4.76],
  ['FRA', 'Francfort', 'Allemagne', 50.04, 8.56], ['GVA', 'Genève', 'Suisse', 46.24, 6.11], ['IST', 'Istanbul', 'Turquie', 41.26, 28.74],
  ['JTR', 'Santorin', 'Grèce', 36.4, 25.48], ['ATH', 'Athènes', 'Grèce', 37.94, 23.94], ['CAI', 'Le Caire', 'Égypte', 30.12, 31.41],
  ['JED', 'Djeddah', 'Arabie saoudite', 21.68, 39.16], ['MED', 'Médine', 'Arabie saoudite', 24.55, 39.7], ['DXB', 'Dubaï', 'Émirats', 25.25, 55.36],
  ['DOH', 'Doha', 'Qatar', 25.27, 51.61], ['MLE', 'Malé', 'Maldives', 4.19, 73.53], ['DPS', 'Bali', 'Indonésie', -8.75, 115.17],
  ['BKK', 'Bangkok', 'Thaïlande', 13.69, 100.75], ['NRT', 'Tokyo', 'Japon', 35.77, 140.39], ['DSS', 'Dakar', 'Sénégal', 14.67, -17.07],
  ['ABJ', 'Abidjan', 'Côte d’Ivoire', 5.26, -3.93], ['JNB', 'Johannesburg', 'Afrique du Sud', -26.14, 28.24], ['JFK', 'New York', 'États-Unis', 40.64, -73.78],
  ['YUL', 'Montréal', 'Canada', 45.47, -73.74], ['MIA', 'Miami', 'États-Unis', 25.79, -80.29], ['RAK', 'Marrakech', 'Maroc', 31.61, -8.04],
  ['AGA', 'Agadir', 'Maroc', 30.33, -9.41], ['VIL', 'Dakhla', 'Maroc', 23.72, -15.93], ['ERH', 'Errachidia (Merzouga)', 'Maroc', 31.95, -4.4],
  ['OZZ', 'Ouarzazate', 'Maroc', 30.94, -6.91], ['TNG', 'Tanger', 'Maroc', 35.73, -5.92], ['FEZ', 'Fès', 'Maroc', 33.93, -4.98],
];

export const PORTFOLIO = [
  ['COP 22', 'institutionnel', 'cop-22'], ['World Economic Forum', 'institutionnel', 'world-economic-forum'],
  ['Clinton Global Initiative', 'institutionnel', 'clinton'], ['Louis Vuitton', 'luxe', 'lv'],
  ['Rallye Aïcha des Gazelles', 'sport', 'aicha'], ['MedCop Climat', 'institutionnel', 'medcop-clima'],
  ['Amadeus', 'luxe', 'amadeus'], ['Festival Twiza', 'public', 'twiza-17-08-2014-2'],
  ['Women’s Forum 2010', 'institutionnel', 'womens2010'], ['Gala', 'luxe', '2'],
  ['FIIAPP', 'corporate', 'fiiapp'], ['Dakhla 2020', 'public', 'dakhla20'],
  ['Bertelsmann Stiftung', 'institutionnel', 'berthelsmann-2'], ['Akhir Saa', 'luxe', 'akhir-saa'],
  ['Saad Lamjarred en concert', 'public', 'saad'], ['ARLEM', 'corporate', 'arlem'],
  ['Clinton Foundation', 'institutionnel', 'clinton1'], ['Soirée de luxe', 'luxe', '1'],
  ['Union des Jeunes Parlementaires Africains', 'institutionnel', 'union-des-jeunes-parlementaires-africains'],
  ['Dii · Desert Energy', 'corporate', 'dii'], ['Rallye Aïcha des Gazelles 2009', 'sport', 'rallye-aicha-2009'],
  ['Cocktail premium', 'luxe', '5'], ['Twiza 2020', 'public', 'twiza20'], ['PAM', 'institutionnel', 'pam'],
  ['Réception privée', 'luxe', '3'], ['Dar Nacher 2014', 'public', 'dar-nacher-2014'],
  ['MAEC · CEN-SAD', 'institutionnel', 'maec-cen-sad'], ['Événement corporate', 'corporate', 'phf-1154'],
  ['Événement VIP', 'luxe', '4'], ['Rencontre 2013', 'institutionnel', 'rencontre2013'],
].map(([title, cat, img]) => ({ title, cat, img: `images/portfolio/${img}.webp` }));

export const CATS = { institutionnel: 'Institutionnel', corporate: 'Corporate', public: 'Grand public', luxe: 'Luxe', sport: 'Sportif' };

export const CONTACT = {
  phone: '+212 537 77 84 00', tel: '+212537778400', email: 'altitude@altitudevoyages.ma',
  address: 'M6, Résidence Rif, avenue de France, Agdal, Rabat 10106',
  maps: 'https://www.google.com/maps/search/?api=1&query=Altitude+Voyages+Avenue+de+France+Agdal+Rabat',
};

export function km(a, b) {
  const R = 6371, r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
export const fmt = (n) => Math.round(n).toLocaleString('fr-FR').replace(/ /g, ' ');
export function hours(h) { const H = Math.floor(h), M = Math.round((h - H) * 60 / 5) * 5; return M === 60 ? `${H + 1} h` : M ? `${H} h ${String(M).padStart(2, '0')}` : `${H} h`; }
