CREATE DATABASE blogmanagement_db;

USE blogmanagement_db;


CREATE TABLE bm_blogs_header (
    blog_id bigint AUTO_INCREMENT PRIMARY KEY,
    blog_title VARCHAR(100) NOT NULL,
    blog_description VARCHAR(150) NOT NULL UNIQUE,
    blog_image_id VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);



CREATE TABLE bm_blogs_images (
    blog_image_id bigint AUTO_INCREMENT PRIMARY KEY,
    blog_id bigint NOT NULL UNIQUE,
    image_data LONGBLOB NOT NULL,
    mime_type VARCHAR(100) NOT NULL,
    file_size INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_bm_blogs_images
    FOREIGN KEY (blog_id)
    REFERENCES bm_blogs_header(blog_id)
    ON DELETE CASCADE
);

