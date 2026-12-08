
<?php

$database = new Database();
$db = $database->connect();

$repository = new BlogRepository($db);

$service = new BlogService($repository);

$controller = new BlogController($service);

$controller->handle();
