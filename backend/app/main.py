from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sqlite3
import os
from dotenv import load_dotenv
import google.generativeai as genai
import json


load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")

app = FastAPI()

# Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- DATABASE ---------------- #

conn = sqlite3.connect("tasks.db", check_same_thread=False)
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS tasks(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    completed INTEGER DEFAULT 0
)
""")

conn.commit()

# ---------------- MODEL ---------------- #

class Task(BaseModel):
    title: str

class AnalyzeRequest(BaseModel):
    text: str    

# ---------------- ROUTES ---------------- #

@app.get("/")
def home():
    return {"message": "TaskGenie Backend Running 🚀"}

@app.get("/tasks")
def get_tasks():

    cursor.execute("SELECT * FROM tasks")
    rows = cursor.fetchall()

    tasks = []

    for row in rows:
        tasks.append({
            "id": row[0],
            "title": row[1],
            "completed": bool(row[2])
        })

    return tasks


@app.post("/tasks")
def add_task(task: Task):

    cursor.execute(
        "INSERT INTO tasks(title) VALUES(?)",
        (task.title,)
    )

    conn.commit()

    return {"message": "Task Added Successfully"}


@app.put("/tasks/{task_id}")
def complete_task(task_id: int):

    cursor.execute(
        "UPDATE tasks SET completed = 1 WHERE id=?",
        (task_id,)
    )

    conn.commit()

    return {"message": "Task Completed"}


@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):

    cursor.execute(
        "DELETE FROM tasks WHERE id=?",
        (task_id,)
    )

    conn.commit()

    return {"message": "Task Deleted"}


@app.post("/planner")
def planner(task: Task):

    print("=" * 50)
    print("Planner endpoint called")
    print("User Input:", task.title)
    print("API Key Loaded:", os.getenv("GEMINI_API_KEY") is not None)

    prompt = f"""
You are an AI productivity assistant.

The user's schedule/request is:

{task.title}

Create a realistic daily schedule.
Return ONLY the schedule.
"""

    response = model.generate_content(prompt)

    print("Gemini Response:")
    print(response.text)

    return {
        "plan": response.text
    }

@app.post("/analyze")
def analyze(request: AnalyzeRequest):

    prompt = f"""
You are an AI productivity assistant.

Extract actionable tasks from the user's text.

Return ONLY JSON in this format:

{{
  "tasks":[
    {{
      "title":"Task title",
      "priority":"High",
      "category":"Study"
    }}
  ]
}}

Rules:
- No markdown
- No explanation
- Only JSON

User Input:
{request.text}
"""

    response = model.generate_content(prompt)

    result = response.text.strip()

    # Remove markdown if Gemini adds it
    result = result.replace("```json", "")
    result = result.replace("```", "")
    result = result.strip()

    try:
        return json.loads(result)

    except Exception:
        return {
            "tasks": [],
            "raw": result
        }
    
@app.get("/planner/auto")
def auto_planner():

    cursor.execute(
        "SELECT title FROM tasks WHERE completed = 0"
    )

    rows = cursor.fetchall()

    if len(rows) == 0:
        return {
            "plan": "🎉 Awesome! You have completed all your tasks."
        }

    task_list = "\n".join(
        [f"- {row[0]}" for row in rows]
    )

    prompt = f"""
You are an expert productivity coach.

Here are today's pending tasks:

{task_list}

Create an optimized daily schedule.

Rules:

- Start the day at 9:00 AM.
- Give realistic time slots.
- Include short breaks.
- Keep it concise.
- Return only the schedule.
"""

    response = model.generate_content(prompt)

    return {
        "plan": response.text
    }    

@app.get("/insights")
def productivity_insights():

    # Completed Tasks
    cursor.execute(
        "SELECT title FROM tasks WHERE completed = 1"
    )

    completed = [row[0] for row in cursor.fetchall()]

    # Pending Tasks
    cursor.execute(
        "SELECT title FROM tasks WHERE completed = 0"
    )

    pending = [row[0] for row in cursor.fetchall()]

    prompt = f"""
You are an AI productivity coach.

Completed Tasks:

{completed}

Pending Tasks:

{pending}

Give a concise productivity report.

Include:

1. Productivity score (out of 100)
2. Motivation
3. Which task should be completed next
4. One productivity tip

Keep it under 150 words.
"""

    response = model.generate_content(prompt)

    return {
        "insights": response.text
    }