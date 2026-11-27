import { createClient } from '@supabase/supabase-js'

// App "Pagamenti Corso" (progetto separato, con un suo database Supabase).
// Il Rendiconto legge da lì le quote degli allievi, in sola lettura.
// La chiave è quella pubblica dell'app (la stessa che usa la pagina pagamenti):
// può solo leggere, le modifiche le può fare solo il comitato dopo l'accesso.
export const URL_APP_PAGAMENTI = 'https://pagamenti-corso-pingue.vercel.app'

const pagamentiApp = createClient(
  'https://rdskgmvjaijgzkxstrqb.supabase.co',
  'sb_publishable_AFC622w7boHzxYgy36yYIw_kDfe2jWX',
  { auth: { persistSession: false, autoRefreshToken: false, storageKey: 'app-pagamenti' } },
)

// { voci: [{descrizione, quota, persone, previsto}], previste, incassate,
//   pagamenti: [{data, descrizione, importo}] }  oppure null se non risponde
export async function leggiQuoteApp() {
  const { data, error } = await pagamentiApp.rpc('quote_per_rendiconto')
  if (error || !data) return null
  return data
}
