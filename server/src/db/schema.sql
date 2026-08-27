DROP TABLE IF EXISTS units;
DROP TABLE IF EXISTS facilities;

CREATE TABLE facilities (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(2) NOT NULL
);

CREATE TABLE units (
    id SERIAL PRIMARY KEY,
    facility_id INTEGER NOT NULL
        REFERENCES facilities(id),
    size VARCHAR(20) NOT NULL,
    monthly_price DECIMAL(10, 2) NOT NULL,
    available BOOLEAN NOT NULL DEFAULT TRUE
);
