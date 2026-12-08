
<?php

// CORS CONFIGURATION
header("Access-Control-Allow-Origin: http://localhost:3000");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// HANDLE PREFLIGHT REQUEST
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

// LOAD FILES
require_once __DIR__ . "/../config/database.php";
require_once __DIR__ . "/../utils/Response.php";
require_once __DIR__ . "/../repositories/BlogRepository.php";
require_once __DIR__ . "/../services/BlogService.php";
require_once __DIR__ . "/../controllers/BlogController.php";

// LOAD ROUTES
require_once __DIR__ . "/../routes/BlogRoutes.php";
