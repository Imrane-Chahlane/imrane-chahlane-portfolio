<?php
declare(strict_types=1);

require_once __DIR__ . '/../../config/bootstrap.php';

require_admin();

$path = upload_file('cv', 'uploads/cv', ['pdf'], 5 * 1024 * 1024, 'cv');
$stmt = db()->prepare('UPDATE profile SET cv_file = :path WHERE id = 1');
$stmt->execute(['path' => $path]);

json_response(['success' => true, 'path' => $path, 'url' => backend_public_url($path)]);
