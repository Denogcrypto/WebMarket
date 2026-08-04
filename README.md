# WebMarket 🛒

Marketplace completo con FastAPI + React TypeScript. Comprá, vendé y gestioná productos desde un panel de vendedor.

## Autor

**Denogcrypto** · [github.com/Denogcrypto](https://github.com/Denogcrypto)

## Stack

**Backend:** Python · FastAPI · Uvicorn · Pydantic v2 · JSON Storage  
**Frontend:** React 18 · TypeScript · Vite · Tailwind CSS · React Router · Axios · Lucide Icons

## Funcionalidades

- Catálogo de productos con búsqueda, filtros por categoría y ordenamiento
- Carrito de compras con persistencia en LocalStorage
- Lista de favoritos
- Panel del vendedor: publicar, editar, activar/desactivar y eliminar productos
- Estadísticas (total, publicados, agotados)
- Modo oscuro
- Skeletons de carga
- Notificaciones toast

## Estructura

```
WebMarket/
├── backend/
│   ├── main.py                # FastAPI app
│   ├── requirements.txt
│   ├── app/
│   │   ├── models/product.py  # Modelos Pydantic
│   │   ├── services/storage.py
│   │   └── routes/            # products / categories / stats
│   └── data/products.json     # Datos iniciales (8 productos)
└── frontend/
    ├── src/
    │   ├── components/        # Navbar, ProductCard, Skeleton
    │   ├── context/           # CartContext, ToastContext
    │   ├── pages/             # Home, Products, ProductDetail, Cart, Favorites, Seller
    │   ├── services/api.ts    # Axios services
    │   └── types/index.ts
    ├── vite.config.ts         # Proxy /api → localhost:8000
    └── tailwind.config.js
```

## Levantar la app

### Opción 1 — Script automático (recomendado)

Levanta el backend y el frontend con un solo comando.

**Linux / Mac**
```bash
./start.sh
```

**Windows**
```bat
start.bat
```

> La primera vez instala el entorno virtual de Python y los paquetes de npm automáticamente.  
> En Linux/Mac, `Ctrl+C` detiene ambos servidores. En Windows, cerrá las dos ventanas que se abren.

---

### Opción 2 — Manual (dos terminales)

**Terminal 1 — Backend**
```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --reload
# → http://localhost:8000
```

**Terminal 2 — Frontend**
```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

El frontend usa un proxy de Vite que redirige `/api/*` al backend en `localhost:8000`.

## API endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /products | Listar productos (params: q, categoria, orden, estado) |
| GET | /products/destacados | Productos destacados |
| GET | /products/nuevos | Últimos 6 productos |
| GET | /products/{id} | Detalle de producto |
| POST | /products | Crear producto |
| PUT | /products/{id} | Actualizar producto |
| DELETE | /products/{id} | Eliminar producto |
| GET | /categories | Categorías disponibles |
| GET | /stats | Estadísticas generales |
