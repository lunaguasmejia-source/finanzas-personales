# 💰 Finanzas Personales

Aplicación web para administrar **ingresos, gastos, categorías y presupuestos mensuales**. Funciona desde cualquier dispositivo 📱💻 (diseño responsive, mobile-first), tiene modo claro y oscuro 🌗 y se puede **instalar como aplicación** (PWA).

📚 Proyecto del **Taller 4: Desarrollo backend y frontend + DB + GitHub + Deploy**.

## 👩‍💻 Integrantes

| Integrante | Rol principal |
|---|---|
| 👑 Luna Aguas Mejía (líder) | Arquitectura base, DevOps, despliegue y coordinación |
| 🗄️ María Paula Rivera | Base de datos y modelado relacional |
| 🔐 Isabella Zambrano | API REST, autenticación y seguridad |
| ⚙️ Alejandra Londoño | Frontend: hooks, sesión y transacciones |
| 🎨 Angie Rodríguez | Frontend: dashboard, categorías, presupuestos y PWA |

## 🌐 Enlaces de producción

| Servicio | URL |
|---|---|
| 🖥️ Frontend (Vercel) | https://finanzas-personales-mauve-kappa.vercel.app/ |
| 🛠️ Backend (Render) | https://finanzas-personales-7bqa.onrender.com |
| 📖 Documentación de la API (Swagger) | https://finanzas-personales-7bqa.onrender.com/api/docs |

> ⏳ El backend está en el plan gratuito de Render: si lleva un rato sin uso, la primera petición puede tardar cerca de un minuto en responder.

## ✨ Funcionalidades

1. 🔑 **Autenticación y perfil:** registro e inicio de sesión con JWT, sesión persistente y configuración de moneda y presupuesto base.
2. 📊 **Dashboard analítico:** balance del mes (ingresos vs. gastos), tarjetas de indicadores (KPIs) y gráficos por categoría.
3. 💸 **Transacciones (CRUD):** registrar, editar, eliminar y listar ingresos y gastos con fecha, monto, descripción, tipo y categoría.
4. 🔍 **Filtros y búsqueda:** por rango de fechas, tipo, categoría y texto.
5. 🏷️ **Categorías y presupuestos:** categorías personalizadas con límite de gasto mensual y alertas visuales al acercarse o superar el límite.
6. 📲 **PWA:** instalable en computador y celular, con caché de recursos estáticos.

## 🧰 Tecnologías

| Capa | Tecnología |
|---|---|
| 🎨 Frontend | React (Vite), Material UI (MUI), React Router, Axios, MUI X Charts |
| ⚙️ Backend | Node.js, Express |
| 🗄️ Base de datos | PostgreSQL (Neon) con Sequelize como ORM y migraciones |
| 🔐 Seguridad | JWT, bcrypt, express-validator |
| 📖 Documentación | Swagger / OpenAPI |
| 🚀 Despliegue | Vercel (frontend) y Render (backend) |

## 📁 Estructura del repositorio

```
finanzas-personales/
├── backend/
│   ├── migrations/            # Migraciones de la base de datos
│   ├── seeders/               # Datos de demostración
│   ├── src/
│   │   ├── config/            # Conexión a la BD y Swagger
│   │   ├── controllers/
│   │   ├── middlewares/       # Auth JWT, validación y errores
│   │   ├── models/            # Modelos Sequelize
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   └── .env.example
├── frontend/
│   ├── public/                # manifest.json, sw.js e iconos de la PWA
│   ├── src/
│   │   ├── features/          # Arquitectura por características
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── transactions/
│   │   │   └── categories/
│   │   ├── shared/            # Componentes, servicios y utilidades comunes
│   │   ├── theme/             # Tema claro/oscuro de MUI
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vercel.json
│   └── .env.example
└── docs/
    ├── der.png                # Diagrama entidad-relación
    └── pwa-*.png              # Capturas de la PWA
```

## 🗄️ Modelo de datos

![Diagrama entidad-relación](docs/der.png)

La base de datos es relacional (PostgreSQL) y está normalizada en cuatro tablas, con integridad referencial mediante llaves foráneas.

| Tabla | Descripción | Campos principales |
|---|---|---|
| `users` | Usuarios de la aplicación | id, name, email (único), password (hash), currency, baseBudget |
| `categories` | Categorías de ingreso o gasto de cada usuario | id, name, type, monthlyLimit, userId (FK) |
| `transactions` | Movimientos financieros | id, amount, description, date, type, categoryId (FK), userId (FK) |
| `budgets` | Presupuestos por categoría, mes y año | id, month, year, amount, categoryId (FK), userId (FK) |

**🔗 Relaciones**

- Un usuario tiene muchas categorías, transacciones y presupuestos (`ON DELETE CASCADE`).
- Una categoría tiene muchas transacciones (`ON DELETE RESTRICT`: no se puede eliminar una categoría que ya tiene movimientos).
- Una categoría tiene muchos presupuestos (`ON DELETE CASCADE`).

En la interfaz, el límite mensual de cada categoría de gasto (`monthlyLimit`) se compara con lo gastado en el mes para mostrar las alertas.

## 🛠️ API REST

La documentación interactiva (Swagger) está en `/api/docs`. Todas las rutas, excepto registro, inicio de sesión y `/api/health`, requieren el header `Authorization: Bearer <token>`.

| Recurso | Endpoints |
|---|---|
| ❤️ Salud | `GET /api/health` |
| 🔑 Auth | `POST /api/auth/register`, `POST /api/auth/login` |
| 👤 Usuario | `GET /api/users/me`, `PUT /api/users/me` |
| 🏷️ Categorías | `GET /api/categories`, `POST /api/categories`, `PUT /api/categories/:id`, `DELETE /api/categories/:id` |
| 💸 Transacciones | `GET /api/transactions`, `POST /api/transactions`, `PUT /api/transactions/:id`, `DELETE /api/transactions/:id` |

**🔍 Filtros de `GET /api/transactions`** (parámetros de consulta opcionales): `from`, `to` (fechas `AAAA-MM-DD`), `type` (`ingreso` o `gasto`), `categoryId` y `search` (texto en la descripción).

**🔒 Seguridad y errores**

- Las contraseñas se guardan con hash de bcrypt y el inicio de sesión devuelve un JWT con vigencia de 7 días.
- Cada usuario solo puede ver y modificar sus propios datos.
- Los datos de entrada se validan con express-validator.
- Todos los errores responden con el mismo formato: `{ "message": "...", "status": 400 }`.
- Códigos usados: `400` datos inválidos, `401` sin token o token inválido, `404` no encontrado y `409` conflicto (por ejemplo, correo repetido o categoría con transacciones).

## 🎨 Frontend

**🧩 Arquitectura por características (Feature-Based).** Cada módulo agrupa sus propios componentes, hooks, servicios y páginas:

| Módulo | Contenido |
|---|---|
| `auth` | Contexto de sesión, `useAuth`, servicios de login/registro/perfil, páginas de login, registro y perfil |
| `transactions` | `useTransactions`, servicios, tabla con filtros y formulario de creación/edición |
| `categories` | `useCategories`, servicios, tarjetas de presupuesto con alertas y formulario |
| `dashboard` | `useDashboardData`, tarjetas KPI y gráficos |
| `shared` | Cliente HTTP (Axios), `ProtectedRoute`, `Layout` y utilidades (formato de dinero, fechas, mensajes de error) |
| `theme` | Tema claro/oscuro de MUI, que se recuerda entre sesiones |

**🪝 Hooks.** Se usan `useState`, `useEffect`, `useContext` y `useMemo`, y hooks personalizados para encapsular la lógica y el consumo de la API: `useAuth`, `useTransactions`, `useCategories` y `useDashboardData`. Los filtros de transacciones y los cálculos del dashboard se hacen con `useMemo`.

**🔐 Sesión.** El token JWT se guarda en `localStorage` y el cliente HTTP lo envía en cada petición. Al recargar, la sesión se recupera consultando `/api/users/me`. Si la API responde `401`, se cierra la sesión.

**🖌️ Interfaz.** Está construida con componentes de Material UI, es responsive (mobile-first) y soporta modo claro y oscuro, sin CSS manual.

## 📲 PWA (Progressive Web App)

La aplicación se puede instalar en computador y celular:

- 📄 `frontend/public/manifest.json`: nombre, colores, iconos y modo `standalone`.
- ⚙️ `frontend/public/sw.js`: Service Worker que guarda en caché los recursos estáticos y, sin conexión, muestra la aplicación ya cargada. Las llamadas a la API nunca se guardan en caché.
- 🧪 El Service Worker solo se registra en la versión de producción.

**📥 Cómo instalarla**

- 💻 **Computador (Chrome o Edge):** abrir la URL del frontend y pulsar el icono de instalar en la barra de direcciones.
- 📱 **Celular:** abrir la URL en el navegador y elegir "Instalar app" o "Añadir a pantalla de inicio" en el menú.

**🧪 Cómo probarla en local**

```bash
cd frontend
npm run build
npm run preview
```

Luego abrir `http://localhost:4173` y revisar la pestaña *Application* de las herramientas de desarrollador.

### 📸 Capturas de la PWA

**📄 Manifiesto:** el navegador lee el nombre, el nombre corto y la descripción de la app.

![Manifiesto de la PWA](docs/pwa-manifest.png)

**⚙️ Service Worker:** `sw.js` aparece activado y en ejecución.

![Service Worker activo](docs/pwa-service-worker.png)

**✅ Instalación:** Chrome confirma que la aplicación se instaló correctamente.

![Instalación de la PWA](docs/pwa-instalacion.png)

**🖥️ Aplicación instalada:** se abre en su propia ventana, como una aplicación de escritorio.

![Aplicación instalada](docs/pwa-app-instalada.png)

## 🚀 Instalación local

**Requisitos:** Node.js 18 o superior, Git y una base de datos PostgreSQL (local o en la nube, por ejemplo Neon).

**1️⃣ Clonar el repositorio**

```bash
git clone https://github.com/lunaguasmejia-source/finanzas-personales.git
cd finanzas-personales
```

**2️⃣ Backend**

```bash
cd backend
npm install
cp .env.example .env        # completar con los valores reales
npx sequelize-cli db:migrate
npm run dev
```

El servidor queda en `http://localhost:3000` (documentación en `http://localhost:3000/api/docs`).

**3️⃣ Frontend** (en otra terminal)

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

La aplicación queda en `http://localhost:5173`.

**4️⃣ Datos de demostración (opcional)**

Primero hay que registrar un usuario desde la aplicación. Luego, desde `backend/`:

```bash
npx sequelize-cli db:seed:all
```

El seeder agrega categorías y transacciones de ejemplo al primer usuario registrado.

## 🔑 Variables de entorno

**Backend (`backend/.env`)**

| Variable | Descripción |
|---|---|
| `PORT` | Puerto del servidor (por defecto 3000) |
| `DATABASE_URL` | Cadena de conexión a PostgreSQL |
| `DB_SSL` | `true` para bases en la nube, `false` para una base local |
| `JWT_SECRET` | Clave con la que se firman los tokens |
| `FRONTEND_URL` | URL del frontend permitida por CORS (varias separadas por coma) |

**Frontend (`frontend/.env`)**

| Variable | Descripción |
|---|---|
| `VITE_API_URL` | URL base de la API, por ejemplo `http://localhost:3000/api` |

🙈 Los archivos `.env` no se suben al repositorio; cada carpeta incluye un `.env.example` como guía.

## ☁️ Despliegue

**🛠️ Backend en Render**

- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Health Check Path: `/api/health`
- Variables: `DATABASE_URL`, `DB_SSL`, `JWT_SECRET` y `FRONTEND_URL` (la URL de Vercel).

**🖥️ Frontend en Vercel**

- Root Directory: `frontend`
- Framework: Vite
- Variable: `VITE_API_URL` (la URL de Render terminada en `/api`).
- `vercel.json` redirige todas las rutas a `index.html`, para que recargar en una ruta como `/transactions` no dé error 404.

**🗄️ Base de datos en Neon:** PostgreSQL en la nube, con las tablas creadas mediante las migraciones de `backend/migrations`.

## 🌿 Flujo de trabajo (GitFlow)

El desarrollo se gestionó con ramas `main`, `develop` y `feature/*`. Cada entrega se trabajó en una rama de característica y se integró a `develop` mediante Pull Request con *Squash and merge*, de modo que `main` conserva un commit por entrega:

| Entrega | Contenido |
|---|---|
| 1️⃣ | Inicialización y arquitectura base: repositorio, estructura Feature-Based, tema MUI claro/oscuro y servidor Node con conexión a la base de datos |
| 2️⃣ | Backend API y modelado relacional: migraciones, CRUD, autenticación JWT y Swagger |
| 3️⃣ | Frontend, hooks y dashboard: integración con la API, vistas responsivas, tablas filtrables y dashboard |
| 4️⃣ | PWA, despliegue en Render y Vercel, README con URLs de producción y merge final a `main` |

🔎 Las ramas `feature/backend-api` y `feature/frontend` conservan los commits individuales de cada integrante y los Pull Requests como evidencia de trazabilidad.