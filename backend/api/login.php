<?php
include 'koneksi.php';

$data = json_decode(file_get_contents("php://input"));

if(isset($data->email) && isset($data->password)) {
    $email = $conn->real_escape_string($data->email);
    $password = $data->password;

    $sql = "SELECT * FROM users WHERE email='$email'";
    $result = $conn->query($sql);

    if($result->num_rows > 0) {
        $user = $result->fetch_assoc();
        // Verifikasi password
        if(password_verify($password, $user['password'])) {
            echo json_encode([
                "status" => "success", 
                "message" => "Login berhasil",
                "data" => [
                    "id" => $user['id'],
                    "nama_lengkap" => $user['nama_lengkap'],
                    "role" => $user['role'] // 'user' atau 'admin'
                ]
            ]);
        } else {
            echo json_encode(["status" => "error", "message" => "Password salah!"]);
        }
    } else {
        echo json_encode(["status" => "error", "message" => "Email tidak ditemukan!"]);
    }
}
?>