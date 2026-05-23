<?php
declare(strict_types=1);

require_once __DIR__ . '/../../config/bootstrap.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    json_response(['success' => false, 'message' => 'Methode non autorisee.'], 405);
}

$input = json_input();
$identifier = clean_string($input['identifier'] ?? $input['username'] ?? '', 180);
$password = (string) ($input['password'] ?? '');

if ($identifier === '' || $password === '') {
    json_response(['success' => false, 'message' => 'Identifiant et mot de passe requis.'], 422);
}

$stmt = db()->prepare('SELECT * FROM admins WHERE username = :username OR email = :email LIMIT 1');
$stmt->execute([
    'username' => $identifier,
    'email' => $identifier,
]);
$admin = $stmt->fetch();

if (!$admin || !password_verify($password, (string) $admin['password'])) {
    json_response(['success' => false, 'message' => 'Identifiants incorrects.'], 401);
}

session_regenerate_id(true);
$_SESSION['admin_id'] = (int) $admin['id'];
$_SESSION['admin_email'] = $admin['email'];
$_SESSION['admin_username'] = $admin['username'];

json_response([
    'success' => true,
    'user' => [
        'id' => (int) $admin['id'],
        'username' => $admin['username'],
        'email' => $admin['email'],
    ],
]);
