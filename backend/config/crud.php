<?php
declare(strict_types=1);

function handle_crud(string $table, array $columns, array $required = [], array $percentColumns = []): void
{
    require_admin();
    $pdo = db();

    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'GET') {
        $order = $table === 'education' ? 'id ASC' : 'id DESC';
        $items = $pdo->query("SELECT * FROM {$table} ORDER BY {$order}")->fetchAll();
        json_response(['success' => true, 'data' => $items]);
    }

    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        json_response(['success' => false, 'message' => 'Methode non autorisee.'], 405);
    }

    $input = json_input();
    $action = $input['action'] ?? 'create';

    if ($action === 'delete') {
        $id = (int) ($input['id'] ?? 0);
        $stmt = $pdo->prepare("DELETE FROM {$table} WHERE id = ?");
        $stmt->execute([$id]);
        json_response(['success' => true]);
    }

    foreach ($required as $field) {
        if (clean_string($input[$field] ?? '') === '') {
            json_response(['success' => false, 'message' => "Champ obligatoire: {$field}"], 422);
        }
    }

    $data = [];
    foreach ($columns as $column) {
        if ($column === 'is_visible') {
            $data[$column] = bool_int($input[$column] ?? 1);
        } elseif (in_array($column, $percentColumns, true)) {
            $data[$column] = clamp_percent($input[$column] ?? 0);
        } else {
            $data[$column] = clean_string($input[$column] ?? '', 4000);
        }
    }

    if ($action === 'update') {
        $id = (int) ($input['id'] ?? 0);
        $sets = implode(', ', array_map(fn ($column) => "{$column} = :{$column}", $columns));
        $stmt = $pdo->prepare("UPDATE {$table} SET {$sets} WHERE id = :id");
        $stmt->execute([...$data, 'id' => $id]);
        json_response(['success' => true]);
    }

    $columnSql = implode(', ', $columns);
    $placeholderSql = implode(', ', array_map(fn ($column) => ":{$column}", $columns));
    $stmt = $pdo->prepare("INSERT INTO {$table} ({$columnSql}) VALUES ({$placeholderSql})");
    $stmt->execute($data);

    json_response(['success' => true, 'id' => (int) $pdo->lastInsertId()]);
}
