# Free APIs
---

##  1. **General Public APIs (No Auth Needed)**

These are simple and ideal for beginners — just copy the URL and use `fetch()`.

| Purpose           | API Name             | Example URL                                         | Notes                                         |
| ----------------- | -------------------- | --------------------------------------------------- | --------------------------------------------- |
| 😆 Random Jokes   | **Chuck Norris API** | `https://api.chucknorris.io/jokes/random`           | Fun and easy — returns a random joke.         |
| 📜 Quotes         | **Quotable API**     | `https://api.quotable.io/random`                    | Get random inspirational quotes.              |
| 🐱 Cat Facts      | **Cat Fact API**     | `https://catfact.ninja/fact`                        | Returns random cat facts.                     |
| 🐶 Dog Images     | **Dog CEO API**      | `https://dog.ceo/api/breeds/image/random`           | Get random dog pictures.                      |
| 📰 Fake Posts     | **JSONPlaceholder**  | `https://jsonplaceholder.typicode.com/posts`        | Fake posts, users, comments for CRUD testing. |
| 🌍 Random Users   | **Random User API**  | `https://randomuser.me/api/`                        | Get fake user data (name, photo, email).      |
| 📷 Random Photos  | **Picsum Photos**    | `https://picsum.photos/200/300`                     | Returns a random placeholder image.           |
| 🪙 Cryptocurrency | **CoinDesk API**     | `https://api.coindesk.com/v1/bpi/currentprice.json` | Get Bitcoin price in real time.               |

---

## ☁️ 2. **Free APIs That Need Signup (for Real Data)**

These require you to create a **free account** to get an **API key**.

| Category           | API                                                                   | Docs / Signup                           | Description |
| ------------------ | --------------------------------------------------------------------- | --------------------------------------- | ----------- |
| 🌤️ Weather        | [OpenWeatherMap](https://openweathermap.org/api)                      | Free key for weather data.              |             |
| 📍 Geolocation     | [ipify](https://www.ipify.org/)                                       | Get your public IP address.             |             |
| 🎬 Movies & Series | [OMDb API](https://www.omdbapi.com/)                                  | Movie data from IMDb.                   |             |
| 🔍 Wikipedia       | [Wikipedia API](https://www.mediawiki.org/wiki/API:Main_page)         | Search and fetch Wikipedia articles.    |             |
| 🧬 Space           | [NASA Open APIs](https://api.nasa.gov/)                               | Astronomy images, Mars rover data, etc. |             |
| 💸 Currency        | [ExchangeRate.host](https://exchangerate.host/#/)                     | Free currency conversion API.           |             |
| 🐦 Social          | [Twitter API v2](https://developer.x.com/en/docs)                     | (Needs account approval) Tweet data.    |             |
| 📚 Books           | [Google Books API](https://developers.google.com/books/docs/v1/using) | Book info by title or author.           |             |

---

## 🧠 3. **Practice APIs with Fake Data (Safe for CRUD)**

Use these for testing **POST**, **PUT**, **DELETE** operations.

| API                 | URL                                     | Use Case                              |
| ------------------- | --------------------------------------- | ------------------------------------- |
| **JSONPlaceholder** | `https://jsonplaceholder.typicode.com/` | Simulate posts, users, comments.      |
| **ReqRes**          | `https://reqres.in/`                    | Practice POST/PUT/DELETE easily.      |
| **DummyJSON**       | `https://dummyjson.com/products`        | Realistic fake product and user data. |

Example:

```js
fetch('https://dummyjson.com/products/1')
  .then(res => res.json())
  .then(console.log);
```

---

## 🧩 4. **Fun & Unique APIs**

For creative projects and fun experiments:

| Category                 | API                                                                                     | URL |
| ------------------------ | --------------------------------------------------------------------------------------- | --- |
| 🦸‍♂️ Superheroes        | [SuperHero API](https://superheroapi.com/)                                              |     |
| 🦄 Random APIs Directory | [Public APIs](https://publicapis.io) or [https://public-apis.io](https://publicapis.io) |     |
| 🎶 Music                 | [Deezer API](https://developers.deezer.com/api)                                         |     |
| 🧙 Harry Potter          | [HP API](https://hp-api.onrender.com/)                                                  |     |
| 🧁 Food Recipes          | [TheMealDB](https://www.themealdb.com/api.php)                                          |     |
| 🍸 Drinks                | [TheCocktailDB](https://www.thecocktaildb.com/api.php)                                  |     |

---

## ⚙️ 5. **Where to Discover More APIs**

* 🔎 [https://public-apis.io](https://public-apis.io)
* 📚 [https://github.com/public-apis/public-apis](https://github.com/public-apis/public-apis)
* 💡 [https://apilist.fun](https://apilist.fun)

These sites let you search APIs by topic — movies, sports, news, games, etc.

---

## 🚀 Recommended Next Step

Let’s do it hands-on:

👉 Start with:
`https://api.chucknorris.io/jokes/random`

I can walk you through:

* How to fetch it in JS
* Display it in HTML
* Add a “New Joke” button
* Handle errors (like no internet)

# Note :
This is cors free api testing
https://jsonplaceholder.typicode.com/todos/1
