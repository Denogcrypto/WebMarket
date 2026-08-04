from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from uuid import uuid4


class ProductBase(BaseModel):
    nombre: str = Field(..., min_length=1, max_length=200)
    descripcion: str = Field(..., min_length=1, max_length=2000)
    precio: float = Field(..., gt=0)
    categoria: str
    stock: int = Field(..., ge=0)
    imagenes: list[str] = []
    vendedor: str = Field(..., min_length=1)
    estado: str = Field(default="publicado")


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    nombre: Optional[str] = None
    descripcion: Optional[str] = None
    precio: Optional[float] = None
    categoria: Optional[str] = None
    stock: Optional[int] = None
    imagenes: Optional[list[str]] = None
    vendedor: Optional[str] = None
    estado: Optional[str] = None


class Product(ProductBase):
    id: str = Field(default_factory=lambda: str(uuid4()))
    fecha_creacion: str = Field(default_factory=lambda: datetime.now().isoformat())
    fecha_actualizacion: str = Field(default_factory=lambda: datetime.now().isoformat())
    vistas: int = 0

    class Config:
        from_attributes = True
