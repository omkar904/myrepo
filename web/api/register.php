<?php
session_start();
require_once 'db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$name     = trim($_POST['name'] ?? '');
$email    = trim($_POST['email'] ?? '');
$username = trim($_POST['username'] ?? '');
$password = trim($_POST['password'] ?? '');

if (!$name || !$email || !$username || !$password) {
    header('Location: ../login.html?error=missing_fields');
    exit;
}

try {
    $pdo = getConnection();

    // Check if username already exists
    $check = $pdo->prepare("SELECT id FROM users WHERE username = ?");
    $check->execute([$username]);
    if ($check->fetch()) {
        header('Location: ../login.html?error=username_taken');
        exit;
    }

    $stmt = $pdo->prepare(
        "INSERT INTO users (name, email, username, password, role) VALUES (?, ?, ?, ?, 'customer')"
    );
    $stmt->execute([$name, $email, $username, $password]);

    if ($stmt->rowCount() > 0) {
        header('Location: ../login.html?success=1');
        exit;
    } else {
        header('Location: ../login.html?error=registration_failed');
        exit;
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Registration error: ' . $e->getMessage()]);
}
