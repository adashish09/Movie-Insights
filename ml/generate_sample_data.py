# generate_sample_data.py
import random
import pandas as pd

# Configuration
NUM_MOVIES = 1000
NUM_ACTORS = 200
GENRES = [
    "Action","Adventure","Animation","Comedy","Crime","Documentary",
    "Drama","Family","Fantasy","History","Horror","Music","Mystery",
    "Romance","Sci-Fi","Sport","Thriller","War","Western"
]
DIRECTORS = [
    "Steven Spielberg","Christopher Nolan","Quentin Tarantino","James Cameron",
    "Martin Scorsese","Ridley Scott","Peter Jackson","David Fincher",
    "Francis Ford Coppola","Tim Burton","Wes Anderson","Clint Eastwood",
    "Guy Ritchie","Joss Whedon","Ron Howard"
]

# Generate Actors
actors = [f"Actor {i}" for i in range(1, NUM_ACTORS+1)]

# Generate Movies
movies = []
movie_actors = []

for i in range(1, NUM_MOVIES+1):
    title = f"Movie {i}"
    year = random.randint(1970, 2025)
    genre = random.choice(GENRES)
    rating = round(random.uniform(5.0, 9.5), 1)
    votes = random.randint(1000, 5000000)
    director = random.choice(DIRECTORS)
    budget = random.randint(1_000_000, 300_000_000)
    runtime = random.randint(80, 220)
    
    # Main cast: pick 2-5 actors randomly
    main_cast_list = random.sample(actors, k=random.randint(2,5))
    main_cast = ", ".join(main_cast_list)
    
    movies.append({
        "title": title,
        "year": year,
        "genre": genre,
        "rating": rating,
        "votes": votes,
        "director": director,
        "main_cast": main_cast,
        "budget": budget,
        "runtime": runtime
    })
    
    for actor_name in main_cast_list:
        actor_id = actors.index(actor_name) + 1
        movie_actors.append({"movie_id": i, "actor_id": actor_id})

# Convert to DataFrames
df_movies = pd.DataFrame(movies)
df_actors = pd.DataFrame({"name": actors})
df_movie_actors = pd.DataFrame(movie_actors)

# Save CSV for ML training
df_movies.to_csv("sample_movies.csv", index=False)

# Generate SQL inserts for MySQL
with open("sample_data.sql", "w") as f:
    f.write("USE movie_insights;\n\n")
    
    # Actors
    f.write("INSERT INTO Actors (name) VALUES\n")
    f.write(",\n".join([f"('{a}')" for a in actors]) + ";\n\n")
    
    # Movies
    f.write("INSERT INTO Movies (title, year, genre, rating, votes, director, main_cast, budget, runtime) VALUES\n")
    movie_values = []
    for m in movies:
        val = f"('{m['title']}', {m['year']}, '{m['genre']}', {m['rating']}, {m['votes']}, '{m['director']}', '{m['main_cast']}', {m['budget']}, {m['runtime']})"
        movie_values.append(val)
    f.write(",\n".join(movie_values) + ";\n\n")
    
    # MovieActors
    f.write("INSERT INTO MovieActors (movie_id, actor_id) VALUES\n")
    f.write(",\n".join([f"({ma['movie_id']},{ma['actor_id']})" for ma in movie_actors]) + ";\n")

print("Generated sample data:")
print(" - sample_movies.csv (for ML)")
print(" - sample_data.sql (for database)")
