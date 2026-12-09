/**
 * Formulaire de capture Systeme.io (gratuit) avant les PDF.
 * Tant que scriptSrc est vide, les pages /fr/guides-gratuits/ et /en/free-guides/
 * gardent les téléchargements directs (aucune perte d'accès).
 * Une fois le formulaire « Inline form » créé dans Systeme.io (bouton Script),
 * coller l'URL du script ici, puis publier. Ne retirer les liens directs
 * de /fr/links/ et /en/links/ qu'après une inscription de contrôle réussie.
 */
export const capture = {
  fr: {
    scriptSrc: 'https://fin-ventures-ai.systeme.io/public/remote/page/475573594ad68a5edae2287339b594ab843fa773.js',
    scriptId: 'form-script-tag-26463612',
  },
  en: {
    scriptSrc: 'https://fin-ventures-ai.systeme.io/public/remote/page/475574661461c26ebb5dea1eb92497ef5f9c165a.js',
    scriptId: 'form-script-tag-26463662',
  },
} as const;
