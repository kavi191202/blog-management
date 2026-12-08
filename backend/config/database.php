
<?php

class Database
{
    private string $host = "localhost:3306";
    private string $database = "blogmanagement_db";
    private string $username = "root";
    private string $password = "kavi123.";

    public function connect(): PDO
    {
        try {
            $pdo = new PDO(
                "mysql:host={$this->host};dbname={$this->database};charset=utf8mb4",
                $this->username,
                $this->password
            );

            $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

            return $pdo;

        } catch (PDOException $e) {
            throw new RuntimeException("Database connection failed.");
        }
    }
}
