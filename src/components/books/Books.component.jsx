import React from 'react'
import './Books.component.css'

const Books = (prop) => {
      const d = prop.data
  return (
    <div className="book-card" key={d.id}>
      <img className="book-cover" src={d.coverImage} alt={d.title} />
      <div className="book-info">
        <h2 className="book-title">{d.title}</h2>
        <p className="book-author">{d.author}</p>
        <p className="book-meta">{d.publishDate}</p>
        <p>{d.pages}</p>
        <p className="book-description">{d.description}</p>
      </div>
    </div>
  )
}

export default Books
