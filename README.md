# Blog Management System

A web application for managing blog posts, users, and content.

## Features

- Create, edit, and delete blog posts
- User authentication
- Manage blog categories and comments
- Responsive user interface

## Technologies Used

- HTML
- CSS
- JavaScript
- PHP
- MySQL

## Installation

1. Clone the repository:

```bash
git clone [https://github.com/kavi191202/blog-management.git](https://github.com/kavi191202/blog-management.git)
```

2. Move into the project folder:

```bash
cd blog-management
```

3. Install dependencies:

```bash
npm install
```

4. Set up the database:

- Create a MySQL database named `blog_management`
- Import the provided SQL file, if available
- Update database credentials in the configuration file

5. Start the application:

```bash
npm start
```

6. Open the application in your browser:

```text
http://localhost:3000
```

## Configuration

Create a `.env` file in the project root and add your database details:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=blog_management
```

## Project Structure

```text
blog-management/
├── src/
├── public/
├── config/
├── README.md
└── package.json
```

## Usage

1. Register or log in.
2. Create a new blog post.
3. Edit or delete posts from the dashboard.
4. View published blog posts.

## License

This project is for educational purposes.
