export const FORMATS = ['5v5', '7v7', '11v11'];
export const ROLES = { JOUEUR: 'joueur', ADMIN: 'admin' };
export const STATUTS_RESERVATION = {
  EN_ATTENTE: 'en_attente_paiement',
  CONFIRMEE: 'confirmee',
  ANNULEE: 'annulee',
  TERMINEE: 'terminee',
};
export const API_URL = process.env.EXPO_PUBLIC_API_URL;
