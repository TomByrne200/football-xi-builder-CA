# Football XI Builder

A cloud-based SaaS app for amatuer football coaches to manage a squad and build a starting XI.

Built for the NCI CAD Project

# Tech Stack

Backend - Pyhton, FastApi, SQLAlchemy, PostgreSQL, SQLite for local storage

Frontend - React (Vite), Bootstrap, Axios

Hosting - Render (API + database), Vercel (Frontend)

CI/CD - GitHub Actions

## Features

Full CRUD functionalities concerning player name, number, and position.

Validation on front and backend:

name: 2-50 characters, cannot be blank

jersey number: 1-99, unique number for each player

position must be GK, DEF, MID, FWD

Squad view showing starters and subs

*starting XI selection, formations and formations validation*

## Project structure

backend/

    database.py

    main.py API routes

    models.py db tables

    schemas.py req/res validation

frontend/

    src/App.jsx

    src/components/

# Local Run

## Backend

cd backend

python -m venv venv

source venv/bin/activate

pip install -r requirements-dev.txt

uvicorn main:app --reload

API runs on http://127.0.0.1:8000 with the docs on http://127.0.0.1:8000/docs

## Frontend

cd frontend

npm install

npm run dev

app runs at http://localhost:5173 

## Testing

cd backend

pytest

