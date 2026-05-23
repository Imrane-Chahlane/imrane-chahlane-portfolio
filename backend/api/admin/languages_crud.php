<?php
declare(strict_types=1);

require_once __DIR__ . '/../../config/bootstrap.php';
require_once __DIR__ . '/../../config/crud.php';

handle_crud('languages', ['name_fr', 'name_en', 'level_fr', 'level_en', 'percentage', 'is_visible'], ['name_fr', 'name_en'], ['percentage']);
