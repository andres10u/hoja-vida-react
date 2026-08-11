<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    exit;
}

require_once "conexion.php";

$data = json_decode(file_get_contents("php://input"), true);

$nombre = $data["nombre"] ?? "";
$correo = $data["correo"] ?? "";
$telefono = $data["telefono"] ?? "";
$requiere_servicio = $data["requiere_servicio"] ?? "";
$necesidad = $data["necesidad"] ?? "";

$sql = "INSERT INTO contactos 
        (nombre, correo, telefono, requiere_servicio, necesidad)
        VALUES (?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
    "sssss",
    $nombre,
    $correo,
    $telefono,
    $requiere_servicio,
    $necesidad
);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "mensaje" => "Datos guardados correctamente"
    ]);
} else {
    echo json_encode([
        "success" => false,
        "mensaje" => "Error al guardar los datos"
    ]);
}

$stmt->close();
$conn->close();

?>