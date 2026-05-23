<?php
declare(strict_types=1);

require_once __DIR__ . '/../../config/bootstrap.php';

require_admin();

json_response([
    'success' => true,
    'user' => [
        'id' => (int) $_SESSION['admin_id'],
        'username' => $_SESSION['admin_username'] ?? '',
        'email' => $_SESSION['admin_email'] ?? '',
    ],
]);
