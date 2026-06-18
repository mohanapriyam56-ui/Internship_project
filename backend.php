<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Read input payload (JSON)
$inputJSON = file_get_contents('php://input');
$input = json_decode($inputJSON, true);

$action = isset($input['action']) ? $input['action'] : '';

switch ($action) {
    case 'server_info':
        $info = [
            'status' => 'success',
            'php_version' => PHP_VERSION,
            'server_software' => $_SERVER['SERVER_SOFTWARE'] ?? 'Unknown',
            'server_name' => $_SERVER['SERVER_NAME'] ?? 'localhost',
            'server_protocol' => $_SERVER['SERVER_PROTOCOL'] ?? 'HTTP/1.1',
            'document_root' => $_SERVER['DOCUMENT_ROOT'] ?? '',
            'server_time' => date('Y-m-d H:i:s T'),
            'loaded_extensions' => array_slice(get_loaded_extensions(), 0, 15) // First 15 extensions
        ];
        echo json_encode($info);
        break;

    case 'string_processing':
        $text = isset($input['text']) ? trim($input['text']) : '';
        if (empty($text)) {
            echo json_encode(['status' => 'error', 'message' => 'Input text is required.']);
            exit;
        }

        $result = [
            'status' => 'success',
            'original' => $text,
            'reversed' => strrev($text),
            'uppercase' => strtoupper($text),
            'lowercase' => strtolower($text),
            'length' => strlen($text),
            'word_count' => str_word_count($text),
            'sha256_hash' => hash('sha256', $text),
            'md5_hash' => md5($text),
            'base64_encode' => base64_encode($text)
        ];
        echo json_encode($result);
        break;

    case 'math_calc':
        $num1 = isset($input['num1']) ? floatval($input['num1']) : 0;
        $num2 = isset($input['num2']) ? floatval($input['num2']) : 0;
        $op = isset($input['op']) ? $input['op'] : 'add';

        $calc_result = 0;
        $expression = "";

        switch ($op) {
            case 'add':
                $calc_result = $num1 + $num2;
                $expression = "$num1 + $num2";
                break;
            case 'sub':
                $calc_result = $num1 - $num2;
                $expression = "$num1 - $num2";
                break;
            case 'mul':
                $calc_result = $num1 * $num2;
                $expression = "$num1 * $num2";
                break;
            case 'div':
                if ($num2 == 0) {
                    echo json_encode(['status' => 'error', 'message' => 'Division by zero is not allowed.']);
                    exit;
                }
                $calc_result = $num1 / $num2;
                $expression = "$num1 / $num2";
                break;
            default:
                echo json_encode(['status' => 'error', 'message' => 'Invalid mathematical operator.']);
                exit;
        }

        echo json_encode([
            'status' => 'success',
            'num1' => $num1,
            'num2' => $num2,
            'operator' => $op,
            'expression' => $expression,
            'result' => $calc_result,
            'formatted_result' => number_format($calc_result, 4)
        ]);
        break;

    case 'system_status':
        $memory_limit = ini_get('memory_limit');
        $memory_usage = memory_get_usage(true);
        $peak_memory = memory_get_peak_usage(true);

        echo json_encode([
            'status' => 'success',
            'memory_limit' => $memory_limit,
            'memory_usage_bytes' => $memory_usage,
            'memory_usage_mb' => round($memory_usage / 1024 / 1024, 2) . ' MB',
            'peak_memory_mb' => round($peak_memory / 1024 / 1024, 2) . ' MB',
            'os' => PHP_OS,
            'include_path' => get_include_path(),
            'max_execution_time' => ini_get('max_execution_time') . ' seconds'
        ]);
        break;

    default:
        echo json_encode([
            'status' => 'error',
            'message' => 'Action unrecognized or unspecified.'
        ]);
        break;
}
?>
