/**
 * Formulaire de capture Systeme.io (gratuit) avant les PDF.
 * Tant que scriptSrc est vide, les pages /fr/guides-gratuits/ et /en/free-guides/
 * gardent les téléchargements directs (aucune perte d'accès).
 * Une fois le formulaire « Inline form » créé dans Systeme.io (bouton Script),
 * coller l'URL du script ici, puis publier. Ne retirer les liens directs
 * de /fr/links/ et /en/links/ qu'après une inscription de contrôle réussie.
 */
export const capture = {
  fr: { scriptSrc: '', scriptId: '' },
  en: { scriptSrc: '', scriptId: '' },
} as const;
