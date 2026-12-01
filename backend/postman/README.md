# DevTinder Backend - Local Postman Collection

## Import and run

1. Start the backend with `npm run dev` from `backend/` and ensure MongoDB is available through the backend's `MONGO_URL` configuration.
2. In Postman, import `DevTinder Backend - Local.postman_collection.json` and `DevTinder Backend - Local.postman_environment.json`.
3. Select the **DevTinder Backend - Local** environment.
4. Send **Health Check**, then **Sign Up**, then **Login**. The Sign Up request generates a fresh `@gmail.com` address and stores it in the collection's `testEmail` variable. Login uses that address and the `testPassword` collection variable.
5. After Login, send protected requests such as **Get My Profile** and **Update My Profile**. Postman should automatically retain and send the `token` cookie.
6. To test connection routes, set the collection variable `connectionUserId` to another existing user's MongoDB ObjectId. A pending request is required before testing **Accept Connection Request** or **Reject Connection Request**.

The default server URL is `http://localhost:3000`. Set the environment's `baseUrl` value if the backend listens on a different port or host.

## Local cookie note

The login controller currently sets the authentication cookie with `secure: true`. Secure cookies are intended for HTTPS, so depending on the Postman client and cookie jar, the cookie may not be sent to a plain HTTP local server. If protected requests respond with `No token provided`, inspect Postman's cookie jar and use a local HTTPS setup or adjust the backend's development cookie configuration. The collection intentionally does not send an Authorization header because the middleware authenticates from cookies.

## Request coverage and current backend behavior

- The current User model accepts Gmail addresses; the Sign Up example uses one.
- **Update My Profile** sends `gender`, one of the fields currently allowed by the update validator.
- **List Users** and **Get User by First Name** require authentication.
- Connection requests can be sent or ignored; pending requests can be accepted or rejected. The **Get Pending Connection Requests** and **Get Friends** requests return the signed-in user's connection lists.
- **Delete My Profile** permanently removes the logged-in account. Use only for disposable test users.
- **Change Password** expects the current password and a different new password, despite the route name `/forgotPassword`.
