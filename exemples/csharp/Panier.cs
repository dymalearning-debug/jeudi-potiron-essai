using System;
using System.Collections.Generic;

var catalogue = new List<Produit>
{
    new("panier", 1400),
    new("oeufs", 270),
};
var lignes = new List<Ligne> { new("panier", 1), new("oeufs", 1) };

Console.WriteLine(Panier.TotalFamille(lignes, catalogue)); // 1670

record Produit(string Id, int Prix);
record Ligne(string Produit, int Quantite);

static class Panier
{
    /// <summary>Le total des produits d'une commande, en centimes.</summary>
    public static int TotalFamille(List<Ligne> lignes, List<Produit> catalogue)
    {
        var total = 0;
        foreach (var ligne in lignes)
        {
            var produit = catalogue.Find(p => p.Id == ligne.Produit);
            if (produit is not null) total += produit.Prix * ligne.Quantite;
        }
        return total;
    }
}
