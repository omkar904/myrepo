<?php
session_start();
require_once 'db.php';

if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Not logged in']);
    exit;
}

$pdo = getConnection();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Place a new order
    $input = json_decode(file_get_contents('php://input'), true);
    $items = $input['items'] ?? [];
    $total = $input['total'] ?? 0;
    $address = $input['address'] ?? '';
    $userId = $_SESSION['user_id'];

    if (empty($items)) {
        echo json_encode(['success' => false, 'message' => 'No items in cart']);
        exit;
    }

    try {
        $pdo->beginTransaction();

        $orderStmt = $pdo->prepare(
            "INSERT INTO orders (user_id, total_amount, shipping_address, status) VALUES (?, ?, ?, 'pending')"
        );
        $orderStmt->execute([$userId, $total, $address]);
        $orderId = $pdo->lastInsertId();

        $itemStmt = $pdo->prepare(
            "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)"
        );
        foreach ($items as $item) {
            $itemStmt->execute([$orderId, $item['productId'], $item['quantity'], $item['price']]);
        }

        $pdo->commit();
        echo json_encode(['success' => true, 'orderId' => $orderId]);
    } catch (Exception $e) {
        $pdo->rollBack();
        echo json_encode(['success' => false, 'message' => $e->getMessage()]);
    }
} else {
    // GET: fetch orders for current user
    $userId = $_SESSION['user_id'];
    $role   = $_SESSION['role'];

    if ($role === 'admin') {
        $stmt = $pdo->query("SELECT o.*, u.name as customer_name FROM orders o JOIN users u ON o.user_id = u.id ORDER BY o.created_at DESC");
    } else {
        $stmt = $pdo->prepare("SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC");
        $stmt->execute([$userId]);
    }

    $orders = $stmt->fetchAll();
    echo json_encode(['success' => true, 'orders' => $orders]);
}
