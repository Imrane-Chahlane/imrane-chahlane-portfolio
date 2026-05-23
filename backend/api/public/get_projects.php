<?php
declare(strict_types=1);

require_once __DIR__ . '/../../config/bootstrap.php';

$stmt = db()->query('SELECT * FROM projects WHERE is_visible = 1 ORDER BY created_at DESC, id DESC');
$projects = array_map('normalize_project', $stmt->fetchAll());

json_response(['success' => true, 'data' => $projects]);
