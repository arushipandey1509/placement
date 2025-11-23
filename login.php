<?php
// login.php
header('Content-Type: application/json; charset=utf-8');
session_start();
require 'config.php';

$method = $_SERVER['REQUEST_METHOD'];
if ($method !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Only POST allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
if (!$input) $input = $_POST;

$role = isset($input['role']) ? $conn->real_escape_string($input['role']) : '';
$email = isset($input['email']) ? $conn->real_escape_string($input['email']) : '';
$password = isset($input['password']) ? $input['password'] : '';

if (!$role || !$email || !$password) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing fields']);
    exit;
}

// Users table stores both students and coordinators; role column differentiates
$sql = 'SELECT id, name, password_hash, role FROM users WHERE (email = ? OR roll = ?) AND role = ? LIMIT 1';
$stmt = $conn->prepare($sql);
$stmt->bind_param('sss', $email, $email, $role);
$stmt->execute();
$res = $stmt->get_result();
if ($res->num_rows === 0) {
    http_response_code(401);
    echo json_encode(['error' => 'Invalid credentials']);
    exit;
}
$user = $res->fetch_assoc();
if (!password_verify($password, $user['password_hash'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Invalid credentials']);
    exit;
}

// success: set session
$_SESSION['user_id'] = $user['id'];
$_SESSION['role'] = $user['role'];
$_SESSION['name'] = $user['name'];

echo json_encode(['success' => true, 'role' => $user['role'], 'name' => $user['name']]);
?>