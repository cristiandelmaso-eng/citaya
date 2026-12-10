CREATE TABLE appointments (
    id           BIGINT       NOT NULL AUTO_INCREMENT PRIMARY KEY,
    client_name  VARCHAR(100) NOT NULL,
    client_email VARCHAR(150) NOT NULL,
    scheduled_at DATETIME(6)  NOT NULL,
    reason       VARCHAR(255),
    status       VARCHAR(20)  NOT NULL,
    created_at   DATETIME(6)  NOT NULL
);
