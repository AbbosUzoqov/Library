from pydantic import BaseModel, Field

class SBookAdd(BaseModel):
  title: str
  author: str
  year: int
  pages: int = Field(gt=10)
  is_read: bool = False

class SBook(SBookAdd):
  id: int
  class Config:
        from_attributes = True
