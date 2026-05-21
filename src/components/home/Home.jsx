import React, { useState } from 'react'
import Books from '../books/Books.component'
import { books } from '../../utils/books.data.js'
const Home = () => {
    const [search,setSearch]= useState("");
    const [filter,setFilter]= useState(books)
    
    function handleSearch(q){
        setSearch(q)
        const term = q.trim().toLowerCase()
        if(!term){
            setFilter(books)
            return
        }
        const searchBook = books.filter((b)=>b.title.toLowerCase().includes(term) || b.author.toLowerCase().includes(term))
        setFilter(searchBook)
    }

  return (
    <div>
        <div>
            <h1>The Book Store</h1>
            <input type="text" name="" id="" value={search} onChange={(e)=>handleSearch(e.target.value)} placeholder="Search by title or author" />
        </div>
        
        {
            filter.length === 0 ? (
                <p style={{textAlign:'center',marginTop:20}}>No books found for "{search}"</p>
            ) : (
                filter.map((data)=>{
                    return(
                        <Books key ={data.id} data={data}/>
                    )
                })
            )
        }

      
    </div>
  )
}

export default Home
