# Verb Feed

A phrasal verb learning app that feels like scrolling a social feed. It has 60 units with 230 phrasal verbs (2 to 4 verbs in each unit) and 12 checkpoints, one after every 5 units.

Each unit: a story thread of 4 posts, then Listening, Poll, Fill the caption, Story gap fill, Speaking, Memory (reviews the unit before), and Writing.

## Content

All the content is original and made for this app: the stories, sentences, meanings, checkpoint questions and drawings. Only the list of phrasal verbs, and how they are grouped into units, follows a study list. Nothing is copied from a book, so the app can be shared.

## Run it

There is no build step and nothing to install. Start any simple web server in this folder and open it in Chrome or Edge:

    python3 -m http.server 8000

Then open http://localhost:8000. Use a server rather than opening `index.html` directly, because the microphone only works on `localhost` or `https`.

## Push to GitHub

    git init
    git add .
    git commit -m "Verb Feed: Units 1 to 5 and Checkpoint 1"
    git branch -M main
    git remote add origin https://github.com/<your-account>/<your-repo>.git
    git push -u origin main

## Files

- `index.html`: the page shell
- `style.css`: the look
- `data.js`: the content, one `unit(...)` for each unit and one `verb(...)` for each verb
- `app.js`: all behaviour. Checkpoints are built from `data.js`: one question for each verb of the 5 units
- `pictures.js`: all the drawings as SVG text, one for each verb (`u<unit>v<verb>`) plus the two theme drawings. They are in one file so that the app stays a few files to upload
- `audio/`: the recorded Listening sentences, one `u<unit>.json` per unit (60 files), keyed by the sentence text. If a story sentence in `data.js` changes, its recording must be made again.

To add a unit, add one more `unit(...)` to `data.js` and its drawings to `pictures.js`. The feed, Memory, the unit tabs and the checkpoints follow `data.js` automatically.

## What is real and what is not yet

- Progress, points and the day streak are saved in the browser (`localStorage`), on that device only. There are no accounts.
- Sound effects (right, wrong, next, section finished) are made in the browser with the Web Audio API, so there are no sound files. The speaker button at the top turns them on and off, and the choice is saved.
- Listening plays recorded sentences from the `audio` folder (one file per unit, made with the open Kokoro voice model, Apache 2.0). If a recording can't be loaded, it falls back to the browser's built-in voice (`speechSynthesis`).
- Speaking and Memory use the browser's speech recognition, which works in Chrome and Edge and sends the audio to the browser vendor's service. In other browsers the step is counted as practised.
- Speaking checks that the verb was heard. "Clarity" is the recognizer's own confidence, not a true pronunciation score. Memory shows how many words of the sentence were heard.
- Writing really checks which unit verbs were used and counts words and sentences. AI marking of grammar is not connected. It needs an AI API key, and a key must never be put in this front-end code, so it needs a small server that receives the paragraph and calls the AI service.
