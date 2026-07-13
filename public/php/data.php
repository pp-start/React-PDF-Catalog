<?php

namespace PPStart\Catalog;

use PPStart\Catalog\Transformer;

class Data
{
    use Connection;

    protected \PDO $dbh;

    public function __construct()
    {
        $this->dbh = $this->connect();
    }

    // Check if there is connection to the DB

    public function checkConnection(): bool
    {
        if (($this->dbh instanceof \PDO)) {
            $tables = ['categories', 'products', 'subcategories'];
            $error = 0;

            foreach ($tables as $table) {
                $stmt = $this->dbh->prepare("SHOW TABLES LIKE :table");
                $stmt->execute([':table' => $table]);

                if ($stmt->rowCount() === 0) {
                    $error++;
                }
            }

            if ($error > 0) {
                $response = array("message" => "Tables not found in Database");
                echo json_encode($response);
                return false;
            } else {
                return true;
            }
        } else {
            $response = array('message' => 'No connection to DB');
            echo json_encode($response);
            return false;
        }
    }

    public function getCatalogData(): void
    {
        if (!$this->checkConnection()) {
            return;
        }

        $products = Transformer::keysToCamelCase($this->getDataFromTable('products'));
        $categories = Transformer::keysToCamelCase($this->getDataFromTable('categories'));
        $subcategories = Transformer::keysToCamelCase($this->getDataFromTable('subcategories'));

        $dbData = [
            'products' => !empty($products) ? $products : null,
            'categories' => !empty($categories) ? $categories : null,
            'subcategories' => !empty($subcategories) ? $subcategories : null
        ];

        $response = ['dbData' => $dbData];
        echo json_encode($response);
    }

    private function getDataFromTable(string $table): array
    {
        $stmt = $this->dbh->prepare("SELECT * FROM $table");
        $stmt->execute();
        $data = $stmt->fetchAll(\PDO::FETCH_ASSOC);
        $stmt->closeCursor();
        return $data;
    }
}
