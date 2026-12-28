import java.util.List;

public class Panier {
    record Produit(String id, int prix) {}

    record Ligne(String produit, int quantite) {}

    /** Le total des produits d'une commande, en centimes. */
    static int totalFamille(List<Ligne> lignes, List<Produit> catalogue) {
        var total = 0;
        for (var ligne : lignes) {
            var produit = catalogue.stream().filter(p -> p.id().equals(ligne.produit())).findFirst();
            if (produit.isPresent()) total += produit.get().prix() * ligne.quantite();
        }
        return total;
    }

    public static void main(String[] args) {
        var catalogue = List.of(new Produit("panier", 1400), new Produit("oeufs", 270));
        var lignes = List.of(new Ligne("panier", 1), new Ligne("oeufs", 1));
        System.out.println(totalFamille(lignes, catalogue)); // 1670
    }
}
