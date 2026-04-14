<?php
include 'koneksi.php';

$data = json_decode(file_get_contents("php://input"));

// Memastikan data yang dikirim dari React lengkap
if(isset($data->user_id) && isset($data->total_harga)) {
    $user_id = (int)$data->user_id;
    $total_harga = (int)$data->total_harga;
    
    // Status langsung 'Success' karena kita simulasi pembayaran QRIS berhasil
    $status = 'Success'; 

    $sql = "INSERT INTO orders (user_id, total_harga, status) VALUES ($user_id, $total_harga, '$status')";
    
    if($conn->query($sql) === TRUE) {
        echo json_encode(["status" => "success", "message" => "Pembayaran Berhasil Dicatat!"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Gagal mencatat transaksi."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Data tidak lengkap."]);
}
?>