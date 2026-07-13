<?php

require_once 'connection.php';
require_once 'transformer.php';
require_once 'data.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $requestType = $data['requestType'];

    switch ($requestType) {
        case "get catalog data":
            $getData = new PPStart\Catalog\Data();
            $getData->getCatalogData();
            break;
    }
}
