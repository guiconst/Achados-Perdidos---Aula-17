import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

// Aula 18: usar supabase.auth e supabase.from('objetos_encontrados')
export const supabase = url && key ? createClient(url, key) : null
