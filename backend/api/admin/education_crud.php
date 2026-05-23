<?php
declare(strict_types=1);

require_once __DIR__ . '/../../config/bootstrap.php';
require_once __DIR__ . '/../../config/crud.php';

handle_crud(
    'education',
    ['degree_fr', 'degree_en', 'school', 'city', 'period', 'description_fr', 'description_en', 'is_visible'],
    ['degree_fr', 'degree_en', 'school']
);
