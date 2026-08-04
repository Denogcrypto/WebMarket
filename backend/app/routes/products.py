import logging
from datetime import datetime
from fastapi import APIRouter, HTTPException, Query
from app.models.product import Product, ProductCreate, ProductUpdate
from app.services.storage import Storage

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/products", tags=["Products"])
store = Storage("products.json")


@router.get("/", response_model=list[Product])
def get_products(
    q: str = Query(default=""),
    categoria: str = Query(default=""),
    orden: str = Query(default=""),
    estado: str = Query(default="publicado"),
):
    items = store.get_all()
    if estado:
        items = [p for p in items if p.get("estado") == estado]
    if q:
        items = [p for p in items if q.lower() in p.get("nombre", "").lower() or q.lower() in p.get("descripcion", "").lower()]
    if categoria:
        items = [p for p in items if p.get("categoria") == categoria]
    if orden == "precio_asc":
        items.sort(key=lambda x: x.get("precio", 0))
    elif orden == "precio_desc":
        items.sort(key=lambda x: x.get("precio", 0), reverse=True)
    elif orden == "nuevo":
        items.sort(key=lambda x: x.get("fecha_creacion", ""), reverse=True)
    return items


@router.get("/destacados", response_model=list[Product])
def get_destacados():
    items = [p for p in store.get_all() if p.get("estado") == "publicado"]
    return sorted(items, key=lambda x: x.get("vistas", 0), reverse=True)[:8]


@router.get("/nuevos", response_model=list[Product])
def get_nuevos():
    items = [p for p in store.get_all() if p.get("estado") == "publicado"]
    return sorted(items, key=lambda x: x.get("fecha_creacion", ""), reverse=True)[:8]


@router.get("/{id}", response_model=Product)
def get_product(id: str):
    product = store.get_by_id(id)
    if not product:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    store.update(id, {"vistas": product.get("vistas", 0) + 1})
    return {**product, "vistas": product.get("vistas", 0) + 1}


@router.post("/", response_model=Product, status_code=201)
def create_product(data: ProductCreate):
    product = Product(**data.model_dump())
    store.create(product.model_dump())
    logger.info(f"Producto creado: {product.id}")
    return product


@router.put("/{id}", response_model=Product)
def update_product(id: str, data: ProductUpdate):
    existing = store.get_by_id(id)
    if not existing:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    updates = {k: v for k, v in data.model_dump().items() if v is not None}
    updates["fecha_actualizacion"] = datetime.now().isoformat()
    updated = store.update(id, updates)
    return updated


@router.delete("/{id}", status_code=204)
def delete_product(id: str):
    if not store.delete(id):
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    logger.info(f"Producto eliminado: {id}")
