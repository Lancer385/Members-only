# Members-only

An authrization site where you get the ability yo post messages after you sign up, with the ability to see the date and author of the post if you enter the secret club code.

## Tech Stack

- **Node.js**
- **Express**
- **EJS**
- **PostgreSQL**

## How to Run Locally

### Dependencies
- dotenv
- EJS
- Express
- express-session
- express-validator
- pg
- date-fns
- passport.js
- passport-local
- bcryptjs
- connect-pg-simple

### Installation

1. Clone the repository

   ```bash
   git clone git@github.com:Lancer385/Members-only.git
   cd Members-only
   ```

2. Install dependencies

   ```bash
   npm install
   ```
3. Enviroment Variables

    You need to provide these enviroment variables before running:
    - CONNECTION_STRING: your database connection
    - SESSION_SECRET: the Secret provided for the session before it's establish
    - SESSION_TABLE: the table name that will be created once the session has been established
    - SECRET_CODE: this is the password that will provide the user a club membership.

4. Set up the database

   You need to create a local database first or host one through a provider (e.g Neon). Then run the Populate Script:

   ```bash
   Usage: node ./db/populatedb.js [OPTION]
   -c, --create
   Create your tables(only once or after dropping the table)

   -d, --drop
   drop all of the tables and start over(run --create after that to start over)
   
   -s, --seed
   Seed your tables with random data provided.(edit seed variable if you want to populated more or less data)
   ```

5. Start the server
   ```bash
   node app.js
   ```
