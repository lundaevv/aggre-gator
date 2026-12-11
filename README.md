# Gator

Gator is a command-line RSS reader. Add feeds, subscribe to them, and read
recent posts in your terminal. Gator stores users, subscriptions, and posts
in PostgreSQL.

## Requirements

- Node.js 24 and npm
- A running PostgreSQL server and a database that your PostgreSQL user can
  connect to and create tables in
- Internet access to fetch RSS feeds

## Setup

Clone the repository and install dependencies.

```sh
git clone https://github.com/lundaevv/aggre-gator.git
cd aggre-gator
npm ci
```

Create `~/.gatorconfig.json` with your PostgreSQL connection URL. Replace
`YOUR_USER` and `YOUR_PASSWORD` with your PostgreSQL credentials.

```json
{
  "db_url": "postgres://YOUR_USER:YOUR_PASSWORD@localhost:5432/gator"
}
```

The `gator` database must already exist. Keep this config file outside Git
because it can contain your database password.

From the repository root, apply the included migrations and register a user.

```sh
npm run migrate
npm run start register alice
```

`register` creates the user and sets them as the current user in the config.
Use `npm run start login alice` to select an existing user.

## Read your first feed

Add a feed and automatically subscribe to it.

```sh
npm run start addfeed "Hacker News" https://hnrss.org/frontpage
```

Start the aggregator. It fetches feeds and saves posts while it runs.

```sh
npm run start agg 30s
```

In a second terminal, from the repository root, browse posts from the feeds
you follow.

```sh
npm run start browse
npm run start browse 5
```

`browse` shows the two latest posts by default. Press Ctrl+C in the
aggregator terminal to stop it.

## Other commands

| Command | What it does |
| --- | --- |
| `npm run start feeds` | List feeds and their creators. |
| `npm run start follow <url>` | Subscribe to a feed already in the database. |
| `npm run start following` | List your subscriptions. |
| `npm run start unfollow <url>` | Remove your subscription to a feed. |
| `npm run start users` | List users and mark the current user. |
