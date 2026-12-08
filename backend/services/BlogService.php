
<?php

class BlogService
{
    private BlogRepository $repository;

    public function __construct(BlogRepository $repository)
    {
        $this->repository = $repository;
    }

    // VALIDATE BLOG DATA
    private function validate(array $data): array
    {
        $blog_title = trim($data["blog_title"] ?? "");
        $blog_description = trim($data["blog_description"] ?? "");

        if ($blog_title === "" || $blog_description === "") {
            throw new InvalidArgumentException(
                "Title and description are required."
            );
        }

        if (mb_strlen($blog_title) > 100) {
            throw new InvalidArgumentException(
                "Title must not exceed 100 characters."
            );
        }

        if (mb_strlen($blog_description) > 255) {
            throw new InvalidArgumentException(
                "Description must not exceed 255 characters."
            );
        }

        return [
            "blog_title" => $blog_title,
            "blog_description" => $blog_description
        ];
    }


    public function getAll(): array
    {
        return $this->repository->getAll();
    }

    public function getById(int $id): array|false
    {
        return $this->repository->getById($id);
    }

    public function create(array $data): int
    {
        $validatedData = $this->validate($data);

        return $this->repository->create($validatedData);
    }

    public function update(int $id, array $data): bool
    {
        if (!$this->repository->exists($id)) {
            return false;
        }

        $validatedData = $this->validate($data);

        return $this->repository->update($id, $validatedData);
    }

    public function delete(int $id): bool
    {
        return $this->repository->delete($id);
    }

    public function saveImage(int $studentId,array $file): bool {
        if (!$this->repository->exists($studentId)) {
            return false;
        }

        if (!isset($file["error"]) ||  $file["error"] !== UPLOAD_ERR_OK) {
            throw new InvalidArgumentException(
                "Please select a valid image."
            );
        }

        if ($file["size"] > 5 * 1024 * 1024) {
            throw new InvalidArgumentException(
                "Image size must not exceed 5 MB."
            );
        }

        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $mimeType = $finfo->file($file["tmp_name"]);

        $allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!in_array($mimeType, $allowedTypes, true)) {
            throw new InvalidArgumentException(
                "Only JPG, PNG and WEBP images are allowed."
            );
        }

        $imageData = file_get_contents($file["tmp_name"]);

        if ($imageData === false) {
            throw new RuntimeException("Could not read uploaded image.");
        }

        $this->repository->saveImage(
            $studentId,
            $imageData,
            $mimeType,
            (int) $file["size"]
        );

        return true;
    }

    public function getImage(int $studentId): array|false
    {
        if (!$this->repository->exists($studentId)) {
            return false;
        }

        return $this->repository->getImage($studentId);
    }

    public function deleteImage(int $studentId): bool
    {
        if (!$this->repository->exists($studentId)) {
            return false;
        }

        return $this->repository->deleteImage($studentId);
    }
}
