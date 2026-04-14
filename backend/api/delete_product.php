<?php
include 'koneksi.php';

$data = json_decode(file_get_contents("php://input"));

if(isset($data->id)) {
    $id = (int)$data->id;

    $sql = "DELETE FROM products WHERE id = $id";
    
    if($conn->query($sql) === TRUE) {
        // Ini mewakili langkah "Tampilkan Pesan Produk di hapus" [cite: 20]
        echo json_encode(["status" => "success", "message" => "Produk berhasil dihapus!"]); 
    } else {
        echo json_encode(["status" => "error", "message" => "Gagal menghapus produk."]);
    }
}
?>