<?php
$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['image'])) {
    http_response_code(400);
    exit;
}

$image = $data['image'];
$image = str_replace('data:image/png;base64,', '', $image);
$image = base64_decode($image);

$dir = 'outputs/images/';
if (!is_dir($dir)) {
    mkdir($dir, 0777, true);
}

$filename = $dir . 'page_' . time() . '_' . rand(1000,9999) . '.png';
file_put_contents($filename, $image);
