-- database/schema.sql

DROP DATABASE IF EXISTS movie_insights;
CREATE DATABASE movie_insights;
USE movie_insights;

CREATE TABLE Movies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    year INT,
    genre VARCHAR(100),
    rating FLOAT,
    votes INT,
    director VARCHAR(255),
    main_cast VARCHAR(512),
    budget FLOAT,
    runtime INT
);

CREATE TABLE Actors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

CREATE TABLE MovieActors (
    movie_id INT,
    actor_id INT,
    PRIMARY KEY (movie_id, actor_id),
    FOREIGN KEY (movie_id) REFERENCES Movies(id) ON DELETE CASCADE,
    FOREIGN KEY (actor_id) REFERENCES Actors(id) ON DELETE CASCADE
);
