# Movie & Book Search 🎬📚

A modern web application to search for movies and books in one place!

## Features

- 🎬 Search for movies using TMDB API
- 📚 Search for books using Google Books API
- 🎨 Beautiful, responsive UI with Tailwind CSS
- ⚡ Built with React + Vite for fast development
- 📱 Mobile-friendly design

## Tech Stack

- **Frontend:** React 18 + Vite
- **Styling:** Tailwind CSS
- **APIs:** TMDB API, Google Books API

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/SaanviM9/movie-book-search.git
   cd movie-book-search
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Get your TMDB API key
   - Go to [TMDB](https://www.themoviedb.org/settings/api)
   - Sign up and get your API key
   - Replace `YOUR_TMDB_API_KEY` in `src/App.jsx` with your actual key

4. Start the development server
   ```bash
   npm run dev
   ```

5. Open your browser and go to `http://localhost:5173`

## Usage

1. Enter a movie or book title
2. Select the search type (Movies or Books)
3. Click Search
4. Browse the results!

## Next Steps

- Add movie/book details page
- Add favorites functionality
- Add ratings and reviews
- Deploy to production

## License

MIT
