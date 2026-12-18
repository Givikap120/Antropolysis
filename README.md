# Antropolysis

Antropolysis is a web app, where you can enter whichever body measurements you have, such as height, shoulder width or waist circumference. The app shows a score from 0 (female) to 1 (male) and a breakdown of how much each measurement contributed.

The goal is to see how well a model can work with incomplete data and which measurements help the most when you already know a few others.

**For now, the Python backend generates the score and contributions at random.** You can try out the interface while the model is in development.

## Running locally

You'll need Python with pip and Node.js with npm. Open two terminals in the project root.

Start the FastAPI backend in the first terminal.

```sh
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

Start the React frontend in the second.

```sh
cd frontend
npm install
npm run dev
```

Open [localhost:5173](http://localhost:5173) in your browser. Keep both terminals running. You can skip the install commands on subsequent runs unless the dependencies change.
