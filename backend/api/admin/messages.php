<?php
declare(strict_types=1);

require_once __DIR__ . '/../../config/bootstrap.php';

require_admin();

$pdo = db();

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'GET') {
    $items = $pdo->query('SELECT * FROM contact_messages ORDER BY created_at DESC, id DESC')->fetchAll();
    json_response(['success' => true, 'data' => $items]);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    json_response(['success' => false, 'message' => 'Methode non autorisee.'], 405);
}

$input = json_input();
$action = $input['action'] ?? '';
$id = (int) ($input['id'] ?? 0);

if ($action === 'delete') {
    $pdo->prepare('DELETE FROM contact_messages WHERE id = ?')->execute([$id]);
    json_response(['success' => true]);
}

if ($action === 'mark') {
    $pdo->prepare('UPDATE contact_messages SET is_read = :is_read WHERE id = :id')->execute([
        'is_read' => bool_int($input['is_read'] ?? 1),
        'id' => $id,
    ]);
    json_response(['success' => true]);
}

json_response(['success' => false, 'message' => 'Action inconnue.'], 400);
