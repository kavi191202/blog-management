
<?php

class BlogRepository
{
    private PDO $db;

    public function __construct(PDO $db)
    {
        $this->db = $db;
    }

    // GET ALL BLOGS
    public function getAll(): array
    {
        $sql = "select h.blog_id,h.blog_title,h.blog_description,h.created_at,
                EXISTS (SELECT 1 FROM bm_blogs_images i  WHERE i.blog_id = h.blog_id ) AS has_image
                from bm_blogs_header h order by h.blog_id desc;";
    
        return $this->db->query($sql)->fetchAll();
    }

    // GET BLOG BY ID
    public function getById(int $id): array|false
    {
        $sql = "select h.blog_id,h.blog_title,h.blog_description,h.created_at,
                EXISTS (SELECT 1 FROM bm_blogs_images i  WHERE i.blog_id = h.blog_id ) AS has_image
                from bm_blogs_header h
                WHERE h.blog_id = ?";

        $stmt = $this->db->prepare($sql);
        $stmt->execute([$id]);

        return $stmt->fetch();
    }

    // CREATE BLOG
    public function create(array $data): int
    {
        $sql = "INSERT INTO bm_blogs_header
                (blog_title, blog_description)
                VALUES (?, ?)";

        $stmt = $this->db->prepare($sql);

        $stmt->execute([
            $data["blog_title"],
            $data["blog_description"]
        ]);

        return (int) $this->db->lastInsertId();
    }

    // UPDATE BLOG
    public function update(int $id, array $data): bool
    {
        $sql = "UPDATE bm_blogs_header
                SET blog_title = ?, blog_description = ?
                WHERE blog_id = ?";

        $stmt = $this->db->prepare($sql);

        $stmt->execute([
            $data["blog_title"],
            $data["blog_description"],
            $id
        ]);

        return $stmt->rowCount() > 0 || $this->exists($id);
    }

    // CHECK BLOG EXISTS
    public function exists(int $id): bool
    {
        $stmt = $this->db->prepare(
            "SELECT blog_id FROM bm_blogs_header WHERE blog_id = ?"
        );

        $stmt->execute([$id]);

        return (bool) $stmt->fetch();
    }

    // DELETE BLOG
    public function delete(int $id): bool
    {
        $stmt = $this->db->prepare(
            "DELETE FROM bm_blogs_header WHERE blog_id = ?"
        );

        $stmt->execute([$id]);

        return $stmt->rowCount() > 0;
    }

    // UPLOAD OR REPLACE IMAGE
    public function saveImage(int $blogId,string $imageData, string $mimeType,int $fileSize): void {
        $sql = "INSERT INTO bm_blogs_images
                (blog_id, image_data, mime_type, file_size)
                VALUES (?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE
                    image_data = VALUES(image_data),
                    mime_type = VALUES(mime_type),
                    file_size = VALUES(file_size)";

        $stmt = $this->db->prepare($sql);

        $stmt->bindValue(1, $blogId, PDO::PARAM_INT);
        $stmt->bindValue(2, $imageData, PDO::PARAM_LOB);
        $stmt->bindValue(3, $mimeType, PDO::PARAM_STR);
        $stmt->bindValue(4, $fileSize, PDO::PARAM_INT);

        $stmt->execute();
    }

    // GET IMAGE
  public function getImage(int $blogId): ?array
{
    $stmt = $this->db->prepare(
        "SELECT image_data, mime_type
         FROM bm_blogs_images
         WHERE blog_id = ?"
    );

    $stmt->execute([$blogId]);

    $image = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$image) {
        return null;
    }

    // Handle BLOB data if PDO returns it as a stream
    if (is_resource($image['image_data'])) {
        $image['image_data'] = stream_get_contents(
            $image['image_data']
        );
    }

    return $image;
}

    // DELETE IMAGE
    public function deleteImage(int $blogId): bool
    {
        $stmt = $this->db->prepare(
            "DELETE FROM bm_blogs_images WHERE blog_id = ?"
        );

        $stmt->execute([$blogId]);

        return $stmt->rowCount() > 0;
    }
}
