<?php
include 'koneksi.php';

$data = json_decode(file_get_contents("php://input"));

if(isset($data->nama_produk) && isset($data->kategori) && isset($data->harga)) {
    $nama = $conn->real_escape_string($data->nama_produk);
    $kategori = $conn->real_escape_string($data->kategori);
    $harga = (int)$data->harga;
    $gambar = $conn->real_escape_string($data->gambar); // URL gambar sederhana

    $sql = "INSERT INTO products (nama_produk, kategori, harga, gambar) VALUES ('$nama', '$kategori', $harga, '$gambar')";
    
    if($conn->query($sql) === TRUE) {
        echo json_encode(["status" => "success", "message" => "Produk berhasil ditambahkan!"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Gagal menambah produk."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Data produk tidak lengkap."]);
}
?>