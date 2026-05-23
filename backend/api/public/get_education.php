<?php
declare(strict_types=1);

require_once __DIR__ . '/../../config/bootstrap.php';

$stmt = db()->query('SELECT * FROM education WHERE is_visible = 1 ORDER BY id ASC');
json_response(['success' => true, 'data' => $stmt->fetchAll()]);
