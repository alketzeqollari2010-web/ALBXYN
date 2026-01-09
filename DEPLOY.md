# 🚀 Udhëzime Deploy për ALBXYN

Përshkrimi hap-pas-hapi se si të deployosh ALBXYN-in në prodhim.

---

## 📋 Para se të Fillosh

Siguro se:
- ✅ Kodi është në GitHub
- ✅ Ke një OpenAI API key aktiv
- ✅ Ke llogari në Netlify (për frontend) dhe Render/Railway (për backend)

---

## **OPSIONI 1: Deploy i Plotë në Netlify + Render** (Rekomanduar)

### A. Deploy Frontend në Netlify

#### Hapi 1: Përgatit Kodin

Siguro se `index.html` ekziston në rreshtin e rrënjës dhe `server.js` nuk ndodhej në `public/`:

```
ALBXYN/
├── index.html
├── public/       (nëse ekziston)
├── server.js     (KËTU - në rrënjë)
├── package.json
└── ...
```

#### Hapi 2: Dërgojo në GitHub

```bash
git add .
git commit -m "Përgatja për deployment"
git push origin main
```

#### Hapi 3: Nyje në Netlify

1. Shko në [netlify.com](https://netlify.com)
2. Klikoje **"New site from Git"**
3. Lidhu GitHub dhe zgjidh repo `ALBXYN`
4. **Konfigurimet**:
   - **Build command**: (Lëre bosh nëse frontend-only)
   - **Publish directory**: `.` (root) ose `public`
5. Klikoje **"Deploy site"**

#### Hapi 4: Ndreqe Adresën e Backend-it në Frontend

1. Shko në [Netlify Dashboard](https://app.netlify.com)
2. Zgjidh saitin
3. Shko në **Redirects** dhe ngre prefiks `/api/` në backend-in tënd (Render/Railway)

ose ndrysho në `index.html`:

```javascript
// Ndreq këtë:
const API_URL = 'http://localhost:3000/api/chat';

// në adresen tuaj të Render:
const API_URL = 'https://albxyn-backend.onrender.com/api/chat';
```

---

### B. Deploy Backend në Render

#### Hapi 1: Krijo Llogari në Render

Shko në [render.com](https://render.com) dhe regjistrohu (mundesh përdorur GitHub).

#### Hapi 2: Krijo Shërbimin

1. Klikoje **"New +"** → **"Web Service"**
2. Lidhu GitHub repo `ALBXYN`
3. **Konfigurimet**:
   - **Name**: `albxyn-backend`
   - **Runtime**: `Node`
   - **Build command**: `npm install`
   - **Start command**: `npm start`

#### Hapi 3: Vendos Environment Variables

1. Shkoji në **Environment**
2. Shto këto variabla:
   - **OPENAI_API_KEY**: `sk-your-actual-key`
   - **PORTA**: `3000` (opsional)

3. Klikoje **"Deploy"**

#### Hapi 4: Merr URL-in

Pas deploy-it, do të shohësh URL-in tuaj (p.sh. `https://albxyn-backend.onrender.com`)

---

### C. Lidho Frontend dhe Backend

1. Shko në `index.html` në GitHub
2. Ndrysho `API_URL`:

```javascript
const API_URL = 'https://albxyn-backend.onrender.com/api/chat';
```

3. Bëj `git push`
4. Netlify do të deployojë automatikisht

---

## **OPSIONI 2: Deploy i Plotë në Vercel** (Më i Shpejtë)

Vercel përkrah Node.js backend + static files në një platform.

#### Hapi 1: Instalo Vercel CLI

```bash
npm install -g vercel
```

#### Hapi 2: Deploy

```bash
vercel
```

#### Hapi 3: Përgjigjuni pyetjeve

- **Link to existing project?** → `N`
- **Project name** → `albxyn`
- **Root directory** → `.`

#### Hapi 4: Vendos Environment Variables

1. Shko në [vercel.com/dashboard](https://vercel.com/dashboard)
2. Zgjidh projektin
3. Shko në **Settings** → **Environment Variables**
4. Shto `OPENAI_API_KEY`

#### Hapi 5: Merge-o `vercel.json`

Vercel do të krijon automatikisht konfigurimin.

---

## **OPSIONI 3: Deploy i Plotë në Railway**

#### Hapi 1: Regjistrohu në Railway

Shko në [railway.app](https://railway.app) dhe nyje me GitHub.

#### Hapi 2: Krijo Projekt

1. Klikoje **"New Project"**
2. Zgjidh **"Deploy from GitHub repo"**
3. Përzgjedh `ALBXYN`

#### Haji 3: Vendos Variables

1. Klikoje **"Variables"**
2. Shto:
   - `OPENAI_API_KEY=sk-...`
   - `PORTA=3000`

#### Hapi 4: Deploy

Klikoje **"Deploy"** - Railway do të deployojë automatikisht.

---

## ⚠️ Siguria në Deployment

### 1. MOS Shpërnda API Key

- ❌ Mos e commit në `.git`
- ❌ Mos e vendos në `index.html`
- ✅ Perdor **Environment Variables** në secilin platform

### 2. Kontrollo `.gitignore`

Siguro se `.gitignore` përmbënd:
```
.env.local
.env
node_modules/
```

### 3. Kontrolloje API Key në Produktion

Para se të deployosh, testo:
```bash
curl https://your-backend-url.com/api/statusi
```

---

## 🔧 Troubleshooting

### Problem: "OPENAI_API_KEY nuk gjendet"

**Zgjidhja**: Siguro se e vendose në environment variables të platformës, jo në `.env.local`.

### Problem: Frontend nuk mund të lidhu me backend

**Zgjidhja**: 
1. Kontrollo CORS në `server.js` (duhet të përmbajë frontend URL-in)
2. Kontrollo nëse backend URL-i në `index.html` është i saktë

### Problem: "Shumë kërkesa" (429 error)

**Zgjidhja**: OpenAI ka limit-e. Bidi për plan më të mirë apo prit.

---

## 📊 Monitorimi

### Render Dashboard
- Shko në shërbimin tuaj
- Shiko **Logs** për gabime

### Netlify Dashboard
- Shiko **Deployments** për historin
- Shiko **Analytics** për traffic

### Railway Dashboard
- Shiko **Deployments** për status
- Shiko **Logs** për output

---

## ✅ Kontrollim përfundimtar

Para se ta konsiderosh të përfunduar:

```bash
# Test lokal
npm install
npm start

# Shto .env.local me API key-in

# Testo frontend
# Shko në http://localhost:3000

# Testoni endpoint-in
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"pyetja":"Përshëndetje!"}'

# Deploy
git push origin main
# Netlify/Render/Railway do të deployojnë automatikisht
```

---

## 🎉 Gata!

ALBXYN-i tuaj tashmë është në live! 

**Frontend**: Shko në Netlify URL-in  
**Backend**: Shko në Render/Railway URL-in  
**Repo**: Shko në GitHub URL-in  

Gëzohuni!
