<?php
declare(strict_types=1);

require_once __DIR__ . '/../../config/bootstrap.php';

require_admin();

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    json_response(['success' => false, 'message' => 'Methode non autorisee.'], 405);
}

$input = json_input();
$fields = [
    'full_name',
    'title_fr',
    'title_en',
    'description_fr',
    'description_en',
    'city',
    'country',
    'email',
    'phone',
    'github_url',
    'linkedin_url',
];

$data = [];
foreach ($fields as $field) {
    $data[$field] = clean_string($input[$field] ?? '', 4000);
}

if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    json_response(['success' => false, 'message' => 'Email invalide.'], 422);
}

$sets = implode(', ', array_map(fn ($field) => "{$field} = :{$field}", $fields));
$stmt = db()->prepare("UPDATE profile SET {$sets} WHERE id = 1");
$stmt->execute($data);

json_response(['success' => true]);
