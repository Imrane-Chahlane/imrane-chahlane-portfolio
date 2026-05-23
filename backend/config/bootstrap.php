<?php
declare(strict_types=1);

$databaseConfig = require __DIR__ . '/database.php';

$allowedOrigins = [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
];

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$sameHostOrigin = '';
if (!empty($_SERVER['HTTP_HOST'])) {
    $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $sameHostOrigin = $scheme . '://' . $_SERVER['HTTP_HOST'];
}
$allowedOrigins[] = $sameHostOrigin;

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: ' . (in_array($origin, $allowedOrigins, true) ? $origin : ($sameHostOrigin ?: 'http://localhost:5173')));
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if (session_status() === PHP_SESSION_NONE) {
    $sessionDirectory = dirname(__DIR__) . '/sessions';
    if (!is_dir($sessionDirectory)) {
        mkdir($sessionDirectory, 0775, true);
    }
    if (is_dir($sessionDirectory) && is_writable($sessionDirectory)) {
        session_save_path($sessionDirectory);
    }

    $isSecure = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');

    session_name('imrane_portfolio_admin');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'domain' => '',
        'secure' => $isSecure,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    session_start();
}

function json_response(array $payload, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

set_exception_handler(function (Throwable $exception): void {
    json_response([
        'success' => false,
        'message' => 'Erreur serveur: ' . $exception->getMessage(),
    ], 500);
});

function db(): PDO
{
    static $pdo = null;
    global $databaseConfig;

    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $host = $databaseConfig['host'] ?? 'localhost';
    $dbname = $databaseConfig['dbname'] ?? '';
    $charset = $databaseConfig['charset'] ?? 'utf8mb4';
    $username = $databaseConfig['username'] ?? 'root';
    $password = $databaseConfig['password'] ?? '';
    $dsn = "mysql:host={$host};dbname={$dbname};charset={$charset}";

    $pdo = new PDO($dsn, $username, $password, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);

    return $pdo;
}

function json_input(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        return [];
    }

    $data = json_decode($raw, true);
    if (!is_array($data)) {
        json_response(['success' => false, 'message' => 'JSON invalide.'], 400);
    }

    return $data;
}

function require_admin(): void
{
    if (empty($_SESSION['admin_id'])) {
        json_response(['success' => false, 'message' => 'Authentification requise.'], 401);
    }
}

function clean_string(mixed $value, int $max = 2000): string
{
    $value = trim((string) $value);

    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $max);
    }

    return substr($value, 0, $max);
}

function bool_int(mixed $value): int
{
    return ((int) $value) === 1 ? 1 : 0;
}

function clamp_percent(mixed $value): int
{
    return max(0, min(100, (int) $value));
}

function backend_public_url(?string $path): ?string
{
    if (!$path) {
        return null;
    }

    if (preg_match('#^https?://#i', $path)) {
        return $path;
    }

    $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'] ?? 'localhost';
    $scriptDir = str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? ''));
    $backendBase = preg_replace('#/api/(public|admin)$#', '', $scriptDir);
    if ($backendBase === '' || $backendBase === '/' || $backendBase === '.') {
        $backendBase = '/api';
    }

    return $scheme . '://' . $host . rtrim((string) $backendBase, '/') . '/' . ltrim($path, '/');
}

function normalize_profile(?array $profile): ?array
{
    if (!$profile) {
        return null;
    }

    $profile['profile_photo_url'] = backend_public_url($profile['profile_photo'] ?? null);
    $profile['cv_url'] = backend_public_url($profile['cv_file'] ?? null);

    return $profile;
}

function normalize_project(array $project): array
{
    $project['image_url'] = backend_public_url($project['image'] ?? null);
    $project['technologies'] = array_values(array_filter(array_map('trim', explode(',', (string) ($project['technologies'] ?? '')))));
    $project['is_visible'] = (int) ($project['is_visible'] ?? 0);

    return $project;
}

function upload_file(string $field, string $relativeDirectory, array $allowedExtensions, int $maxBytes, string $prefix): string
{
    if (empty($_FILES[$field]) || !is_array($_FILES[$field])) {
        json_response(['success' => false, 'message' => 'Aucun fichier recu.'], 400);
    }

    $file = $_FILES[$field];

    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        json_response(['success' => false, 'message' => 'Erreur pendant l upload.'], 400);
    }

    if (($file['size'] ?? 0) > $maxBytes) {
        json_response(['success' => false, 'message' => 'Fichier trop volumineux.'], 400);
    }

    $extension = strtolower(pathinfo((string) $file['name'], PATHINFO_EXTENSION));
    if (!in_array($extension, $allowedExtensions, true)) {
        json_response(['success' => false, 'message' => 'Extension non autorisee.'], 400);
    }

    $absoluteDirectory = dirname(__DIR__) . '/' . trim($relativeDirectory, '/');
    if (!is_dir($absoluteDirectory) && !mkdir($absoluteDirectory, 0775, true) && !is_dir($absoluteDirectory)) {
        json_response(['success' => false, 'message' => 'Impossible de creer le dossier upload.'], 500);
    }

    $safeName = $prefix . '_' . date('Ymd_His') . '_' . bin2hex(random_bytes(5)) . '.' . $extension;
    $destination = $absoluteDirectory . '/' . $safeName;

    if (!move_uploaded_file((string) $file['tmp_name'], $destination)) {
        json_response(['success' => false, 'message' => 'Impossible de sauvegarder le fichier.'], 500);
    }

    return trim($relativeDirectory, '/') . '/' . $safeName;
}
