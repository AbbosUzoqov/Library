from fastapi import FastAPI, APIRouter, status, HTTPException, Depends, Path
from schemas.books import SBookAdd, SBook
from sqlalchemy.ext.asyncio import AsyncSession
from database import get_db
from repository import BooksRepository


router = APIRouter(prefix = "/books", tags = ['Books'])

@router.post("/",status_code=status.HTTP_201_CREATED, response_model=SBook)
async def add_book(book: SBookAdd, db: AsyncSession = Depends(get_db)):
  new_book = await BooksRepository.add_book(data=book, session=db)
  return new_book

@router.get("/", status_code=status.HTTP_200_OK)
async def get_books(db: AsyncSession = Depends(get_db)):
  books = await BooksRepository.get_book(session=db)
  return books

@router.get("/{book_id}")
async def get_book(
  book_id: int = Path(..., title="ID книги"),
  db: AsyncSession = Depends(get_db)):
  book = await BooksRepository.get_one_book(book_id=book_id, session=db)
  if not book:
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Book not found')
  return book

  
@router.put("/{book_id}", response_model=SBook)
async def put_books(
  book: SBookAdd,
  book_id: int = Path(..., title="ID книги"),
  db: AsyncSession = Depends(get_db)):
  updated = await BooksRepository.update_book(book_id=book_id,book = book, session=db)
  if not updated:
     raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Book not found')
  return updated

                    
@router.delete("/{book_id}", status_code=status.HTTP_204_NO_CONTENT)
async def book_delete(
  book_id: int = Path(..., title="ID книги"),
  db: AsyncSession = Depends(get_db)
  ):
  deleted = await BooksRepository.book_delete(book_id=book_id, session=db)
  if not deleted:
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Book not found')
  return None

