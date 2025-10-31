-- database/sample-data.sql

USE movie_insights;

INSERT INTO Movies (title, year, genre, rating, votes, director, main_cast, budget, runtime) VALUES
('The Shawshank Redemption', 1994, 'Drama', 9.3, 2300000, 'Frank Darabont', 'Tim Robbins, Morgan Freeman', 25000000, 142),
('The Dark Knight', 2008, 'Action', 9.0, 2400000, 'Christopher Nolan', 'Christian Bale, Heath Ledger', 185000000, 152),
('Inception', 2010, 'Sci-Fi', 8.8, 2100000, 'Christopher Nolan', 'Leonardo DiCaprio', 160000000, 148),
('Pulp Fiction', 1994, 'Crime', 8.9, 1800000, 'Quentin Tarantino', 'John Travolta, Samuel L. Jackson', 8000000, 154),
('Interstellar', 2014, 'Sci-Fi', 8.6, 1500000, 'Christopher Nolan', 'Matthew McConaughey', 165000000, 169),
('Fight Club', 1999, 'Drama', 8.8, 1800000, 'David Fincher', 'Brad Pitt, Edward Norton', 63000000, 139),
('The Matrix', 1999, 'Sci-Fi', 8.7, 1700000, 'Lana Wachowski', 'Keanu Reeves', 63000000, 136),
('Forrest Gump', 1994, 'Drama', 8.8, 2000000, 'Robert Zemeckis', 'Tom Hanks', 55000000, 142),
('The Godfather', 1972, 'Crime', 9.2, 1600000, 'Francis Ford Coppola', 'Marlon Brando, Al Pacino', 6000000, 175),
('The Social Network', 2010, 'Drama', 7.7, 600000, 'David Fincher', 'Jesse Eisenberg', 40000000, 120);

INSERT INTO Actors (name) VALUES
('Tim Robbins'),('Morgan Freeman'),('Christian Bale'),('Heath Ledger'),('Leonardo DiCaprio'),
('John Travolta'),('Samuel L. Jackson'),('Matthew McConaughey'),('Brad Pitt'),('Edward Norton'),
('Keanu Reeves'),('Tom Hanks'),('Marlon Brando'),('Al Pacino'),('Jesse Eisenberg');

INSERT INTO MovieActors (movie_id, actor_id) VALUES
(1,1),(1,2),(2,3),(2,4),(3,5),(4,6),(4,7),(5,8),(6,9),(6,10),(7,11),(8,12),(9,13),(9,14),(10,15);
