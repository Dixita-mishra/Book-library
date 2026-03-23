import React, { useState, useEffect } from 'react'
import axios from 'axios';

export default function AllBooks() { 
    const [books, setBooks] = useState([]);
    useEffect(()=>{
        axios
        .get("https://openlibrary.org/search.json?q=javascript")
        .then((res)=>setBooks(res.data.docs))
    }, []);
    console.log(books);
    const bookCoverUrl = (cover_i) => {
        return `https://covers.openlibrary.org/b/id/${cover_i}-M.jpg`;
    }
  return (
    <div>
<div style={{display: 'flex', flexWrap: 'wrap', gap: '20px'}}>
        {books.map((book)=>(
            <div style={{border: '1px solid #ccc', padding: '10px', width: '200px'}}>
                <img src={bookCoverUrl(book.cover_i)}
                 alt={book.title} 
                 style={{width:'100%',height: 'auto',borderRadius: '4px'}} />
                <h2>{book.title}</h2>
                <p>Author: {book.author_name}</p>
                <p>First Published: {book.first_publish_year}</p>
            </div>
        ))}
</div>
    </div>
  )
}
