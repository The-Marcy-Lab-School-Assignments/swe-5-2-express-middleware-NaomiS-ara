# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will each be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content per question.

---

## Question 1: Express vs `node:http`

Express is described as a framework that "wraps" `node:http`. What does that mean? Compare how you would handle a `GET /api/users` request in `node:http` versus in Express. What does Express do for you automatically that you had to write manually with `node:http`?

**Your answer here**:Express is a framework that wraps node:http, meaning it is built on top of Node’s native HTTP module and provides simpler tools for handling requests and responses. When using node:http, you must manually create the server, check the request method and URL, parse the route, and send the response yourself. For example, handling GET /api/users would require an if statement checking req.method and req.url, and then writing the response with res.write() and res.end(). In Express, you can simply write app.get('/api/users', ...) and the framework automatically handles routing, request parsing, and response helpers. Express reduces boilerplate code and makes server logic easier to read and organize.

---

## Question 2: Endpoints, Controllers, and Middleware

What are **controllers** and **middleware** in Express? What are each responsible for and how do they work together to handle incoming requests?

**Your answer here**:In Express, controllers and middleware are functions that help process incoming HTTP requests. Middleware runs during the request–response cycle and is responsible for tasks like logging requests, parsing JSON, authentication, or validating data before the request reaches its final handler. Controllers are responsible for the main logic of an endpoint, such as retrieving data, processing it, and sending the final response back to the client. Middleware runs first and can modify the request or stop it if necessary, then the controller executes to produce the final result. Together they create a structured pipeline that processes requests step-by-step.

---

## Question 3: Query Strings and Route Parameters

How are **query strings** and **route parameters** similar? How are they different? In your answer, provide an example of when you would use each.

**Your answer here**:Query strings and route parameters are both ways of passing data through a URL to an API endpoint. They are similar because both allow the client to send information to the server as part of the request. Route parameters are part of the path itself, such as /api/users/5, where 5 identifies a specific user resource. Query strings appear after a ? in the URL, such as /api/users?role=admin, and are often used for filtering, sorting, or searching data. For example, route parameters would be used to get a specific user by ID, while query strings could be used to filter users by role or status.

---

## Question 4: Same-Origin Requests

For API fetch calls from a client-side application, explain the difference between fetching from endpoints with relative paths like `/api/quotes` and fetching from endpoints with a full URL like `https://dog.ceo/api/breeds/image/random`. Why do we not send a fetch using a url like `http://localhost:8080/api/quotes`?

**Your answer here**: Fetching from an endpoint with a relative path like api/quote means that the request is sent to the same origin as the website that loaded the page. The browser automatically uses the same protocal, domain and port that served the client application.
