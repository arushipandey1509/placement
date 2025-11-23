<?php
// seed_admin.php - run once to create a sample coordinator and student
// WARNING: remove or protect this in production.
require 'config.php';

$created = [];

$coordinator_email = 'coord@nitw.ac.in';
$student_email = 'student1@nitw.ac.in';

// check existing
function exists($conn, $email) {
    $stmt = $conn->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
    $stmt->bind_param('s', $email);
    $stmt->execute();
    return $stmt->get_result()->num_rows > 0;
}

if (!exists($conn, $coordinator_email)) {
    $pw = password_hash('coord123', PASSWORD_BCRYPT);
    $stmt = $conn->prepare('INSERT INTO users (name, email, roll, password_hash, role) VALUES (?, ?, ?, ?, ?)');
    $name='Coordinator One'; $roll = ''; $role='coordinator';
    $stmt->bind_param('sssss', $name, $coordinator_email, $roll, $pw, $role);
    $stmt->execute();
    $created[] = 'coordinator';
}

if (!exists($conn, $student_email)) {
    $pw = password_hash('student123', PASSWORD_BCRYPT);
    $stmt = $conn->prepare('INSERT INTO users (name, email, roll, password_hash, role) VALUES (?, ?, ?, ?, ?)');
    $name='Student One'; $roll = '20BCE001'; $role='student';
    $stmt->bind_param('sssss', $name, $student_email, $roll, $pw, $role);
    $stmt->execute();
    $created[] = 'student';
}

echo json_encode(['created' => $created]);
?>