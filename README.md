# Le Picca · Saint-Brieuc

Site vitrine statique en français, sans dépendance de compilation. Prévisualiser avec `python3 -m http.server 8000` à la racine. GitHub Pages : Settings → Pages → Deploy from a branch → `main` → `/(root)`.

## Informations et images

- Adresse confirmée par [le reportage sur le déménagement](https://www.ouest-france.fr/economie/commerce/ce-pub-emblematique-de-saint-brieuc-quitte-le-quartier-de-la-gare-pour-sinstaller-dans-le-centre-ville-03c1b2c8-ba6d-11f0-a456-5b350733c580) et [la fiche commerciale du 8 rue Michelet](https://www.mavilleenpoche.fr/commerce/picca-822278/).
- Horaires habituels (mardi à samedi, 18 h à 1 h) concordants entre la fiche du 8 rue Michelet et la fiche cartographique du Piccadilly rue Michelet, consultées le 19 décembre 2026. La fiche cartographique reprend aussi le téléphone historique, 02 96 33 37 09. Les anciennes fiches rue de la Gare ne servent pas à établir les horaires.
- Les fichiers `devanture-*.webp` sont des dérivés optimisés de la photo originale fournie. `ambiance.webp` vient du premier ZIP ; c’est une illustration, identifiée comme telle. Aucun droit de réutilisation de la photographie n’est concédé par ce dépôt.

## Domaine piccasainbrieuc.fr : plan de raccordement

Ne pas ajouter de fichier CNAME ni remplacer l’URL canonique tant que le domaine n’est pas sous le contrôle du titulaire autorisé et que le raccordement n’est pas prêt. Ne pas modifier les MX ni les autres services du domaine.

1. Dans les réglages personnels GitHub → Pages → Add a domain, vérifier `piccasainbrieuc.fr` avec le TXT fourni par GitHub et garder cet enregistrement.
2. Dans Settings → Pages du dépôt, saisir `piccasainbrieuc.fr` comme domaine personnalisé.
3. Chez le gestionnaire DNS, configurer les quatre A de `@` vers `185.199.108.153`, `185.199.109.153`, `185.199.110.153` et `185.199.111.153`. Configurer `www` en CNAME vers `jossmair.github.io.` (sans chemin). Pas de wildcard. Examiner les anciens A/AAAA/CNAME avant de modifier la zone.
4. Attendre la validation DNS et l’émission du certificat, activer **Enforce HTTPS** et vérifier le domaine nu, la redirection de `www` et celle de l’ancienne adresse GitHub Pages.
5. Mettre à jour dans `index.html` le canonical, l’image Open Graph et les URL JSON-LD seulement une fois le domaine opérationnel.

[Guide GitHub : domaine personnalisé](https://docs.github.com/fr/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
