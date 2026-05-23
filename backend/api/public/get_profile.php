<?php
declare(strict_types=1);

require_once __DIR__ . '/../../config/bootstrap.php';

$stmt = db()->query('SELECT * FROM profile ORDER BY id ASC LIMIT 1');
$profile = normalize_profile($stmt->fetch() ?: null);

json_response(['success' => true, 'data' => $profile]);
