import { PARTICIPATION, totalFamille } from './commandes.ts';
import type { Commande, Famille, Ligne, Produit } from './types.ts';

/** Écrit un montant en euros. */
export function euros(centimes: number): string {
  const montant = new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(centimes / 100).replaceAll('\u202f', ' ');
  return `${montant} €`;
}

/** À employer pour tout texte saisi par quelqu'un. */
export function echapper(texte: string): string {
  return texte
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function jourCourt(jour: string): string {
  return jour.slice(0, 10).split('-').reverse().join('/');
}

function menu(): string {
  return '<nav><a href="/">Accueil</a> <a href="/semaine">Tableau de la semaine</a></nav>';
}

function page(titre: string, contenu: string): string {
  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${echapper(titre)} · Jeudi Potiron</title>
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <header><a class="marque" href="/">Jeudi Potiron</a>${menu()}</header>
  <main>
    <h1>${echapper(titre)}</h1>
    ${contenu}
  </main>
</body>
</html>
`;
}

type Accueil = { jeudi: string; cloture: string; ouverte: boolean; familles: Famille[]; enPause: number };

export function pageAccueil({ jeudi, cloture, ouverte, familles, enPause }: Accueil): string {
  const choix = familles.map((fam) => `<option value="${fam.id}">${echapper(fam.nom)}</option>`);
  const pauses = enPause > 0 ? `<p class="note">Paniers en pause : ${enPause}.</p>` : '';
  return page('Les commandes de la semaine', `
    <dl class="reperes">
      <div><dt>Distribution</dt><dd>${jourCourt(jeudi)}</dd></div>
      <div><dt>Clôture</dt><dd>${jourCourt(cloture)}, 20 h</dd></div>
      <div><dt>Commandes</dt><dd class="${ouverte ? 'ouvert' : 'clos'}">${ouverte ? 'ouvertes' : 'closes'}</dd></div>
    </dl>
    ${pauses}
    <form class="choix" action="/familles">
      <label for="id">Votre famille</label>
      <select id="id" name="id">${choix.join('')}</select>
      <button>Voir ma commande</button>
    </form>`);
}

type MaCommande = {
  fam: Famille; catalogue: Produit[]; lignes: Ligne[]; ouverte: boolean; enPause: boolean; enregistree: boolean;
};

export function pageFamille({ fam, catalogue, lignes, ouverte, enPause, enregistree }: MaCommande): string {
  const bloque = ouverte ? '' : ' disabled';
  const rangees = catalogue.map((produit) => {
    const quantite = lignes.find((ligne) => ligne.produit === produit.id)?.quantite ?? 0;
    return `<tr>
        <td><label for="${produit.id}">${echapper(produit.nom)}</label></td>
        <td class="montant">${euros(produit.prix)}</td>
        <td><input type="number" id="${produit.id}" name="${produit.id}" value="${quantite}"${bloque}></td>
      </tr>`;
  });
  const total = totalFamille(lignes);
  const resume = enPause
    ? '<p class="note pause">Votre panier est en pause.</p>'
    : `<dl class="reperes">
      <div><dt>Produits</dt><dd>${euros(total)}</dd></div>
      <div><dt>Participation</dt><dd>${euros(PARTICIPATION)}</dd></div>
      <div><dt>À payer</dt><dd>${euros(total + PARTICIPATION)}</dd></div>
    </dl>`;
  return page(`Famille ${fam.nom}`, `
    ${enregistree ? '<p class="note">Votre commande est enregistrée.</p>' : ''}
    ${ouverte ? '' : '<p class="note">Les commandes sont closes pour cette semaine.</p>'}
    ${resume}
    <form method="post" action="/familles/${fam.id}/commande">
      <table>
        <thead><tr><th>Produit</th><th class="montant">Prix</th><th>Quantité</th></tr></thead>
        <tbody>${rangees.join('')}</tbody>
      </table>
      <button${bloque}>Enregistrer ma commande</button>
    </form>
    <form method="post" action="/familles/${fam.id}/pause">
      <button class="discret"${bloque}>${enPause ? 'Reprendre cette semaine' : 'Mettre ma semaine en pause'}</button>
    </form>`);
}

type Semaine = { familles: Famille[]; catalogue: Produit[]; commandes: Commande[]; total: number; nombre: number };

export function pageSemaine({ familles, catalogue, commandes, total, nombre }: Semaine): string {
  const nomDe = new Map(catalogue.map((produit) => [produit.id, produit.nom]));
  const rangees = commandes.map((commande) => {
    const fam = familles.find((f) => f.id === commande.fam);
    const detail = commande.lignes.map((ligne) => `${ligne.quantite} × ${nomDe.get(ligne.produit) ?? ligne.produit}`);
    return `<tr data-fam="${commande.fam}">
        <td class="numero">${commande.fam}</td>
        <td><a href="/familles/${commande.fam}">${echapper(fam?.nom ?? '')}</a></td>
        <td>${echapper(detail.join(' · '))}</td>
        <td class="montant">${euros(totalFamille(commande.lignes))}</td>
      </tr>`;
  });
  return page('Tableau de la semaine', `
    <dl class="reperes">
      <div><dt>Commandes</dt><dd>${nombre}</dd></div>
      <div><dt>Produits</dt><dd>${euros(total)}</dd></div>
      <div><dt>À encaisser</dt><dd>${euros(total + nombre * PARTICIPATION)}</dd></div>
    </dl>
    <table>
      <thead><tr><th class="numero">N°</th><th>Famille</th><th>Commande</th><th class="montant">Produits</th></tr></thead>
      <tbody>${rangees.join('')}</tbody>
    </table>`);
}

export function pageErreur(code: number): string {
  const titre = code === 404 ? 'Page not found' : 'Something went wrong';
  const detail = code === 404 ? 'This page does not exist.' : 'Please try again later.';
  return page(titre, `<p>${detail}</p><p><a href="/">Back to home</a></p>`);
}
