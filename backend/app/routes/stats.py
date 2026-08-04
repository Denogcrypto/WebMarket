from fastapi import APIRouter
from app.services.storage import Storage

router = APIRouter(prefix="/stats", tags=["Stats"])
store = Storage("products.json")


@router.get("/")
def get_stats():
    products = store.get_all()
    total = len(products)
    publicados = sum(1 for p in products if p.get("estado") == "publicado")
    agotados = sum(1 for p in products if p.get("stock", 0) == 0)
    categorias: dict = {}
    for p in products:
        cat = p.get("categoria", "otros")
        categorias[cat] = categorias.get(cat, 0) + 1
    mas_vistos = sorted(products, key=lambda x: x.get("vistas", 0), reverse=True)[:5]
    return {
        "total_productos": total,
        "publicados": publicados,
        "agotados": agotados,
        "por_categoria": categorias,
        "mas_vistos": mas_vistos,
    }
