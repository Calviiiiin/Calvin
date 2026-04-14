<?php
include 'koneksi.php';

$kategori = isset($_GET['kategori']) ? $_GET['kategori'] : '';
$sql = "SELECT * FROM products";

if ($kategori != '') {
    $sql .= " WHERE kategori = '" . $conn->real_escape_string($kategori) . "'";
}

$result = $conn->query($sql);
$data = [];

if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $data[] = $row;
    }
}
echo json_encode(["status" => "success", "data" => $data]);
?>