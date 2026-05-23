<?php
declare(strict_types=1);

require_once __DIR__ . '/../../config/bootstrap.php';

$stmt = db()->query('SELECT * FROM certifications WHERE is_visible = 1 ORDER BY year DESC, id DESC');
json_response(['success' => true, 'data' => $stmt->fetchAll()]);
