<?php

return [

    'rp_name' => env('WEBAUTHN_RP_NAME', env('APP_NAME', 'Tabunganku')),

    'rp_id' => env('WEBAUTHN_RP_ID'),

    'timeout' => (int) env('WEBAUTHN_TIMEOUT', 60000),

    'allowed_origins' => array_values(array_filter(array_map(
        'trim',
        explode(',', (string) env('WEBAUTHN_ALLOWED_ORIGINS', '')),
    ))),

];
