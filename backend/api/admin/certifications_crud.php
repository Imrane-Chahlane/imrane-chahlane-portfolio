<?php
declare(strict_types=1);

require_once __DIR__ . '/../../config/bootstrap.php';
require_once __DIR__ . '/../../config/crud.php';

handle_crud('certifications', ['name', 'organization', 'year', 'link', 'is_visible'], ['name', 'organization']);
