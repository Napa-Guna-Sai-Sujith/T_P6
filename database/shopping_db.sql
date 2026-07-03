CREATE DATABASE IF NOT EXISTS shopping_db;

USE shopping_db;

CREATE TABLE product(
product_id INT AUTO_INCREMENT PRIMARY KEY,
pname VARCHAR(100) NOT NULL,
category VARCHAR(100) NOT NULL,
price INT NOT NULL,
stock INT NOT NULL,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE customer(
customer_id INT AUTO_INCREMENT PRIMARY KEY,
cname VARCHAR(100) NOT NULL,
email VARCHAR(100) UNIQUE,
phone VARCHAR(20),
address VARCHAR(255),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders(
order_id INT AUTO_INCREMENT PRIMARY KEY,
customer_id INT,
product_id INT,
quantity INT,
total_price INT,
order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
FOREIGN KEY(customer_id) REFERENCES customer(customer_id),
FOREIGN KEY(product_id) REFERENCES product(product_id)
);

INSERT INTO product(pname,category,price,stock)
VALUES
('Pizza','Food',250,50),
('Burger','Food',150,30),
('Laptop','Electronics',60000,15),
('Mouse','Electronics',800,100),
('Keyboard','Electronics',1200,20);

INSERT INTO customer(cname,email,phone,address)
VALUES
('Rahul','rahul@gmail.com','9876543210','Bangalore'),
('Amit','amit@gmail.com','9876543211','Mysore'),
('Priya','priya@gmail.com','9876543212','Chennai');

INSERT INTO orders(customer_id,product_id,quantity,total_price)
VALUES
(1,1,2,500),
(2,3,1,60000),
(3,5,2,2400);