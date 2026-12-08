
<?php

class Response
{
    public static function json(
        bool $status,
        string $message,
        mixed $data = null,
        int $httpCode = 200
    ): void {
        http_response_code($httpCode);

        header("Content-Type: application/json; charset=UTF-8");

        echo json_encode([
            "status" => $status,
            "message" => $message,
            "data" => $data
        ]);

        exit;
    }
}
