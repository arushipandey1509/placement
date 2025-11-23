<?php
// get_companies.php - returns upcoming companies (for students) and all companies (for coordinator)
header('Content-Type: application/json; charset=utf-8');
session_start();
require 'config.php';

$role = isset($_SESSION['role']) ? $_SESSION['role'] : null;

// simple query: upcoming companies ordered by date
$sql = 'SELECT id, name, visit_date, criteria, created_at FROM companies ORDER BY visit_date ASC';
$res = $conn->query($sql);
$companies = [];
while ($row = $res->fetch_assoc()) {
    $companies[] = $row;
}
echo json_encode(['companies' => $companies, 'role' => $role]);
?>