# MI-349-Single Page App

Lab: Single Page App

## Features
- Get random jokes/memes from 3 different public APIs
    - Random jokes and random meme images from Humor API
    - Random dad jokes from icanhazdadjoke
    - Random Chuck Norris jokes from the Chuck Norris API
- error catching 
- Centered responsive layout

## Sections

**Header**: Page title 
**Random Joke**: Button shows a random joke from Humor API
**Random Dad Joke**: Button that shows a dad joke from icanhazdadjoke
**Random Chuck Norris Joke**: Button that shows a joke from Chuck Norris API
**Random Meme**: Button that shows a random meme from Humor API

## Styling
**Font**: Open Sans (local files in the `Fonts` folder)
**Colors**: #0B294D, #FFFFFF, #4CA3E5, #11335A
**Custom properties**: `--color-dark`, `--color-white`, `--color-accent`, `--color-navy`, `--font-main`

## APIs
- Humor API (jokes and memes): https://humorapi.com
- icanhazdadjoke: https://icanhazdadjoke.com/api
- Chuck Norris API: https://api.chucknorris.io/

## AI Usage

    Claude code helped me with the structure of my CSS file and the responsive vertical layout
    Prompt: I gave it my CSS file with CSS file with all sections written by me except the #jokes section and the first .joke-section blocks of CSS. "Can you check the layout of the CSS and make sure it looks good. Also while you're at it when a long joke is written the headers and the buttons get pushed to the left, how do I keep everything centered even when the body text is long"
    Claude code verified my CSS structure and provided the following code:
    #jokes{
    width: 100%;
    max-width: 40rem;
    text-align: center;
    }
    .jokes-section p {
    overflow-wrap: break-word;
    }