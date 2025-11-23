<?php
// add_company.php - coordinator adds company visits
header('Content-Type: application/json; charset=utf-8');
session_start();
require 'config.php';

if (!isset($_SESSION['user_id']) || $_SESSION['role'] !== 'coordinator') {
    http_response_code(403);
    echo json_encode(['error' => 'Unauthorized']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
if (!$input) $input = $_POST;

$name = isset($input['companyName']) ? trim($input['companyName']) : '';
$visitDate = isset($input['visitDate']) ? $input['visitDate'] : '';
$criteria = isset($input['criteria']) ? $input['criteria'] : '';

if (!$name || !$visitDate) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing fields']);
    exit;
}

$sql = 'INSERT INTO companies (name, visit_date, criteria, created_by) VALUES (?, ?, ?, ?)';
$stmt = $conn->prepare($sql);
$stmt->bind_param('sssi', $name, $visitDate, $criteria, $_SESSION['user_id']);
if ($stmt->execute()) {
    echo json_encode(['success' => true, 'company_id' => $stmt->insert_id]);
} else {
    http_response_code(500);
    echo json_encode(['error' => 'Insert failed']);
}
?>