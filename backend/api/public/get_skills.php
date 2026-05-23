<?php
declare(strict_types=1);

require_once __DIR__ . '/../../config/bootstrap.php';

$stmt = db()->query('SELECT * FROM skills WHERE is_visible = 1 ORDER BY category ASC, level DESC, id ASC');
json_response(['success' => true, 'data' => $stmt->fetchAll()]);
