from  sqlalchemy.ext.asyncio import AsyncSession
from models.books import BooksModel
from schemas.books import SBook, SBookAdd
from sqlalchemy import select, delete, update


class BooksRepository:
  @classmethod
  async def add_book(cls, data: SBookAdd, session: AsyncSession):
    book_data = data.model_dump()
    book = BooksModel(**book_data)
    session.add(book)
    await session.commit()
    await session.refresh(book)
    return book
  
  @classmethod
  async def get_book(cls, session: AsyncSession):
    query = select(BooksModel)
    result = await session.execute(query)
    books_model = result.scalars().all()
    return books_model
  
  @classmethod
  async def get_one_book(cls, book_id: SBook, session: AsyncSession):
    query = select(BooksModel).where(BooksModel.id == book_id)
    result = await session.execute(query)
    books_model = result.scalar_one_or_none()
    return books_model
  
  @classmethod
  async def update_book(cls, book_id: int, book: SBookAdd, session: AsyncSession):
    book_update = book.model_dump()
    query = (
      update(BooksModel)
      .where(BooksModel.id == book_id)
      .values(**book_update)
      .returning(BooksModel)
    )
    result = await session.execute(query)  
    new_books_model = result.scalar_one_or_none()
    await session.commit()
    return new_books_model
  
  @classmethod
  async def book_delete(cls,book_id:int, session: AsyncSession):
    query = (
      select(BooksModel)
      .where(BooksModel.id == book_id)
    )
    result = await session.execute(query)
    exists = result.scalar_one_or_none() is not None

    if not exists:
      return None

    delete_query = delete(BooksModel).where(BooksModel.id == book_id)
    await session.execute(delete_query)
    await session.commit()
    return True




    
  

    

