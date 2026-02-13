# srn-spaceships

Prueba Técnica — React Native (Expo) + Backend Node/Express + Docker

Solución móvil desacoplada para consultar un catálogo de naves, compuesta por:

- **backend/**: API REST (Express) con dataset estático JSON.
- **mobile/**: App Expo (React Native) que consume la API.

---

## Requisitos

- Docker + Docker Compose
- Node 18+ (ideal 20+)
- Expo Go (teléfono) o emulador/simulador

---

## Estructura del repo

- `backend/`: API REST (Express) + dataset JSON.
- `mobile/`: App Expo (React Native) + tests Jest.

---

## 0) Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/srn-spaceships.git
cd srn-spaceships
```

---

## 1) Backend (API) — levantar con Docker

Desde la raíz del repo:

```bash
cd backend
docker compose up --build
```

### Endpoints

- `GET /health` → `{"ok": true}`
- `GET /spaceships` → retorna el listado de 10 naves desde JSON

### API local

- http://localhost:4000

---

## 2) Mobile (Expo) — ejecutar la app

Desde la raíz del repo:

```bash
cd mobile
npm install
npx expo start
```

### Conectividad (API URL)

La app resuelve la URL base así:

- **iOS Simulator**: `http://localhost:4000`
- **Android Emulator**: `http://10.0.2.2:4000`
- **Teléfono físico (misma WiFi)**: usar tu IP LAN con variable de entorno

#### Ejemplo (teléfono físico)

**Windows PowerShell:**
```bash
$env:EXPO_PUBLIC_API_URL="http://TU_IP_LAN:4000"; npx expo start
```

**macOS / Linux:**
```bash
EXPO_PUBLIC_API_URL="http://TU_IP_LAN:4000" npx expo start
```

> Tip: tu IP LAN suele verse como `192.168.x.x` o `10.0.x.x` (misma WiFi del teléfono).

---

## 3) Tests Unitarios (Jest)

Se incluye un test unitario para la lógica de filtrado (`filterSpaceships`) usando Jest (con cobertura 100%).

```bash
cd mobile
npm test
```

Opcional:

```bash
npm run test:watch
npm run test:coverage
```

---

## 4) Video Demo

https://share.descript.com/view/P39ZdFOlSQa

---

## Preguntas técnicas

### 1) EAS Build: pasos y configuración en `eas.json` para generar `.apk` y `.ipa`

Instalar EAS CLI:

```bash
npm i -g eas-cli
```

Login:

```bash
eas login
```

Inicializar:

```bash
cd mobile
eas build:configure
```

Ejemplo `eas.json` mínimo:

```json
{
  "cli": { "version": ">= 7.0.0" },
  "build": {
    "preview": {
      "distribution": "internal",
      "android": { "buildType": "apk" }
    },
    "production": {
      "android": { "buildType": "app-bundle" },
      "ios": { "simulator": false }
    }
  }
}
```

Comandos:

```bash
eas build -p android --profile preview
eas build -p android --profile production
eas build -p ios --profile production
```

---

### 2) Offline First: ¿qué BD local usarías y por qué?

Usaría **SQLite (`expo-sqlite`)** para cachear el catálogo:

- liviana y estable
- consultas rápidas (por facción)
- permite fallback offline leyendo desde SQLite
- fácil de sincronizar cuando vuelve la conectividad

---

### 3) Apple Guideline 4.2: “Minimum Functionality”

Para agregar valor real sin romper la consigna, propondría:

- búsqueda por nombre + filtros
- favoritos offline
- cache offline + indicador de red
- más info en detalle si crece el dataset

---

## Checklist del desafío (cumplimiento)

- [x] Backend Node/Express con dataset estático JSON
- [x] Endpoint `GET /spaceships`
- [x] App Expo consume backend
- [x] Listado con `FlatList`
- [x] Filtro por facción
- [x] Navegación a detalle
- [x] Conectividad emulador/dispositivo (env var + baseUrl)
- [x] Docker + docker-compose para backend
- [x] Test unitario con Jest (filtro)
- [x] Video demo
- [x] Repo público nombrado **srn-spaceships**
