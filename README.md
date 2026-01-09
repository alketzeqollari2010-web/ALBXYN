# 🤖 ALBXYN - Asistenti Inteligjent në Gjuhën Shqipe

**ALBXYN** është një platformë web AI profesionale, plotësisht funksionale, që komunikon eskluzivisht në gjuhën shqipe. Ajo përdor **OpenAI API** për të dhënë përgjigje të sakta, koherente dhe të rëndësishme.

## ✨ Veçoritë Kryesore

✅ **100% në Gjuhën Shqipe** - Të gjitha përgjigjet dhe interfaset në shqip  
✅ **AI Inteligjente** - Përdor GPT-3.5 Turbo për përgjigje të mira  
✅ **Backend Sigur** - API key i mbrojtur me environment variables  
✅ **UI Moderne** - Dizajn responsive dhe minimaliste  
✅ **Gati për Deploy** - Konfiguruar për Netlify dhe serverë të tjerë  

---

## 📁 Struktura e Projektit

```
albxyn/
├── index.html              # Faqja e parë (frontend)
├── server.js              # Serveri Express
├── package.json           # Dependencat Node.js
├── .env.local.example     # Shembull i environment variables
├── netlify.toml          # Konfig për Netlify
├── vercel.json           # Konfig për Vercel
├── README.md             # Ky dokument
└── DEPLOY.md             # Udhëzime deploy hap-pas-hapi
```

---

## 🚀 Si të Instalosh dhe Të Nisësh Lokalisht

### Hapi 1: Klono Projektin

```bash
git clone https://github.com/alketzeqollari2010-web/ALBXYN.git
cd ALBXYN
```

### Hapi 2: Instalo Dependencat

```bash
npm install
```

### Hapi 3: Vendos API Key-in

1. Shko në [OpenAI API Keys](https://platform.openai.com/api-keys)
2. Krijo një API key nëse nuk ke një
3. Kopjo skedarin `.env.local.example` në `.env.local`

```bash
# Linux / Mac
cp .env.local.example .env.local

# Windows (PowerShell)
Copy-Item .env.local.example .env.local
```

4. Hap `.env.local` dhe mbush API key-in:

```
OPENAI_API_KEY=sk-your-actual-api-key-here
PORTA=3000
```

### Hapi 4: Fillo Serverin

```bash
npm start
```

Shënjestru në http://localhost:3000 në shfletuesin tuaj.

---

## 💻 Si Funksionon

### Frontend (index.html)

- **Hyrje**: Futeni pyetjen tuaj në shqip
- **Butoni "Pyet AI-në"**: Dërgon pyetjen në backend
- **Përgjigja**: Shfaqet një përgjigje nga AI-ja
- **Loader**: Animacion gjatë përgjigjes

### Backend (server.js)

- **Endpoint**: `POST /api/chat`
- **Pranon**: `{ "pyetja": "Cila është kapitali i Shqipërisë?" }`
- **Kthen**: `{ "përgjigja": "Kapitali i Shqipërisë është Tirana." }`
- **Siguria**: API key mbrojtur me .env

### OpenAI API

- Model: `gpt-3.5-turbo`
- Sistemi i AI-së: Përgjigjet vetem në shqip
- Temperature: 0.7 (balanc mes kreativiteti dhe saktësisë)

---

## 🔒 Siguria

### ⚠️ SHUMË RËNDËSISHT

- **MOS** shpërnda API key-in përmes GitHub apo email-it
- **MOS** e komitoj `.env.local` në Git
- Skedari `.gitignore` duhet të përmbajë `.env.local`
- Në deployment, vendos API key në **environment variables** të platformës

---

## 📝 Endpoints API

### 1. Kontrollo Status-in

```bash
GET http://localhost:3000/api/statusi

Përgjigja:
{
  "status": "aktiv",
  "emri": "ALBXYN",
  "version": "1.0.0"
}
```

### 2. Pyet AI-në

```bash
POST http://localhost:3000/api/chat
Content-Type: application/json

Trupi i kërkesës:
{
  "pyetja": "Çfarë është inteligjenca artificiale?"
}

Përgjigja:
{
  "përgjigja": "Inteligjenca artificiale...",
  "statusi": "sukses"
}
```

---

## 🐛 Zgjidhja e Problemeve

### Problem: "OPENAI_API_KEY nuk është vendosur"

**Zgjidhja**: Kontrollo se `.env.local` ekziston dhe përmban API key-in.

```bash
cat .env.local  # Linux/Mac
type .env.local  # Windows
```

### Problem: "Gabim në autentifikimin e OpenAI"

**Zgjidhja**: Kontrollo nëse API key-i është i saktë në `.env.local`.

### Problem: "Nuk mund të lidhu me OpenAI"

**Zgjidhja**: Kontrolloni lidhjen tuaj në internet ose statuson e OpenAI.

### Problem: AI përgjigjet në anglisht

**Zgjidhja**: Ky nuk duhet të ndodhë. Kontakto suportin ose khonto API key-in.

---

## 🌐 Deployment

Lexo dokumentin **DEPLOY.md** për udhëzime të detajuara për:

- 🔗 **GitHub** - Pushim kodi
- 🌐 **Netlify** - Deploy frontend
- 🚀 **Railway/Render** - Deploy backend

---

## 📦 Dependencat

- **express** - Serveri web
- **axios** - HTTP requests
- **dotenv** - Environment variables
- **cors** - Lejon requests nga frontend

---

## 📄 Licensa

MIT License - Mund ta përfaqësosh, modifikosh dhe shpërndash lirisht.

---

## 👨‍💻 Autor

**Alket Zeqollari**  
GitHub: [@alketzeqollari2010-web](https://github.com/alketzeqollari2010-web)

---

## 📞 Suporti

Nëse ke probleme:
1. Kontrollo `.env.local`
2. Siguro se `npm install` u bë me sukses
3. Lexo seksionin "Zgjidhja e Problemeve"
4. Krijo një issue në GitHub

---

**Shënim**: Ky projekt përdor OpenAI API, e cila mund të ketë kosto. Kontrolloni [pricing](https://openai.com/pricing).
