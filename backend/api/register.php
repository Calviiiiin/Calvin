<?php
include 'koneksi.php';

// Membaca input JSON dari React
$data = json_decode(file_get_contents("php://input"));

if(isset($data->nama_lengkap) && isset($data->email) && isset($data->password)) {
    $nama = $conn->real_escape_string($data->nama_lengkap);
    $email = $conn->real_escape_string($data->email);
    $password = password_hash($data->password, PASSWORD_BCRYPT); // Enkripsi password
    
    // Set default role sebagai 'user'
    $role = 'user'; 

    // Cek apakah email sudah terdaftar
    $cek_email = $conn->query("SELECT * FROM users WHERE email='$email'");
    if($cek_email->num_rows > 0) {
        echo json_encode(["status" => "error", "message" => "Email sudah terdaftar!"]);
        exit();
    }

    $sql = "INSERT INTO users (nama_lengkap, email, password, role) VALUES ('$nama', '$email', '$password', '$role')";
    
    if($conn->query($sql) === TRUE) {
        echo json_encode(["status" => "success", "message" => "Pendaftaran berhasil!"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Terjadi kesalahan sistem."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Data tidak lengkap."]);
}
?>