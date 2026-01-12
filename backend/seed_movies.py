"""
Seed the database with sample movies
Run this script to populate the database with popular movies
"""
from database import SessionLocal
from models.movie import Movie
from services.movie_service import MovieService
from schemas.movie import MovieCreate

# Sample movies data
SAMPLE_MOVIES = [
    {
        "title": "The Matrix",
        "description": "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
        "genre": "Sci-Fi, Action",
        "director": "Lana Wachowski, Lilly Wachowski",
        "year": 1999,
        "rating": 8.7,
        "poster_url": "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
        "imdb_id": "tt0133093"
    },
    {
        "title": "Inception",
        "description": "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
        "genre": "Sci-Fi, Thriller",
        "director": "Christopher Nolan",
        "year": 2010,
        "rating": 8.8,
        "poster_url": "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
        "imdb_id": "tt1375666"
    },
    {
        "title": "The Dark Knight",
        "description": "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        "genre": "Action, Crime, Drama",
        "director": "Christopher Nolan",
        "year": 2008,
        "rating": 9.0,
        "poster_url": "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        "imdb_id": "tt0468569"
    },
    {
        "title": "Pulp Fiction",
        "description": "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
        "genre": "Crime, Drama",
        "director": "Quentin Tarantino",
        "year": 1994,
        "rating": 8.9,
        "poster_url": "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
        "imdb_id": "tt0110912"
    },
    {
        "title": "The Shawshank Redemption",
        "description": "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        "genre": "Drama",
        "director": "Frank Darabont",
        "year": 1994,
        "rating": 9.3,
        "poster_url": "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
        "imdb_id": "tt0111161"
    },
    {
        "title": "Forrest Gump",
        "description": "The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.",
        "genre": "Drama, Romance",
        "director": "Robert Zemeckis",
        "year": 1994,
        "rating": 8.8,
        "poster_url": "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
        "imdb_id": "tt0109830"
    },
    {
        "title": "The Godfather",
        "description": "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
        "genre": "Crime, Drama",
        "director": "Francis Ford Coppola",
        "year": 1972,
        "rating": 9.2,
        "poster_url": "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
        "imdb_id": "tt0068646"
    },
    {
        "title": "Interstellar",
        "description": "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        "genre": "Sci-Fi, Drama, Adventure",
        "director": "Christopher Nolan",
        "year": 2014,
        "rating": 8.6,
        "poster_url": "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        "imdb_id": "tt0816692"
    },
    {
        "title": "The Lord of the Rings: The Fellowship of the Ring",
        "description": "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.",
        "genre": "Fantasy, Adventure, Drama",
        "director": "Peter Jackson",
        "year": 2001,
        "rating": 8.8,
        "poster_url": "https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnJk2jqK3Up.jpg",
        "imdb_id": "tt0120737"
    },
    {
        "title": "Fight Club",
        "description": "An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much, much more.",
        "genre": "Drama, Thriller",
        "director": "David Fincher",
        "year": 1999,
        "rating": 8.8,
        "poster_url": "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
        "imdb_id": "tt0137523"
    },
    {
        "title": "Goodfellas",
        "description": "The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners.",
        "genre": "Crime, Drama",
        "director": "Martin Scorsese",
        "year": 1990,
        "rating": 8.7,
        "poster_url": "https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg",
        "imdb_id": "tt0099685"
    },
    {
        "title": "The Avengers",
        "description": "Earth's mightiest heroes must come together and learn to fight as a team if they are going to stop the mischievous Loki and his alien army from enslaving humanity.",
        "genre": "Action, Adventure, Sci-Fi",
        "director": "Joss Whedon",
        "year": 2012,
        "rating": 8.0,
        "poster_url": "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
        "imdb_id": "tt0848228"
    },
    {
        "title": "Parasite",
        "description": "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
        "genre": "Thriller, Drama, Comedy",
        "director": "Bong Joon-ho",
        "year": 2019,
        "rating": 8.5,
        "poster_url": "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
        "imdb_id": "tt6751668"
    },
    {
        "title": "Spirited Away",
        "description": "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits.",
        "genre": "Animation, Fantasy, Adventure",
        "director": "Hayao Miyazaki",
        "year": 2001,
        "rating": 8.6,
        "poster_url": "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
        "imdb_id": "tt0245429"
    },
    {
        "title": "The Prestige",
        "description": "After a tragic accident, two stage magicians engage in a battle to create the ultimate illusion while sacrificing everything they have to outwit each other.",
        "genre": "Drama, Mystery, Thriller",
        "director": "Christopher Nolan",
        "year": 2006,
        "rating": 8.5,
        "poster_url": "https://image.tmdb.org/t/p/w500/5MXyQfz8xUP3dIFPTubhTsbFY6N.jpg",
        "imdb_id": "tt0482571"
    },
    {
        "title": "Gladiator",
        "description": "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.",
        "genre": "Action, Drama, Adventure",
        "director": "Ridley Scott",
        "year": 2000,
        "rating": 8.5,
        "poster_url": "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
        "imdb_id": "tt0172495"
    },
    {
        "title": "The Lion King",
        "description": "Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself.",
        "genre": "Animation, Drama, Adventure",
        "director": "Roger Allers, Rob Minkoff",
        "year": 1994,
        "rating": 8.5,
        "poster_url": "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
        "imdb_id": "tt0110357"
    },
    {
        "title": "Whiplash",
        "description": "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student's potential.",
        "genre": "Drama, Music",
        "director": "Damien Chazelle",
        "year": 2014,
        "rating": 8.5,
        "poster_url": "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SwsLCJ8JtXr.jpg",
        "imdb_id": "tt2582802"
    },
    {
        "title": "The Departed",
        "description": "An undercover cop and a mole in the police force attempt to identify each other while infiltrating an Irish gang in South Boston.",
        "genre": "Crime, Drama, Thriller",
        "director": "Martin Scorsese",
        "year": 2006,
        "rating": 8.5,
        "poster_url": "https://image.tmdb.org/t/p/w500/nT97ifVT2J1yMQmeKNHtdi3H3qo.jpg",
        "imdb_id": "tt0407887"
    },
    {
        "title": "Django Unchained",
        "description": "With the help of a German bounty-hunter, a freed slave sets out to rescue his wife from a brutal plantation owner in Mississippi.",
        "genre": "Western, Drama",
        "director": "Quentin Tarantino",
        "year": 2012,
        "rating": 8.4,
        "poster_url": "https://image.tmdb.org/t/p/w500/7oWY8VDWW7thTzWh3OKYRkWPlD2.jpg",
        "imdb_id": "tt1853728"
    }
]

def seed_movies():
    """Seed the database with sample movies"""
    db = SessionLocal()
    try:
        print("Starting to seed movies...")
        count = 0
        
        for movie_data in SAMPLE_MOVIES:
            # Check if movie already exists
            existing = db.query(Movie).filter(Movie.title == movie_data["title"]).first()
            if existing:
                print(f"Movie '{movie_data['title']}' already exists, skipping...")
                continue
            
            movie_create = MovieCreate(**movie_data)
            MovieService.create_movie(db, movie_create)
            count += 1
            print(f"Added: {movie_data['title']}")
        
        print(f"\n✅ Successfully seeded {count} movies!")
        print(f"Total movies in database: {db.query(Movie).count()}")
        
    except Exception as e:
        print(f"❌ Error seeding movies: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_movies()
