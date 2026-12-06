# Site vitrine QR-Event (Next.js)

Site de présentation de QR-Event, fait pour pousser au téléchargement de l'application Android.

## Lancer le site

Il faut Node.js 18.18 ou plus récent.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # version de production
```

## À compléter avant la mise en ligne

Ouvrez `lib/site.js` et remplacez :

| Champ | Exemple |
|---|---|
| `apkUrl` | lien direct vers le fichier `.apk` (une GitHub Release, par exemple) |
| `webAppUrl` | adresse de la version web de QR-Event |
| `email` | adresse du support |
| `whatsapp` | numéro au format 2376XXXXXXXX |
| `commission` | commission par billet payant, affichée sur la page Organisateurs |

## Pages

- `/` : accueil
- `/evenements` : catégories et villes
- `/organisateurs` : fonctionnalités, tableau de bord, scanner, tarif
- `/telecharger` : bouton APK et étapes d'installation
- `/aide` : FAQ complète et contact

## Où modifier quoi

- Textes communs (catégories, villes, FAQ, photos) : `lib/site.js`
- Styles et couleurs : `app/globals.css` (variables en haut du fichier)
- Maquettes de l'application (téléphones, tableau de bord) : `components/Phones.js`

## Photos

Les photos viennent de Pexels (licence Pexels : usage gratuit, y compris commercial, sans attribution obligatoire).
Elles sont chargées depuis `images.pexels.com` et optimisées par `next/image`.
Pour utiliser vos propres photos, placez-les dans `public/photos/` et changez les adresses dans `PHOTOS` (`lib/site.js`).

## Hébergement

Vercel (gratuit pour ce type de site) : importez le dépôt, aucun réglage n'est nécessaire.
