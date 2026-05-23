<?php
declare(strict_types=1);

require_once __DIR__ . '/../../config/bootstrap.php';

require_admin();

if (str_contains($_SERVER['CONTENT_TYPE'] ?? '', 'application/json')) {
    $input = json_input();
    if (($input['action'] ?? '') === 'delete') {
        db()->prepare('UPDATE profile SET profile_photo = NULL WHERE id = 1')->execute();
        json_response(['success' => true]);
    }
}

$path = upload_file('photo', 'uploads/profile', ['jpg', 'jpeg', 'png', 'webp'], 3 * 1024 * 1024, 'profile');
$stmt = db()->prepare('UPDATE profile SET profile_photo = :path WHERE id = 1');
$stmt->execute(['path' => $path]);

json_response(['success' => true, 'path' => $path, 'url' => backend_public_url($path)]);
