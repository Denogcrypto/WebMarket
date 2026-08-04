from fastapi import APIRouter

router = APIRouter(prefix="/categories", tags=["Categories"])

CATEGORIES = [
    {"id": "electronica",  "nombre": "Electrónica",  "icono": "📱"},
    {"id": "hogar",        "nombre": "Hogar",         "icono": "🏠"},
    {"id": "moda",         "nombre": "Moda",          "icono": "👗"},
    {"id": "deportes",     "nombre": "Deportes",      "icono": "⚽"},
    {"id": "tecnologia",   "nombre": "Tecnología",    "icono": "💻"},
    {"id": "belleza",      "nombre": "Belleza",       "icono": "💄"},
    {"id": "juguetes",     "nombre": "Juguetes",      "icono": "🧸"},
    {"id": "libros",       "nombre": "Libros",        "icono": "📚"},
    {"id": "mascotas",     "nombre": "Mascotas",      "icono": "🐾"},
    {"id": "automotor",    "nombre": "Automotor",     "icono": "🚗"},
    {"id": "otros",        "nombre": "Otros",         "icono": "📦"},
]


@router.get("/")
def get_categories():
    return CATEGORIES
