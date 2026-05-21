# Book Store React Project

A simple and modern book store app built with React and Vite. Search for books by title or author, view details, and enjoy a responsive UI.

## Features
- List of books with cover, title, author, publish date, and description
- Live search by title or author
- Responsive card layout with hover effects
- Friendly message when no books are found

## Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- npm

### Installation
```bash
npm install
```

### Running the App
```bash
npm run dev
```
Visit the local URL shown in your terminal (usually http://localhost:5173).

## Project Structure
```
project/
	src/
		components/
			books/
				Books.component.jsx
				Books.component.css
			home/
				Home.jsx
				Home.css
		utils/
			books.data.js
		App.jsx
		main.jsx
	public/
	index.html
	package.json
	vite.config.js
```

## Customization
- Add or edit books in `src/utils/books.data.js`.
- Adjust styles in `Books.component.css` and `Home.css`.

## License
MIT
