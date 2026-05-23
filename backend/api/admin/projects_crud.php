<?php
declare(strict_types=1);

require_once __DIR__ . '/../../config/bootstrap.php';

require_admin();

$pdo = db();

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'GET') {
    $items = $pdo->query('SELECT * FROM projects ORDER BY created_at DESC, id DESC')->fetchAll();
    json_response(['success' => true, 'data' => array_map('normalize_project', $items)]);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    json_response(['success' => false, 'message' => 'Methode non autorisee.'], 405);
}

$isMultipart = str_contains($_SERVER['CONTENT_TYPE'] ?? '', 'multipart/form-data');
$input = $isMultipart ? $_POST : json_input();
$action = $input['action'] ?? 'create';

if ($action === 'delete') {
    $stmt = $pdo->prepare('DELETE FROM projects WHERE id = ?');
    $stmt->execute([(int) ($input['id'] ?? 0)]);
    json_response(['success' => true]);
}

if ($action === 'toggle') {
    $stmt = $pdo->prepare('UPDATE projects SET is_visible = :is_visible WHERE id = :id');
    $stmt->execute([
        'is_visible' => bool_int($input['is_visible'] ?? 1),
        'id' => (int) ($input['id'] ?? 0),
    ]);
    json_response(['success' => true]);
}

$fields = [
    'title_fr',
    'title_en',
    'type_fr',
    'type_en',
    'category',
    'description_fr',
    'description_en',
    'role_fr',
    'role_en',
    'result_fr',
    'result_en',
    'technologies',
    'github_url',
    'demo_url',
    'is_visible',
];

$data = [];
foreach ($fields as $field) {
    $data[$field] = $field === 'is_visible' ? bool_int($input[$field] ?? 1) : clean_string($input[$field] ?? '', 5000);
}

foreach (['title_fr', 'title_en', 'category', 'description_fr'] as $required) {
    if ($data[$required] === '') {
        json_response(['success' => false, 'message' => "Champ obligatoire: {$required}"], 422);
    }
}

$imagePath = null;
if ($isMultipart && !empty($_FILES['image']['name'])) {
    $imagePath = upload_file('image', 'uploads/projects', ['jpg', 'jpeg', 'png', 'webp'], 5 * 1024 * 1024, 'project');
}

if ($action === 'update') {
    $id = (int) ($input['id'] ?? 0);
    $sets = implode(', ', array_map(fn ($field) => "{$field} = :{$field}", $fields));
    $sql = "UPDATE projects SET {$sets}" . ($imagePath ? ', image = :image' : '') . ' WHERE id = :id';
    $params = [...$data, 'id' => $id];
    if ($imagePath) {
        $params['image'] = $imagePath;
    }
    $pdo->prepare($sql)->execute($params);
    json_response(['success' => true]);
}

$columns = [...$fields, 'image'];
$placeholders = implode(', ', array_map(fn ($field) => ":{$field}", $columns));
$sql = 'INSERT INTO projects (' . implode(', ', $columns) . ") VALUES ({$placeholders})";
$pdo->prepare($sql)->execute([...$data, 'image' => $imagePath]);

json_response(['success' => true, 'id' => (int) $pdo->lastInsertId()]);
