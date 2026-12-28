from dataclasses import dataclass


@dataclass
class Produit:
    id: str
    prix: int


@dataclass
class Ligne:
    produit: str
    quantite: int


def total_famille(lignes: list[Ligne], catalogue: list[Produit]) -> int:
    """Le total des produits d'une commande, en centimes."""
    total = 0
    for ligne in lignes:
        produit = next((p for p in catalogue if p.id == ligne.produit), None)
        if produit is not None:
            total += produit.prix * ligne.quantite
    return total


if __name__ == "__main__":
    catalogue = [Produit("panier", 1400), Produit("oeufs", 270)]
    lignes = [Ligne("panier", 1), Ligne("oeufs", 1)]
    print(total_famille(lignes, catalogue))  # 1670
