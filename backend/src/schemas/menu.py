from pydantic import BaseModel, Field


class MenuItemBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    category: str = Field(..., min_length=1, max_length=60)
    price: float = Field(..., gt=0)
    description: str | None = None
    image_url: str | None = None
    is_available: bool = True


class MenuItemCreate(MenuItemBase):
    pass


class MenuItemUpdate(BaseModel):
    name: str | None = Field(None, min_length=1, max_length=120)
    category: str | None = Field(None, min_length=1, max_length=60)
    price: float | None = Field(None, gt=0)
    description: str | None = None
    image_url: str | None = None
    is_available: bool | None = None


class MenuItemResponse(MenuItemBase):
    id: int

    model_config = {"from_attributes": True}
