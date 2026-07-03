const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Sai@2006",
    database: "eastpoint",
    port: 3306
});

connection.connect((err) => {
    if (err) throw err;

    console.log("Connected!");

    connection.query("SELECT * FROM sampl1", (err, result) => {
        if (err) throw err;

        console.log(result);
    });
});