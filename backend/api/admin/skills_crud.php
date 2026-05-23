<?php
declare(strict_types=1);

require_once __DIR__ . '/../../config/bootstrap.php';
require_once __DIR__ . '/../../config/crud.php';

handle_crud('skills', ['name', 'category', 'level', 'is_visible'], ['name', 'category'], ['level']);
