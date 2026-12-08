
<?php

class BlogController
{
    private BlogService $service;

    public function __construct(BlogService $service)
    {
        $this->service = $service;
    }

    // MAIN ROUTER
    public function handle(): void
    {
        $method = $_SERVER["REQUEST_METHOD"];
        $path = parse_url($_SERVER["REQUEST_URI"], PHP_URL_PATH);
        $path = rtrim($path, "/");

        try {

            // GET ALL BLOGS
            if ($path === "/api/blogs" && $method === "GET") {
                $blogs = $this->service->getAll();

                Response::json(
                    true,
                    "Blogs retrieved successfully",
                    $blogs
                );
            }

            // CREATE BLOG
            if ($path === "/api/blogs" && $method === "POST") {
                $data = $this->getJsonInput();

                $id = $this->service->create($data);

                Response::json(
                    true,
                    "Blog created successfully",
                    ["id" => $id],
                    201
                );
            }

            // BLOG IMAGE ROUTES
            if (preg_match('#^/api/blogs/([0-9]+)/image$#',  $path,$matches )) {
                $id = (int) $matches[1];
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);
                // UPLOAD OR REPLACE IMAGE
                if ($method === "POST") {
                    if (!isset($_FILES["image"])) {
                        Response::json(
                            false,
                            "Please select an image",
                            null,
                            400
                        );
                    }

                    $this->service->saveImage(
                        $id,
                        $_FILES["image"]
                    );

                    Response::json(
                        true,
                        "Image uploaded successfully"
                    );
                }

                // GET IMAGE
              if ($method === "GET") {

    $image = $this->service->getImage($id);

    if (!$image) {
        Response::json(
            false,
            "Image not found",
            null,
            404
        );
        exit;
    }

    // Clear any buffered output
    if (ob_get_length()) {
        ob_clean();
    }

    // Remove previously configured JSON content type
    header_remove("Content-Type");

    // Send actual image response
    header("Content-Type: " . $image["mime_type"]);
    header("Content-Length: " . strlen($image["image_data"]));
    header("X-Content-Type-Options: nosniff");
    header("Cache-Control: no-store");

    echo $image["image_data"];
    exit;
}

                // DELETE IMAGE
                if ($method === "DELETE") {
                    if (!$this->service->deleteImage($id)) {
                        Response::json(
                            false,
                            "Image not found",
                            null,
                            404
                        );
                    }

                    Response::json(
                        true,
                        "Image deleted successfully"
                    );
                }
            }

            // GET, UPDATE OR DELETE ONE BLOG
            if (preg_match(
                '#^/api/blogs/([0-9]+)$#',
                $path,
                $matches
            )) {
                $id = (int) $matches[1];

                // GET ONE BLOG
                if ($method === "GET") {
                    $blog = $this->service->getById($id);

                    if (!$blog) {
                        Response::json(
                            false,
                            "Blog not found",
                            null,
                            404
                        );
                    }

                    Response::json(
                        true,
                        "Blog retrieved successfully",
                        $blog
                    );
                }

                // UPDATE BLOG
                if ($method === "PUT") {
                    $data = $this->getJsonInput();

                    if (!$this->service->update($id, $data)) {
                        Response::json(
                            false,
                            "Blog not found",
                            null,
                            404
                        );
                    }

                    Response::json(
                        true,
                        "Blog updated successfully"
                    );
                }

                // DELETE BLOG
                if ($method === "DELETE") {
                    if (!$this->service->delete($id)) {
                        Response::json(
                            false,
                            "Blog not found",
                            null,
                            404
                        );
                    }

                    Response::json(
                        true,
                        "Blog deleted successfully"
                    );
                }
            }

            Response::json(
                false,
                "API endpoint not found",
                null,
                404
            );

        } catch (InvalidArgumentException $e) {

            Response::json(
                false,
                $e->getMessage(),
                null,
                400
            );

        } catch (PDOException $e) {

            if ($e->getCode() === "23000") {
                Response::json(
                    false,
                    "This email address is already registered.",
                    null,
                    409
                );
            }

            error_log($e->getMessage());

            Response::json(
                false,
                "A database error occurred.",
                null,
                500
            );

        } catch (Throwable $e) {

            error_log($e->getMessage());

            Response::json(
                false,
                "An internal server error occurred.",
                null,
                500
            );
        }
    }

    // READ JSON REQUEST BODY
    private function getJsonInput(): array
    {
        $input = json_decode(
            file_get_contents("php://input"),
            true
        );

        if (!is_array($input)) {
            Response::json(
                false,
                "Invalid JSON request body",
                null,
                400
            );
        }

        return $input;
    }
}
