# La même fonction dans quatre langages

`totalFamille` calcule le total d'une commande, en centimes. Elle vient de `src/commandes.ts`. La voici en C#, en Java et en Python, pour lire le reste du projet en partant du langage que vous connaissez.

| Idée | TypeScript | C# | Java | Python |
| --- | --- | --- | --- | --- |
| Un entier qui ne change pas de nom | `const n = 3` | `var n = 3;` | `final var n = 3;` | `n = 3` |
| Un entier qui change | `let total = 0` | `var total = 0;` | `var total = 0;` | `total = 0` |
| Une forme de donnée | `type Ligne = { … }` | `record Ligne(…)` | `record Ligne(…)` | `@dataclass class Ligne` |
| Une liste de lignes | `Ligne[]` | `List<Ligne>` | `List<Ligne>` | `list[Ligne]` |
| Parcourir une liste | `for (const l of lignes)` | `foreach (var l in lignes)` | `for (var l : lignes)` | `for l in lignes:` |
| Chercher un élément | `liste.find((p) => …)` | `liste.Find(p => …)` | `liste.stream().filter(p -> …).findFirst()` | `next((p for p in liste if …), None)` |
| Rien trouvé | `undefined` | `null` | `Optional.empty()` | `None` |
