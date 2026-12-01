<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

function respond(int $status, array $data): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit;
}

$age = filter_input(INPUT_GET, 'age', FILTER_VALIDATE_INT);
$coverage = filter_input(INPUT_GET, 'coverage', FILTER_VALIDATE_INT);

$allowedCoverage = [300000, 500000, 700000, 1000000, 1500000, 2000000];
if ($age === false || $age === null || $age < 18 || $age > 100 ||
    $coverage === false || $coverage === null || !in_array($coverage, $allowedCoverage, true)) {
    respond(400, ['error' => 'Provide a valid age (18–100) and supported coverage amount.']);
}

$json = file_get_contents(__DIR__ . '/providers.json');
if ($json === false) {
    respond(500, ['error' => 'Unable to read providers.json.']);
}
$providers = json_decode($json, true);
if (!is_array($providers)) {
    respond(500, ['error' => 'providers.json contains invalid JSON.']);
}

/*
 * Academic demonstration formula only; not an insurer's real pricing model.
 * Age factor and coverage factor make estimates respond to both user inputs.
 */
$ageFactor = $age <= 25 ? 1.00 : ($age <= 35 ? 1.12 : ($age <= 45 ? 1.30 : ($age <= 55 ? 1.55 : 1.85)));
$coverageFactor = $coverage / 500000;

$results = [];
foreach ($providers as $provider) {
    if (!isset($provider['company'], $provider['basePremium'])) {
        continue;
    }
    $base = (float)$provider['basePremium'];
    $premium = (int)round(($base * $ageFactor * $coverageFactor) / 50) * 50;

    $results[] = [
        'company' => (string)$provider['company'],
        'coverage' => $coverage,
        'premium' => $premium
    ];
}

if (!$results) {
    respond(500, ['error' => 'No valid insurance providers found.']);
}
respond(200, $results);
?>
