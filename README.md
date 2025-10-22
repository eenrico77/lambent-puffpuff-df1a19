# Soft Darts Tracker

Un'applicazione per tracciare le partite di freccette soft con sincronizzazione in tempo reale.

## 🚀 Setup

1. **Clona il progetto**
2. **Installa le dipendenze:**
   ```bash
   npm install
   ```

3. **Configura Supabase:**
   - Crea un progetto su [Supabase](https://supabase.com)
   - Copia `.env.example` in `.env`
   - Aggiungi le tue credenziali Supabase

4. **Crea la tabella nel database:**
   ```sql
   CREATE TABLE IF NOT EXISTS games (
     id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
     created_at timestamptz DEFAULT now(),
     game_type text NOT NULL,
     winner text NOT NULL,
     finishing_shot text NOT NULL,
     hand_turn integer,
     high_score integer
   );

   ALTER TABLE games ENABLE ROW LEVEL SECURITY;

   CREATE POLICY "Anyone can read games"
     ON games FOR SELECT TO anon, authenticated USING (true);

   CREATE POLICY "Anyone can insert games"
     ON games FOR INSERT TO anon, authenticated WITH CHECK (true);

   CREATE POLICY "Anyone can delete games"
     ON games FOR DELETE TO anon, authenticated USING (true);
   ```

5. **Avvia il progetto:**
   ```bash
   npm run dev
   ```

## 📦 Deploy su Netlify

1. **Build del progetto:**
   ```bash
   npm run build
   ```

2. **Configura le environment variables su Netlify:**
   - `VITE_SUPABASE_URL`: Il tuo URL Supabase
   - `VITE_SUPABASE_ANON_KEY`: La tua chiave anonima Supabase

3. **Deploy della cartella `dist`**

## 🎯 Funzionalità

- ✅ Registrazione partite in tempo reale
- ✅ Statistiche giocatori
- ✅ Storico partite
- ✅ Record e classifiche
- ✅ Export/Import dati
- ✅ Sincronizzazione cloud
- ✅ Design responsive

## 🔐 Login

- Username: `novomatic`
- Password: `dabelun`