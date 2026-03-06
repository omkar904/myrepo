<?php
session_start();
require_once 'db.php';

$user = null;
if (isset($_SESSION['username'])) {
    $user = [
        'id'       => $_SESSION['user_id'] ?? null,
        'username' => $_SESSION['username'],
        'role'     => $_SESSION['role'],
        'name'     => $_SESSION['name'] ?? '',
    ];
}

echo json_encode(['success' => true, 'user' => $user]);
