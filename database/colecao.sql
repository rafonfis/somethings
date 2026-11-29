CREATE DATABASE IF NOT EXISTS colecao CHARACTER SET utf8mb4;
CREATE USER IF NOT EXISTS 'django_user'@'localhost' IDENTIFIED BY '1234';
ALTER USER 'django_user'@'localhost' IDENTIFIED BY '1234';
GRANT ALL PRIVILEGES ON colecao.* TO 'django_user'@'localhost';
FLUSH PRIVILEGES;

SELECT * FROM albuns_album;